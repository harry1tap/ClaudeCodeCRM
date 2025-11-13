import { Database } from './supabase'

// Database types
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type Enums<T extends keyof Database['public']['Enums']> = Database['public']['Enums'][T]

// User and Organization
export type User = Tables<'users'>
export type Organization = Tables<'organizations'>
export type OrganizationMember = Tables<'organization_members'>

// Contacts
export type Contact = Tables<'contacts'>
export type ContactWithRelations = Contact & {
  organization: Organization
  assignedTo?: User
}

// Projects
export type Project = Tables<'projects'>
export type ProjectWithRelations = Project & {
  organization: Organization
  client?: Contact
  members: User[]
}

// Tasks
export type Task = Tables<'tasks'>
export type TaskWithRelations = Task & {
  project?: Project
  assignedTo?: User
  createdBy: User
}

// Sales Pipeline
export type Deal = Tables<'deals'>
export type DealStage = Enums<'deal_stage'>
export type DealWithRelations = Deal & {
  contact: Contact
  organization: Organization
  assignedTo?: User
}

// Time Tracking
export type TimeEntry = Tables<'time_entries'>
export type TimeEntryWithRelations = TimeEntry & {
  user: User
  project?: Project
  task?: Task
}

// Invoices
export type Invoice = Tables<'invoices'>
export type InvoiceItem = Tables<'invoice_items'>
export type InvoiceStatus = Enums<'invoice_status'>
export type InvoiceWithRelations = Invoice & {
  client: Contact
  items: InvoiceItem[]
  organization: Organization
}

// User Roles
export type UserRole = Enums<'user_role'>

// Common types
export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}
