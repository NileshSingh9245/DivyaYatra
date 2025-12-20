'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { CheckCircle, XCircle, Eye, ArrowLeft } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'

export default function BookingsManagerPage() {
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [filter, setFilter] = useState<string>('all')
  const supabase = createClient()

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    setLoading(true)
    
    // Try simpler query first to see if bookings exist
    const { data: simpleData, error: simpleError } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false })
    
    console.log('Simple query result:', { count: simpleData?.length, error: simpleError })
    
    // Then try with joins
    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        profiles!bookings_user_id_fkey (name, email, phone),
        trips!bookings_trip_id_fkey (title, holy_place, start_date)
      `)
      .order('created_at', { ascending: false })

    console.log('Fetch bookings with joins:', { data, error })
    
    if (error) {
      console.error('Error fetching bookings:', error)
      toast.error(`Failed to fetch bookings: ${error.message}`)
      // Fallback to simple data if joins fail
      if (simpleData) setBookings(simpleData)
    } else if (data) {
      console.log(`Found ${data.length} bookings`)
      setBookings(data)
    }
    
    setLoading(false)
  }

  const updateBookingStatus = async (bookingId: string, status: string) => {
    try {
      console.log('Updating booking:', bookingId, 'to status:', status)
      const { data, error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', bookingId)

      console.log('Update result:', { data, error })

      if (error) throw error
      toast.success(`Booking ${status}!`)
      fetchBookings()
      setSelectedBooking(null)
    } catch (error: any) {
      console.error('Update error:', error)
      toast.error(`Failed to update: ${error.message}`)
    }
  }

  const filteredBookings = filter === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filter)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/admin" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-foreground mb-2">Booking Manager</h1>
        <p className="text-muted-foreground">Manage all trip bookings and approvals</p>
      </div>

      <Tabs defaultValue="all" className="space-y-6" onValueChange={setFilter}>
        <TabsList>
          <TabsTrigger value="all">All Bookings</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <Card>
          <CardHeader>
            <CardTitle>
              {filter === 'all' ? 'All Bookings' : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Bookings`}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center py-8 text-muted-foreground">Loading...</p>
            ) : filteredBookings.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Trip</TableHead>
                    <TableHead>Seats</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{booking.profiles?.name}</p>
                          <p className="text-sm text-muted-foreground">{booking.profiles?.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{booking.trips?.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(booking.trips?.start_date), 'MMM dd, yyyy')}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>{booking.number_of_seats}</TableCell>
                      <TableCell>₹{booking.total_amount.toLocaleString()}</TableCell>
                      <TableCell className="text-sm">
                        {format(new Date(booking.created_at), 'MMM dd, yyyy')}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            booking.status === 'approved' ? 'default' :
                            booking.status === 'pending' ? 'secondary' :
                            'destructive'
                          }
                        >
                          {booking.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setSelectedBooking(booking)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {booking.status === 'pending' && (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-green-600"
                                onClick={() => updateBookingStatus(booking.id, 'approved')}
                              >
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-red-600"
                                onClick={() => updateBookingStatus(booking.id, 'rejected')}
                              >
                                <XCircle className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-center py-8 text-muted-foreground">
                No {filter !== 'all' ? filter : ''} bookings found
              </p>
            )}
          </CardContent>
        </Card>
      </Tabs>

      {/* Booking Details Dialog */}
      <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-2">User Information</h3>
                  <p className="text-sm"><strong>Name:</strong> {selectedBooking.profiles?.name}</p>
                  <p className="text-sm"><strong>Email:</strong> {selectedBooking.profiles?.email}</p>
                  <p className="text-sm"><strong>Phone:</strong> {selectedBooking.profiles?.phone || 'N/A'}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Trip Information</h3>
                  <p className="text-sm"><strong>Trip:</strong> {selectedBooking.trips?.title}</p>
                  <p className="text-sm"><strong>Place:</strong> {selectedBooking.trips?.holy_place}</p>
                  <p className="text-sm">
                    <strong>Date:</strong> {format(new Date(selectedBooking.trips?.start_date), 'MMM dd, yyyy')}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Booking Details</h3>
                <p className="text-sm"><strong>Seats:</strong> {selectedBooking.number_of_seats}</p>
                <p className="text-sm"><strong>Total Amount:</strong> ₹{selectedBooking.total_amount.toLocaleString()}</p>
                <p className="text-sm"><strong>Transaction ID:</strong> {selectedBooking.transaction_id || 'N/A'}</p>
                <p className="text-sm">
                  <strong>Status:</strong>{' '}
                  <Badge variant={
                    selectedBooking.status === 'approved' ? 'default' :
                    selectedBooking.status === 'pending' ? 'secondary' :
                    'destructive'
                  }>
                    {selectedBooking.status}
                  </Badge>
                </p>
              </div>

              {selectedBooking.payment_proof_url && (
                <div>
                  <h3 className="font-semibold mb-2">Payment Proof</h3>
                  <img
                    src={selectedBooking.payment_proof_url}
                    alt="Payment proof"
                    className="max-w-full h-auto rounded-lg border"
                  />
                </div>
              )}

              {selectedBooking.notes && (
                <div>
                  <h3 className="font-semibold mb-2">Notes</h3>
                  <p className="text-sm">{selectedBooking.notes}</p>
                </div>
              )}

              {selectedBooking.status === 'pending' && (
                <div className="flex justify-end space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => updateBookingStatus(selectedBooking.id, 'rejected')}
                  >
                    Reject
                  </Button>
                  <Button onClick={() => updateBookingStatus(selectedBooking.id, 'approved')}>
                    Approve
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
