import { Heart, Shield, Users, Award } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Divya Yatra
          </h1>
          <p className="text-xl text-primary font-semibold">
            Your trusted companion in spiritual journeys
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Divya Yatra was founded with a single mission: to make sacred pilgrimages accessible, 
            comfortable, and spiritually enriching for devotees across India. For over a decade, 
            we have been organizing pilgrimages to the most revered holy places, touching thousands 
            of lives and creating memories that last a lifetime.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            We believe that a pilgrimage is not just a journey to a destination, but a transformative 
            experience that nourishes the soul. Every trip we organize is carefully planned with devotion, 
            attention to detail, and deep respect for the sacred nature of these journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To connect every devotee with the divine through safe, comfortable, 
                    and spiritually fulfilling pilgrimages to India's holiest destinations.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Safety First</h3>
                  <p className="text-muted-foreground">
                    We prioritize the safety and well-being of our travelers with experienced guides, 
                    quality accommodations, and comprehensive travel insurance.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Community</h3>
                  <p className="text-muted-foreground">
                    Join a community of like-minded devotees and create lasting bonds 
                    while experiencing divine blessings together.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Excellence</h3>
                  <p className="text-muted-foreground">
                    Over 10 years of experience organizing successful pilgrimages with 
                    thousands of satisfied devotees and countless blessings received.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Our Commitment
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We are committed to providing you with a seamless, devotion-filled pilgrimage experience. 
            From the moment you register until you return home with divine blessings, we are with you 
            every step of the way.
          </p>
        </div>
      </div>
    </div>
  )
}
