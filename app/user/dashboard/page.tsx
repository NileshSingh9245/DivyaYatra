import { requireAuth, getUserProfile } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Package, User, Clock, CheckCircle } from 'lucide-react'
import { format } from 'date-fns'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default async function UserDashboard({
  searchParams,
}: {
  searchParams: { verified?: string }
}) {
  await requireAuth()
  const profile = await getUserProfile()
  const supabase = await createClient()

  // Fetch user's bookings
  const { data: bookings } = await supabase
    .from('bookings')
    .select(`
      *,
      trips (*)
    `)
    .eq('user_id', profile!.id)
    .order('created_at', { ascending: false })

  const pendingCount = bookings?.filter(b => b.status === 'pending').length || 0
  const approvedCount = bookings?.filter(b => b.status === 'approved').length || 0

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Email Verification Success Message */}
      {searchParams.verified === 'true' && (
        <Alert className="mb-6 bg-green-50 border-green-200">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            ✅ Your email has been verified successfully! You can now book pilgrimages.
          </AlertDescription>
        </Alert>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome, {profile?.name}!
        </h1>
        <p className="text-muted-foreground">
          Manage your pilgrimages and bookings
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookings?.length || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{approvedCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Profile</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">{profile?.email}</div>
          </CardContent>
        </Card>
      </div>

      {/* Bookings */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>My Bookings</CardTitle>
            <Link href="/trips">
              <Button size="sm">Browse Trips</Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {bookings && bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking: any) => (
                <div key={booking.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                  <div className="space-y-1">
                    <h3 className="font-semibold">{booking.trips.title}</h3>
                    <p className="text-sm text-muted-foreground">{booking.trips.holy_place}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(booking.trips.start_date), 'MMM dd, yyyy')} - {booking.number_of_seats} seat(s)
                    </p>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge
                      variant={
                        booking.status === 'approved' ? 'default' :
                        booking.status === 'pending' ? 'secondary' :
                        'destructive'
                      }
                    >
                      {booking.status}
                    </Badge>
                    <p className="text-sm font-semibold">₹{booking.total_amount.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No bookings yet</p>
              <Link href="/trips">
                <Button className="mt-4">Explore Trips</Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
