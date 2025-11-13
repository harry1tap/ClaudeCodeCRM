import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export default async function PipelinePage() {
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

  const { data: deals } = await supabase
    .from('deals')
    .select(`
      *,
      contact:contact_id(first_name, last_name, company)
    `)
    .eq('organization_id', membership.organization_id)
    .order('created_at', { ascending: false })

  const stages = ['lead', 'qualified', 'proposal', 'negotiation', 'won', 'lost']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sales Pipeline</h1>
          <p className="text-gray-600 mt-1">Track deals through your sales process</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Deal
        </Button>
      </div>

      <div className="grid grid-cols-6 gap-4">
        {stages.map((stage) => {
          const stageDeals = deals?.filter(d => d.stage === stage) || []
          return (
            <div key={stage} className="bg-gray-100 rounded-lg p-4">
              <div className="font-semibold mb-4 capitalize">
                {stage} ({stageDeals.length})
              </div>
              <div className="space-y-2">
                {stageDeals.map((deal) => (
                  <div key={deal.id} className="bg-white p-3 rounded shadow-sm">
                    <div className="font-medium text-sm">{deal.title}</div>
                    <div className="text-xs text-gray-600 mt-1">
                      {deal.contact.company || `${deal.contact.first_name} ${deal.contact.last_name}`}
                    </div>
                    <div className="text-sm font-semibold mt-2">
                      ${deal.value.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
