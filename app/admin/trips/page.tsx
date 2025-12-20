'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { Plus, Edit, Trash2, Upload, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function TripsManagerPage() {
  const [trips, setTrips] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTrip, setEditingTrip] = useState<any>(null)
  const [uploading, setUploading] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    fetchTrips()
  }, [])

  const fetchTrips = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('trips')
      .select('*')
      .order('start_date', { ascending: false })

    if (data) setTrips(data)
    setLoading(false)
  }

  const handleFileUpload = async (file: File) => {
    if (!file) return null

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
    if (!validTypes.includes(file.type)) {
      toast.error('Please upload JPG, PNG, or PDF files only')
      return null
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB')
      return null
    }

    setUploading(true)
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
      const filePath = `${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('trip-images')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('trip-images')
        .getPublicUrl(filePath)

      setUploading(false)
      return publicUrl
    } catch (error: any) {
      setUploading(false)
      toast.error('Failed to upload file: ' + error.message)
      return null
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    // Handle file upload if present
    const fileInput = formData.get('thumbnail_file') as File
    let thumbnailUrl = formData.get('thumbnail_url') as string

    if (fileInput && fileInput.size > 0) {
      const uploadedUrl = await handleFileUpload(fileInput)
      if (uploadedUrl) {
        thumbnailUrl = uploadedUrl
      } else {
        return // Stop if upload failed
      }
    }

    const tripData = {
      title: formData.get('title'),
      holy_place: formData.get('holy_place'),
      description: formData.get('description'),
      start_date: formData.get('start_date'),
      end_date: formData.get('end_date'),
      duration: parseInt(formData.get('duration') as string),
      price: parseFloat(formData.get('price') as string),
      seat_limit: parseInt(formData.get('seat_limit') as string),
      seats_available: parseInt(formData.get('seats_available') as string),
      thumbnail_url: thumbnailUrl,
      registration_open: formData.get('registration_open') === 'true',
      status: formData.get('status'),
    }

    try {
      if (editingTrip) {
        const { error } = await supabase
          .from('trips')
          .update(tripData)
          .eq('id', editingTrip.id)
        if (error) throw error
        toast.success('Trip updated successfully')
      } else {
        const { error } = await supabase
          .from('trips')
          .insert([tripData])
        if (error) throw error
        toast.success('Trip created successfully')
      }
      setDialogOpen(false)
      setEditingTrip(null)
      fetchTrips()
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this trip?')) return

    try {
      const { error } = await supabase
        .from('trips')
        .delete()
        .eq('id', id)
      if (error) throw error
      toast.success('Trip deleted successfully')
      fetchTrips()
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Trip Manager</h1>
          <p className="text-muted-foreground">Create and manage pilgrimage trips</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingTrip(null)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Trip
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingTrip ? 'Edit Trip' : 'Create New Trip'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="title">Trip Title *</Label>
                  <Input
                    id="title"
                    name="title"
                    defaultValue={editingTrip?.title}
                    required
                  />
                </div>

                <div className="col-span-2 space-y-2">
                  <Label htmlFor="holy_place">Holy Place *</Label>
                  <Input
                    id="holy_place"
                    name="holy_place"
                    defaultValue={editingTrip?.holy_place}
                    required
                  />
                </div>

                <div className="col-span-2 space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    defaultValue={editingTrip?.description}
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="start_date">Start Date *</Label>
                  <Input
                    id="start_date"
                    name="start_date"
                    type="date"
                    defaultValue={editingTrip?.start_date}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="end_date">End Date *</Label>
                  <Input
                    id="end_date"
                    name="end_date"
                    type="date"
                    defaultValue={editingTrip?.end_date}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (days) *</Label>
                  <Input
                    id="duration"
                    name="duration"
                    type="number"
                    defaultValue={editingTrip?.duration || 1}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Price (₹) *</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    step="0.01"
                    defaultValue={editingTrip?.price}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seat_limit">Seat Limit *</Label>
                  <Input
                    id="seat_limit"
                    name="seat_limit"
                    type="number"
                    defaultValue={editingTrip?.seat_limit || editingTrip?.seats_available}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seats_available">Seats Available *</Label>
                  <Input
                    id="seats_available"
                    name="seats_available"
                    type="number"
                    defaultValue={editingTrip?.seats_available || editingTrip?.seat_limit}
                    required
                  />
                </div>

                <div className="col-span-2 space-y-2">
                  <Label htmlFor="thumbnail_file">Trip Image/Document (JPG or PDF)</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="thumbnail_file"
                      name="thumbnail_file"
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="flex-1"
                    />
                    {uploading && (
                      <span className="text-sm text-muted-foreground">Uploading...</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Upload a JPG, PNG, or PDF file (max 5MB). Leave empty to keep existing image.
                  </p>
                </div>

                <div className="col-span-2 space-y-2">
                  <Label htmlFor="thumbnail_url">Or Enter Image URL</Label>
                  <Input
                    id="thumbnail_url"
                    name="thumbnail_url"
                    defaultValue={editingTrip?.thumbnail_url}
                    placeholder="https://example.com/image.jpg or /images/trip.jpg"
                  />
                  <p className="text-xs text-muted-foreground">
                    Current: {editingTrip?.thumbnail_url || 'None'}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status *</Label>
                  <select
                    id="status"
                    name="status"
                    aria-label="Trip status"
                    defaultValue={editingTrip?.status || 'upcoming'}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                    required
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="registration_open">Registration Open *</Label>
                  <select
                    id="registration_open"
                    name="registration_open"
                    aria-label="Registration status"
                    defaultValue={editingTrip?.registration_open?.toString() || 'true'}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                    required
                  >
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => {
                  setDialogOpen(false)
                  setEditingTrip(null)
                }} disabled={uploading}>
                  Cancel
                </Button>
                <Button type="submit" disabled={uploading}>
                  {uploading ? 'Uploading...' : editingTrip ? 'Update' : 'Create'} Trip
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Trips</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center py-8 text-muted-foreground">Loading...</p>
          ) : trips.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Holy Place</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Seats</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trips.map((trip) => (
                  <TableRow key={trip.id}>
                    <TableCell className="font-medium">{trip.title}</TableCell>
                    <TableCell>{trip.holy_place}</TableCell>
                    <TableCell className="text-sm">
                      {format(new Date(trip.start_date), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>₹{trip.price.toLocaleString()}</TableCell>
                    <TableCell>
                      {trip.seats_available}/{trip.seat_limit}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          trip.status === 'upcoming' ? 'default' :
                          trip.status === 'ongoing' ? 'secondary' :
                          'outline'
                        }
                      >
                        {trip.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setEditingTrip(trip)
                            setDialogOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(trip.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center py-8 text-muted-foreground">No trips found</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
