'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function SiteManagerPage() {
  const [loading, setLoading] = useState(false)
  const [settings, setSettings] = useState<Record<string, string>>({})
  const supabase = createClient()

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    const { data } = await supabase.from('site_settings').select('*')
    if (data) {
      const settingsMap: Record<string, string> = {}
      data.forEach((setting) => {
        settingsMap[setting.key] = JSON.parse(setting.value)
      })
      setSettings(settingsMap)
    }
  }

  const updateSetting = async (key: string, value: string) => {
    setLoading(true)
    try {
      const { error } = await supabase
        .from('site_settings')
        .update({ value: JSON.stringify(value) })
        .eq('key', key)

      if (error) throw error
      toast.success('Setting updated successfully')
      fetchSettings()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const updates: Array<Promise<void>> = []

    formData.forEach((value, key) => {
      if (value !== settings[key]) {
        updates.push(updateSetting(key, value.toString()))
      }
    })

    await Promise.all(updates)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/admin" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Dashboard
      </Link>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Website Manager</h1>
        <p className="text-muted-foreground">
          Customize YOUR Divya Yatra website: homepage content, SEO settings, contact details, and social media links
        </p>
      </div>

      <Tabs defaultValue="homepage" className="space-y-6">
        <TabsList>
          <TabsTrigger value="homepage">Homepage</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
        </TabsList>

        <TabsContent value="homepage">
          <Card>
            <CardHeader>
              <CardTitle>Homepage Content</CardTitle>
              <CardDescription>Edit hero section and about content</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="hero_title">Hero Title</Label>
                  <Input
                    id="hero_title"
                    name="hero_title"
                    defaultValue={settings.hero_title || ''}
                    placeholder="Main hero title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hero_subtitle">Hero Subtitle</Label>
                  <Textarea
                    id="hero_subtitle"
                    name="hero_subtitle"
                    defaultValue={settings.hero_subtitle || ''}
                    placeholder="Hero subtitle text"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="about_title">About Section Title</Label>
                  <Input
                    id="about_title"
                    name="about_title"
                    defaultValue={settings.about_title || ''}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="about_content">About Section Content</Label>
                  <Textarea
                    id="about_content"
                    name="about_content"
                    defaultValue={settings.about_content || ''}
                    rows={5}
                  />
                </div>

                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>Update contact details</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="contact_email">Email</Label>
                  <Input
                    id="contact_email"
                    name="contact_email"
                    type="email"
                    defaultValue={settings.contact_email || ''}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact_phone">Phone</Label>
                  <Input
                    id="contact_phone"
                    name="contact_phone"
                    defaultValue={settings.contact_phone || ''}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact_address">Address</Label>
                  <Textarea
                    id="contact_address"
                    name="contact_address"
                    defaultValue={settings.contact_address || ''}
                    rows={3}
                  />
                </div>

                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seo">
          <Card>
            <CardHeader>
              <CardTitle>SEO Settings</CardTitle>
              <CardDescription>Optimize for search engines</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="seo_title">SEO Title</Label>
                  <Input
                    id="seo_title"
                    name="seo_title"
                    defaultValue={settings.seo_title || ''}
                    placeholder="Page title for search engines"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seo_description">SEO Description</Label>
                  <Textarea
                    id="seo_description"
                    name="seo_description"
                    defaultValue={settings.seo_description || ''}
                    placeholder="Meta description"
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground">
                    Recommended: 150-160 characters
                  </p>
                </div>

                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branding">
          <Card>
            <CardHeader>
              <CardTitle>Branding</CardTitle>
              <CardDescription>Manage logos and brand assets</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="site_logo">Site Logo URL</Label>
                  <Input
                    id="site_logo"
                    name="site_logo"
                    defaultValue={settings.site_logo || ''}
                    placeholder="/images/logo.png"
                  />
                  <p className="text-xs text-muted-foreground">
                    Upload images to Supabase Storage and use the URL here
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="footer_text">Footer Text</Label>
                  <Input
                    id="footer_text"
                    name="footer_text"
                    defaultValue={settings.footer_text || ''}
                  />
                </div>

                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
