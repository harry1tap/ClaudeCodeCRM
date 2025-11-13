import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function SettingsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user!.id)
    .single()

  const { data: membership } = await supabase
    .from('organization_members')
    .select('*, organization:organization_id(*)')
    .eq('user_id', user!.id)
    .single()

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and organization settings</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="text-sm text-gray-600">Full Name</div>
            <div className="font-medium">{profile?.full_name || 'Not set'}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Email</div>
            <div className="font-medium">{profile?.email}</div>
          </div>
        </CardContent>
      </Card>

      {membership && (
        <Card>
          <CardHeader>
            <CardTitle>Organization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-sm text-gray-600">Organization Name</div>
              <div className="font-medium">{membership.organization.name}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Your Role</div>
              <div className="font-medium capitalize">{membership.role}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Organization Slug</div>
              <div className="font-medium">{membership.organization.slug}</div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
