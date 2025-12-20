import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUser } from '@/lib/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, IndianRupee, MapPin, Users } from 'lucide-react'
import { format } from 'date-fns'
import Link from 'next/link'
import { BookingForm } from '@/components/booking/booking-form'

export default async function TripDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient()
  const user = await getUser()
  const { id } = await params

  const { data: trip } = await supabase
    .from('trips')
    .select(`
      *,
      itinerary (*),
      pickup_points (*)
    `)
    .eq('id', id)
    .single()

  if (!trip) {
    notFound()
  }

  const sortedItinerary = trip.itinerary?.sort((a: any, b: any) => a.day_number - b.day_number)

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="relative h-64 md:h-96 rounded-lg overflow-hidden mb-8">
        {trip.thumbnail_url ? (
          <img
            src={trip.thumbnail_url}
            alt={trip.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h1 className="text-3xl md:text-5xl font-bold mb-2">{trip.title}</h1>
          <div className="flex items-center space-x-2">
            <MapPin className="h-5 w-5" />
            <span className="text-lg">{trip.holy_place}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>About This Pilgrimage</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {trip.description || 'Join us on this sacred journey to experience divine blessings.'}
              </p>
            </CardContent>
          </Card>

          {/* Itinerary */}
          {sortedItinerary && sortedItinerary.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Day-wise Itinerary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {sortedItinerary.map((day: any) => (
                  <div key={day.id} className="border-l-2 border-primary pl-4">
                    <h3 className="font-semibold text-lg mb-2">
                      Day {day.day_number}: {day.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {day.description}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Pickup Points */}
          {trip.pickup_points && trip.pickup_points.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Pickup Points</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {trip.pickup_points.map((point: any) => (
                  <div key={point.id} className="flex items-start justify-between border-b pb-4 last:border-0">
                    <div>
                      <p className="font-semibold">{point.location}</p>
                      {point.address && (
                        <p className="text-sm text-muted-foreground">{point.address}</p>
                      )}
                    </div>
                    <Badge variant="secondary">{point.time}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Booking Card */}
        <div>
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Trip Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Start Date</span>
                  </div>
                  <span className="font-semibold">
                    {format(new Date(trip.start_date), 'MMM dd, yyyy')}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">End Date</span>
                  </div>
                  <span className="font-semibold">
                    {format(new Date(trip.end_date), 'MMM dd, yyyy')}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">Duration</span>
                  </div>
                  <span className="font-semibold">{trip.duration} days</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">Available</span>
                  </div>
                  <span className="font-semibold">
                    {trip.seats_available}/{trip.seat_limit} seats
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="flex items-center space-x-2">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Price per person</span>
                  </div>
                  <span className="text-2xl font-bold text-primary">
                    {trip.price.toLocaleString()}
                  </span>
                </div>
              </div>

              {user ? (
                trip.registration_open && trip.seats_available > 0 ? (
                  <BookingForm trip={trip} user={user} />
                ) : (
                  <div className="text-center py-4">
                    <Badge variant="secondary" className="text-sm">
                      {trip.seats_available === 0 ? 'Sold Out' : 'Registration Closed'}
                    </Badge>
                  </div>
                )
              ) : (
                <div className="space-y-2">
                  <Link href="/auth/login" className="block">
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      Login to Book
                    </Button>
                  </Link>
                  <p className="text-xs text-center text-muted-foreground">
                    Don't have an account?{' '}
                    <Link href="/auth/register" className="text-primary hover:underline">
                      Register
                    </Link>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
