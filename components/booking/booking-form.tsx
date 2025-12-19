'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { Loader2, Upload } from 'lucide-react'

interface BookingFormProps {
  trip: any
  user: any
}

export function BookingForm({ trip, user }: BookingFormProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [paymentProof, setPaymentProof] = useState<File | null>(null)
  const [seats, setSeats] = useState(1)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    try {
      const formData = new FormData(e.currentTarget)
      let paymentProofUrl = null

      // Upload payment proof if provided
      if (paymentProof) {
        const fileExt = paymentProof.name.split('.').pop()
        const fileName = `${user.id}/${Date.now()}.${fileExt}`
        const { error: uploadError, data } = await supabase.storage
          .from('payment-proofs')
          .upload(fileName, paymentProof)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('payment-proofs')
          .getPublicUrl(fileName)

        paymentProofUrl = publicUrl
      }

      // Create booking
      const { error } = await supabase.from('bookings').insert({
        user_id: user.id,
        trip_id: trip.id,
        number_of_seats: seats,
        total_amount: trip.price * seats,
        payment_proof_url: paymentProofUrl,
        transaction_id: formData.get('transaction_id'),
        notes: formData.get('notes'),
        status: 'pending',
      })

      if (error) throw error

      toast.success('Booking submitted successfully! Awaiting admin approval.')
      setOpen(false)
      router.push('/user/dashboard')
      router.refresh()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const totalAmount = trip.price * seats

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full bg-primary hover:bg-primary/90">
          Book Now
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book Your Pilgrimage</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="seats">Number of Seats</Label>
            <Input
              id="seats"
              name="seats"
              type="number"
              min="1"
              max={trip.seats_available}
              value={seats}
              onChange={(e) => setSeats(parseInt(e.target.value))}
              required
            />
            <p className="text-xs text-muted-foreground">
              Available seats: {trip.seats_available}
            </p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total Amount:</span>
              <span className="text-2xl font-bold text-primary">
                ₹{totalAmount.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Payment Instructions</Label>
            <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-2">
              <p>1. Scan the QR code below or transfer to our account</p>
              <p>2. Upload payment screenshot</p>
              <p>3. Enter transaction ID</p>
              <p>4. Submit for approval</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="payment-proof">Upload Payment Screenshot *</Label>
            <Input
              id="payment-proof"
              type="file"
              accept="image/*"
              onChange={(e) => setPaymentProof(e.target.files?.[0] || null)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="transaction_id">Transaction ID (Optional)</Label>
            <Input
              id="transaction_id"
              name="transaction_id"
              placeholder="Enter transaction reference number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="Any special requests or requirements"
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Booking
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
