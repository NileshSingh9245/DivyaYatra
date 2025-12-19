import { createClient } from '@/lib/supabase/server'
import { TripCard } from '@/components/trips/trip-card'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

export default async function TripsPage() {
  const supabase = await createClient()

  const { data: trips } = await supabase
    .from('trips')
    .select('*')
    .eq('status', 'upcoming')
    .order('start_date', { ascending: true })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Upcoming Pilgrimages
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover our carefully planned spiritual journeys to sacred destinations
        </p>
      </div>

      {trips && trips.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">
            No upcoming trips available at the moment.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Please check back later for new spiritual journeys.
          </p>
        </div>
      )}
    </div>
  )
}
