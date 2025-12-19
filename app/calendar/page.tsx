import { format } from 'date-fns'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/server'

export default async function CalendarPage() {
  const supabase = await createClient()

  const { data: trips } = await supabase
    .from('trips')
    .select('*')
    .in('status', ['upcoming', 'ongoing'])
    .order('start_date', { ascending: true })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Pilgrimage Calendar
        </h1>
        <p className="text-lg text-muted-foreground">
          View all scheduled pilgrimages and plan your spiritual journey
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {trips && trips.length > 0 ? (
            trips.map((trip) => (
              <Card key={trip.id}>
                <CardHeader>
                  <CardTitle className="flex items-start justify-between">
                    <span>{trip.title}</span>
                    <span className="text-sm font-normal text-muted-foreground">
                      {trip.duration} days
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-muted-foreground">{trip.holy_place}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span>
                      {format(new Date(trip.start_date), 'MMM dd, yyyy')} - {format(new Date(trip.end_date), 'MMM dd, yyyy')}
                    </span>
                    <span className="text-primary font-semibold">
                      ₹{trip.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-sm">
                    <span className={trip.seats_available > 0 ? 'text-green-600' : 'text-destructive'}>
                      {trip.seats_available} seats available
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                No upcoming trips scheduled at the moment
              </CardContent>
            </Card>
          )}
        </div>

        <div>
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Trip Highlights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {trips && trips.slice(0, 5).map((trip) => (
                <div key={trip.id} className="border-l-2 border-primary pl-4 py-2">
                  <p className="font-semibold text-sm">{trip.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(trip.start_date), 'MMM dd')}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
