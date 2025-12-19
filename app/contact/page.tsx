import { Mail, MapPin, Phone } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground">
            Have questions? We're here to help you plan your spiritual journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Phone</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <a href="tel:+919876543210" className="text-muted-foreground hover:text-primary transition-colors">
                +91 98765 43210
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                Mon-Sat: 9 AM - 6 PM
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Email</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <a href="mailto:info@divyayatra.com" className="text-muted-foreground hover:text-primary transition-colors">
                info@divyayatra.com
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                We'll respond within 24 hours
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Office</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                Mumbai, Maharashtra<br />
                India
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>Quick answers to common queries</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">How do I register for a trip?</h3>
              <p className="text-muted-foreground">
                Create an account, browse upcoming trips, select your preferred pilgrimage, 
                and complete the booking process with payment.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What is included in the trip cost?</h3>
              <p className="text-muted-foreground">
                Accommodation, transportation, meals, guide services, and temple entry fees 
                are typically included. Specific details are mentioned in each trip.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Can I cancel my booking?</h3>
              <p className="text-muted-foreground">
                Cancellation policies vary by trip. Please contact us for specific cancellation 
                terms and refund policies.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Is travel insurance included?</h3>
              <p className="text-muted-foreground">
                Basic travel insurance is included in most packages. Additional coverage 
                can be purchased upon request.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-muted-foreground mb-6">
            Register now and explore our upcoming pilgrimages
          </p>
          <a
            href="/auth/register"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Register Now
          </a>
        </div>
      </div>
    </div>
  )
}
