import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus, FileText } from 'lucide-react'
import { formatCurrency, formatDate } from '@/utils/format'
import Link from 'next/link'

export default async function InvoicesPage() {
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

  const { data: invoices } = await supabase
    .from('invoices')
    .select(`
      *,
      client:client_id(first_name, last_name, company)
    `)
    .eq('organization_id', membership.organization_id)
    .order('created_at', { ascending: false })

  const statusColors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800',
    sent: 'bg-blue-100 text-blue-800',
    paid: 'bg-green-100 text-green-800',
    overdue: 'bg-red-100 text-red-800',
    cancelled: 'bg-gray-100 text-gray-800',
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Invoices</h1>
          <p className="text-gray-600 mt-1">Manage invoices and billing</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Invoice
        </Button>
      </div>

      <div className="space-y-4">
        {invoices && invoices.length > 0 ? (
          invoices.map((invoice) => (
            <Card key={invoice.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-lg">{invoice.invoice_number}</h3>
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${statusColors[invoice.status]}`}>
                        {invoice.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {invoice.client.company || `${invoice.client.first_name} ${invoice.client.last_name}`}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Issue Date: {formatDate(invoice.issue_date)} | Due: {formatDate(invoice.due_date)}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{formatCurrency(invoice.total)}</div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No invoices yet</h3>
            <p className="text-gray-600 mb-4">Create your first invoice</p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
