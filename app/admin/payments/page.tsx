'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Loader2, Upload, QrCode, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function PaymentsManagerPage() {
  const [loading, setLoading] = useState(false)
  const [settings, setSettings] = useState<Record<string, string>>({})
  const [uploading, setUploading] = useState(false)
  const supabase = createClient()

  const BackButton = () => (
    <Link href="/admin">
      <Button variant="ghost" size="sm" className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>
    </Link>
  )

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    const { data } = await supabase
      .from('site_settings')
      .select('*')
      .in('key', ['payment_qr_image', 'payment_instructions'])

    if (data) {
      const settingsMap: Record<string, string> = {}
      data.forEach((setting) => {
        settingsMap[setting.key] = JSON.parse(setting.value)
      })
      setSettings(settingsMap)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      // Upload to Supabase Storage
      const fileExt = file.name.split('.').pop()
      const fileName = `qr-${Date.now()}.${fileExt}`
      const { data, error } = await supabase.storage
        .from('site-assets')
        .upload(`payment/${fileName}`, file)

      if (error) throw error

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('site-assets')
        .getPublicUrl(`payment/${fileName}`)

      // Update setting
      await supabase
        .from('site_settings')
        .update({ value: JSON.stringify(publicUrl) })
        .eq('key', 'payment_qr_image')

      toast.success('QR code uploaded successfully')
      fetchSettings()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setUploading(false)
    }
  }

  const updateInstructions = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const instructions = formData.get('instructions')

  const BackButton = () => (
    <Link href="/admin">
      <Button variant="ghost" size="sm" className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>
    </Link>
  )

    try {
      const { error } = await supabase
        .from('site_settings')
        .update({ value: JSON.stringify(instructions) })
        .eq('key', 'payment_instructions')

      if (error) throw error
      toast.success('Instructions updated successfully')
      fetchSettings()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <BackButton />
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Payment Manager</h1>
        <p className="text-muted-foreground">
          Manage payment QR codes and instructions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>QR Code Upload</CardTitle>
            <CardDescription>
              Upload payment QR code image for users to scan
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="qr-upload">Upload New QR Code</Label>
              <div className="flex items-center space-x-4">
                <Input
                  id="qr-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={uploading}
                />
                {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
              </div>
              <p className="text-xs text-muted-foreground">
                Supported formats: JPG, PNG, WebP (Max 2MB)
              </p>
            </div>

            {settings.payment_qr_image && (
              <div className="space-y-2">
                <Label>Current QR Code</Label>
                <div className="relative w-full max-w-sm">
                  <img
                    src={settings.payment_qr_image}
                    alt="Payment QR Code"
                    className="w-full h-auto rounded-lg border-2 border-border"
                  />
                  <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs">
                    Active
                  </div>
                </div>
              </div>
            )}

            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <QrCode className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">QR Code Guidelines</p>
                  <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                    <li>• Use high-resolution QR code (at least 500x500px)</li>
                    <li>• Ensure QR code is clearly visible and scannable</li>
                    <li>• Include payment account details if needed</li>
                    <li>• Test QR code before uploading</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Instructions</CardTitle>
            <CardDescription>
              Instructions shown to users during payment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={updateInstructions} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="instructions">Instructions</Label>
                <Textarea
                  id="instructions"
                  name="instructions"
                  defaultValue={settings.payment_instructions || ''}
                  rows={8}
                  placeholder="Enter payment instructions here..."
                />
                <p className="text-xs text-muted-foreground">
                  Provide clear instructions on how to make payment and upload proof
                </p>
              </div>

              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Update Instructions
              </Button>
            </form>

            <div className="mt-6 bg-muted/50 p-4 rounded-lg">
              <p className="font-semibold text-sm mb-2">Instruction Tips</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Mention payment methods accepted</li>
                <li>• Specify screenshot requirements</li>
                <li>• Include transaction ID if needed</li>
                <li>• Set expectations for approval time</li>
                <li>• Add support contact for payment issues</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Payment Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Payment statistics and reports will be displayed here.
            Connect to your booking data to show:
          </p>
          <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
            <li>Total payments received</li>
            <li>Pending payment approvals</li>
            <li>Rejected payments requiring resubmission</li>
            <li>Revenue by trip</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
