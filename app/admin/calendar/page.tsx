import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns'
import { Calendar, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function CalendarManagerPage() {
  const supabase = await createClient()

  // Get current month's trips
  const now = new Date()
  const monthStart = startOfMonth(now)
  const monthEnd = endOfMonth(now)

  const { data: trips } = await supabase
    .from('trips')
    .select('*')
    .gte('start_date', format(monthStart, 'yyyy-MM-dd'))
    .lte('end_date', format(monthEnd, 'yyyy-MM-dd'))
    .order('start_date', { ascending: true })

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/admin">
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
      </Link>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Calendar Manager</h1>
        <p className="text-muted-foreground">View and manage trip schedules</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                {format(now, 'MMMM yyyy')} Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              {trips && trips.length > 0 ? (
                <div className="space-y-4">
                  {trips.map((trip) => (
                    <div
                      key={trip.id}
                      className="border-l-4 border-primary pl-4 py-3 hover:bg-muted/50 rounded-r-lg transition-colors"
                    >
                      <h3 className="font-semibold text-lg">{trip.title}</h3>
                      <p className="text-sm text-muted-foreground">{trip.holy_place}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm">
                          {format(new Date(trip.start_date), 'MMM dd')} -{' '}
                          {format(new Date(trip.end_date), 'MMM dd, yyyy')}
                        </span>
                        <span className="text-sm font-semibold text-primary">
                          {trip.duration} days
                        </span>
                      </div>
                      <div className="mt-2 text-xs text-muted-foreground">
                        {trip.seats_available}/{trip.seat_limit} seats available
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Calendar className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No trips scheduled for this month</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-2xl font-bold">{trips?.length || 0}</p>
                <p className="text-sm text-muted-foreground">Trips this month</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">
                  {trips?.filter(t => t.registration_open).length || 0}
                </p>
                <p className="text-sm text-muted-foreground">Open for registration</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {trips?.reduce((sum, t) => sum + (t.seat_limit - t.seats_available), 0) || 0}
                </p>
                <p className="text-sm text-muted-foreground">Total bookings</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Calendar Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Use the Trip Manager to create and schedule new pilgrimages.
              </p>
              <p>
                The calendar automatically updates when trips are added or modified.
              </p>
              <p>
                Trips are organized by start date and show availability status.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
