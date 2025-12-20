import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default async function NavigationManagerPage() {
  await requireAdmin()
  const supabase = await createClient()

  // Fetch navigation items
  const { data: navItems } = await supabase
    .from('navigation')
    .select('*')
    .order('order', { ascending: true })

  // Create navigation item
  async function createNavItem(formData: FormData) {
    'use server'
    const supabase = await createClient()
    
    const label = formData.get('label') as string
    const path = formData.get('path') as string
    const role_visibility = formData.get('role_visibility') as string
    const order = parseInt(formData.get('order') as string) || 0

    await supabase.from('navigation').insert({
      label,
      path,
      role_visibility,
      order,
      enabled: true,
    })

    revalidatePath('/admin/navigation')
  }

  // Toggle navigation item
  async function toggleNavItem(formData: FormData) {
    'use server'
    const supabase = await createClient()
    
    const id = formData.get('id') as string
    const enabled = formData.get('enabled') === 'true'

    await supabase
      .from('navigation')
      .update({ enabled: !enabled })
      .eq('id', id)

    revalidatePath('/admin/navigation')
  }

  // Delete navigation item
  async function deleteNavItem(formData: FormData) {
    'use server'
    const supabase = await createClient()
    
    const id = formData.get('id') as string

    await supabase.from('navigation').delete().eq('id', id)

    revalidatePath('/admin/navigation')
  }

  // Update order
  async function updateOrder(formData: FormData) {
    'use server'
    const supabase = await createClient()
    
    const id = formData.get('id') as string
    const order = parseInt(formData.get('order') as string)

    await supabase
      .from('navigation')
      .update({ order })
      .eq('id', id)

    revalidatePath('/admin/navigation')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/admin">
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
      </Link>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Navigation Manager</h1>
        <p className="text-muted-foreground">
          Manage menu items, visibility, and ordering
        </p>
      </div>

      <Tabs defaultValue="manage" className="space-y-6">
        <TabsList>
          <TabsTrigger value="manage">Manage Items</TabsTrigger>
          <TabsTrigger value="create">Create New</TabsTrigger>
        </TabsList>

        <TabsContent value="manage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Navigation Items</CardTitle>
              <CardDescription>Toggle visibility and reorder menu items</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {navItems && navItems.length > 0 ? (
                navItems.map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <form action={updateOrder} className="w-20">
                          <input type="hidden" name="id" value={item.id} />
                          <Input
                            type="number"
                            name="order"
                            defaultValue={item.order}
                            onChange={(e) => {
                              const form = e.target.form
                              if (form) form.requestSubmit()
                            }}
                            className="w-full"
                          />
                        </form>
                        <div>
                          <p className="font-semibold">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.path}</p>
                          <Badge variant="outline" className="mt-1">
                            {item.role_visibility || 'all'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <form action={toggleNavItem}>
                        <input type="hidden" name="id" value={item.id} />
                        <input type="hidden" name="enabled" value={item.enabled.toString()} />
                        <Button
                          type="submit"
                          variant={item.enabled ? 'default' : 'outline'}
                          size="sm"
                        >
                          {item.enabled ? 'Enabled' : 'Disabled'}
                        </Button>
                      </form>
                      <form action={deleteNavItem}>
                        <input type="hidden" name="id" value={item.id} />
                        <Button type="submit" variant="destructive" size="sm">
                          Delete
                        </Button>
                      </form>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No navigation items found. Create one to get started.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="create">
          <Card>
            <CardHeader>
              <CardTitle>Create Navigation Item</CardTitle>
              <CardDescription>Add a new menu item to the navigation</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={createNavItem} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="label">Label *</Label>
                  <Input
                    id="label"
                    name="label"
                    placeholder="e.g., About Us"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="path">Path *</Label>
                  <Input
                    id="path"
                    name="path"
                    placeholder="e.g., /about"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role_visibility">Visibility</Label>
                  <select
                    id="role_visibility"
                    name="role_visibility"
                    aria-label="Navigation item visibility"
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                  >
                    <option value="all">Everyone</option>
                    <option value="user">Logged-in Users Only</option>
                    <option value="admin">Admins Only</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="order">Order (position)</Label>
                  <Input
                    id="order"
                    name="order"
                    type="number"
                    defaultValue={0}
                    placeholder="0"
                  />
                </div>

                <Button type="submit" className="w-full">
                  Create Navigation Item
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
