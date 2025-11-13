import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus, Mail, Phone, Building, Users } from 'lucide-react'
import Link from 'next/link'

export default async function ContactsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get user's organization
  const { data: membership } = await supabase
    .from('organization_members')
    .select('organization_id')
    .eq('user_id', user!.id)
    .single()

  if (!membership) {
    return <div>No organization found</div>
  }

  // Fetch contacts
  const { data: contacts } = await supabase
    .from('contacts')
    .select(`
      *,
      assignedTo:assigned_to(full_name),
      createdBy:created_by(full_name)
    `)
    .eq('organization_id', membership.organization_id)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Contacts</h1>
          <p className="text-gray-600 mt-1">Manage your customer and client relationships</p>
        </div>
        <Link href="/dashboard/contacts/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Contact
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {contacts && contacts.length > 0 ? (
          contacts.map((contact) => (
            <Link key={contact.id} href={`/dashboard/contacts/${contact.id}`}>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">
                      {contact.first_name} {contact.last_name}
                    </h3>
                    {contact.position && contact.company && (
                      <p className="text-sm text-gray-600 mt-1">
                        {contact.position} at {contact.company}
                      </p>
                    )}
                  </div>
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-lg">
                    {contact.first_name[0]}{contact.last_name[0]}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {contact.email && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="h-4 w-4 mr-2" />
                      {contact.email}
                    </div>
                  )}
                  {contact.phone && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="h-4 w-4 mr-2" />
                      {contact.phone}
                    </div>
                  )}
                  {contact.company && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Building className="h-4 w-4 mr-2" />
                      {contact.company}
                    </div>
                  )}
                </div>

                {contact.assignedTo && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-gray-500">
                      Assigned to: <span className="font-medium">{contact.assignedTo.full_name}</span>
                    </p>
                  </div>
                )}
              </Card>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No contacts yet</h3>
            <p className="text-gray-600 mb-4">Get started by creating your first contact</p>
            <Link href="/dashboard/contacts/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Contact
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
