import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, FolderKanban, CheckSquare, DollarSign } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get user's organization
  const { data: membership } = await supabase
    .from('organization_members')
    .select('organization_id, role, organizations(*)')
    .eq('user_id', user!.id)
    .single()

  if (!membership) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">No Organization Found</h2>
          <p className="text-gray-600">You need to be part of an organization to access the dashboard.</p>
        </div>
      </div>
    )
  }

  const orgId = membership.organization_id

  // Fetch statistics
  const [
    { count: contactsCount },
    { count: projectsCount },
    { count: tasksCount },
    { count: dealsCount },
  ] = await Promise.all([
    supabase.from('contacts').select('*', { count: 'exact', head: true }).eq('organization_id', orgId),
    supabase.from('projects').select('*', { count: 'exact', head: true }).eq('organization_id', orgId),
    supabase.from('tasks').select('*', { count: 'exact', head: true }).eq('organization_id', orgId).neq('status', 'done'),
    supabase.from('deals').select('*', { count: 'exact', head: true }).eq('organization_id', orgId).in('stage', ['lead', 'qualified', 'proposal', 'negotiation']),
  ])

  const stats = [
    {
      name: 'Total Contacts',
      value: contactsCount || 0,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Active Projects',
      value: projectsCount || 0,
      icon: FolderKanban,
      color: 'bg-green-500',
    },
    {
      name: 'Open Tasks',
      value: tasksCount || 0,
      icon: CheckSquare,
      color: 'bg-yellow-500',
    },
    {
      name: 'Active Deals',
      value: dealsCount || 0,
      icon: DollarSign,
      color: 'bg-purple-500',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back! Here's an overview of your workspace.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.name}
              </CardTitle>
              <div className={`${stat.color} p-2 rounded-lg`}>
                <stat.icon className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">No recent activity</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">No upcoming tasks</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
