import { requireAdmin } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Package, Clock, CheckCircle, IndianRupee, Calendar } from 'lucide-react'
import Link from 'next/link'

export default async function AdminDashboard() {
  await requireAdmin()
  const supabase = await createClient()

  // Fetch stats
  const { count: totalUsers } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })

  const { count: totalTrips } = await supabase
    .from('trips')
    .select('*', { count: 'exact', head: true })

  const { count: pendingBookings } = await supabase
    .from('bookings')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'pending')

  const { count: approvedBookings } = await supabase
    .from('bookings')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'approved')

  const { data: recentBookings } = await supabase
    .from('bookings')
    .select(`
      *,
      profiles (name),
      trips (title)
    `)
    .order('created_at', { ascending: false })
    .limit(5)

  const adminModules = [
    {
      title: 'Website Manager',
      description: 'Edit YOUR website: homepage text, SEO, contact info, social links',
      href: '/admin/site-manager',
      icon: '🎨',
    },
    {
      title: 'Trip Manager',
      description: 'Create, edit, and manage all trips',
      href: '/admin/trips',
      icon: '🗺️',
    },
    {
      title: 'Booking Manager',
      description: 'View and manage all bookings',
      href: '/admin/bookings',
      icon: '📝',
    },
    {
      title: 'Payment Manager',
      description: 'Upload QR codes, approve payments',
      href: '/admin/payments',
      icon: '💳',
    },
    {
      title: 'User Manager',
      description: 'Manage users and roles',
      href: '/admin/users',
      icon: '👥',
    },
    {
      title: 'Calendar Manager',
      description: 'Manage trip schedules',
      href: '/admin/calendar',
      icon: '📅',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage your pilgrimage platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Trips</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTrips || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingBookings || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Approved Bookings</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{approvedBookings || 0}</div>
          </CardContent>
        </Card>
      </div>

      {/* Admin Modules */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Management Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminModules.map((module) => (
            <Link key={module.href} href={module.href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <span className="text-3xl">{module.icon}</span>
                    <div>
                      <CardTitle className="text-lg">{module.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{module.description}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Bookings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          {recentBookings && recentBookings.length > 0 ? (
            <div className="space-y-4">
              {recentBookings.map((booking: any) => (
                <div key={booking.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                  <div>
                    <p className="font-semibold">{booking.profiles?.name}</p>
                    <p className="text-sm text-muted-foreground">{booking.trips?.title}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">₹{booking.total_amount.toLocaleString()}</p>
                    <span className={`text-xs px-2 py-1 rounded ${
                      booking.status === 'approved' ? 'bg-green-100 text-green-800' :
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No bookings yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
