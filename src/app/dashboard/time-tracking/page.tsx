import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus, Clock } from 'lucide-react'
import { formatDateTime } from '@/utils/format'

export default async function TimeTrackingPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: membership } = await supabase
    .from('organization_members')
    .select('organization_id')
    .eq('user_id', user!.id)
    .single()

  if (!membership) {
    return <div>No organization found</div>
  }

  const { data: timeEntries } = await supabase
    .from('time_entries')
    .select(`
      *,
      user:user_id(full_name),
      project:project_id(name),
      task:task_id(title)
    `)
    .eq('organization_id', membership.organization_id)
    .order('start_time', { ascending: false })
    .limit(50)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Time Tracking</h1>
          <p className="text-gray-600 mt-1">Track time spent on projects and tasks</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Start Timer
        </Button>
      </div>

      <div className="space-y-4">
        {timeEntries && timeEntries.length > 0 ? (
          timeEntries.map((entry) => (
            <Card key={entry.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="font-medium">{entry.user.full_name}</div>
                      {entry.project && (
                        <div className="text-sm text-gray-600">
                          {entry.project.name}
                          {entry.task && ` - ${entry.task.title}`}
                        </div>
                      )}
                      {entry.description && (
                        <div className="text-sm text-gray-600 mt-1">{entry.description}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">
                    {entry.duration ? `${Math.floor(entry.duration / 60)}h ${entry.duration % 60}m` : 'Running'}
                  </div>
                  <div className="text-sm text-gray-600">
                    {formatDateTime(entry.start_time)}
                  </div>
                  {entry.billable && (
                    <span className="inline-block mt-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                      Billable
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-12">
            <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No time entries yet</h3>
            <p className="text-gray-600 mb-4">Start tracking your time</p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Start Timer
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
