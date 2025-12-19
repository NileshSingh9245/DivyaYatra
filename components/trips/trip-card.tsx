import Link from 'next/link'
import { format } from 'date-fns'
import { Calendar, MapPin, Users, IndianRupee } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Database } from '@/lib/database.types'

type Trip = Database['public']['Tables']['trips']['Row']

interface TripCardProps {
  trip: Trip
}

export function TripCard({ trip }: TripCardProps) {
  const seatsPercentage = ((trip.seat_limit - trip.seats_available) / trip.seat_limit) * 100

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20">
          {trip.thumbnail_url && (
            <img
              src={trip.thumbnail_url}
              alt={trip.title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute top-4 right-4 flex gap-2">
            {trip.featured && (
              <Badge className="bg-accent text-accent-foreground">Featured</Badge>
            )}
            {trip.seats_available === 0 && (
              <Badge variant="destructive">Sold Out</Badge>
            )}
            {trip.seats_available > 0 && trip.seats_available <= 5 && (
              <Badge variant="secondary">Few Seats</Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2">{trip.title}</h3>
          <div className="flex items-start space-x-2 text-muted-foreground">
            <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-primary" />
            <span className="text-sm">{trip.holy_place}</span>
          </div>
        </div>

        {trip.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">{trip.description}</p>
        )}

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-primary" />
            <div className="text-sm">
              <p className="font-medium">{format(new Date(trip.start_date), 'MMM dd, yyyy')}</p>
              <p className="text-muted-foreground">{trip.duration} days</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-primary" />
            <div className="text-sm">
              <p className="font-medium">{trip.seats_available} seats</p>
              <p className="text-muted-foreground">available</p>
            </div>
          </div>
        </div>

        {/* Seat availability bar */}
        <div className="space-y-1">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${seatsPercentage}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground text-right">
            {trip.seat_limit - trip.seats_available} / {trip.seat_limit} booked
          </p>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex items-center justify-between">
        <div className="flex items-baseline space-x-1">
          <IndianRupee className="h-4 w-4 text-primary" />
          <span className="text-2xl font-bold text-primary">{trip.price.toLocaleString()}</span>
          <span className="text-sm text-muted-foreground">/person</span>
        </div>
        <Link href={`/trips/${trip.id}`}>
          <Button
            className="bg-primary hover:bg-primary/90"
            disabled={!trip.registration_open || trip.seats_available === 0}
          >
            {trip.registration_open
              ? trip.seats_available > 0
                ? 'View Details'
                : 'Sold Out'
              : 'Registration Closed'}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
