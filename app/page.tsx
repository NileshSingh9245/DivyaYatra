import Link from 'next/link'
import { ArrowRight, Calendar, MapPin, Shield, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/server'
import { TripCard } from '@/components/trips/trip-card'

export default async function HomePage() {
  const supabase = await createClient()

  // Fetch featured trips
  const { data: trips } = await supabase
    .from('trips')
    .select('*')
    .eq('status', 'upcoming')
    .eq('registration_open', true)
    .order('start_date', { ascending: true })
    .limit(6)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Divya Yatra
            </h1>
            <p className="text-xl md:text-2xl text-primary font-semibold">
              Sacred Pilgrimages to Holy Places
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience divine journeys to the most sacred places across India. 
              Join us for spiritually enriching pilgrimages with comfort, safety, and devotion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link href="/trips">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                  Explore Trips
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6 space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Safe & Secure</h3>
                <p className="text-sm text-muted-foreground">
                  Your safety is our priority with experienced guides and proper arrangements
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6 space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Holy Destinations</h3>
                <p className="text-sm text-muted-foreground">
                  Visit the most sacred temples and pilgrimage sites across India
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6 space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Group Travel</h3>
                <p className="text-sm text-muted-foreground">
                  Travel with like-minded devotees in comfortable group arrangements
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6 space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Year-Round</h3>
                <p className="text-sm text-muted-foreground">
                  Multiple trips throughout the year to various holy destinations
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Upcoming Trips Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Upcoming Pilgrimages
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join us on these sacred journeys and experience spiritual enlightenment
            </p>
          </div>

          {trips && trips.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {trips.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
              </div>
              <div className="text-center">
                <Link href="/trips">
                  <Button size="lg" variant="outline" className="px-8">
                    View All Trips
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No upcoming trips available at the moment. Please check back later.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              About Our Sacred Journeys
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We organize spiritually enriching pilgrimages to the most sacred places in India. 
              With over 10 years of experience, we ensure comfort, safety, and devotion in every journey. 
              Our expert team handles all arrangements so you can focus on your spiritual experience.
            </p>
            <Link href="/about">
              <Button size="lg" className="bg-primary hover:bg-primary/90 mt-4">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="py-12 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Ready to Begin Your Spiritual Journey?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Register now and be part of our next pilgrimage to experience divine blessings
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/register">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                    Register Now
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="text-lg px-8">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
