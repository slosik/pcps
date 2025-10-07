// Types for foster_family table

export interface FosterFamily {
  id: number
  created_at: string
  person_name: string
  person_age?: number
  help_type: string
  description: string
  money?: number
  current_money?: number
}

export interface FosterFamilyInsert {
  person_name: string
  person_age?: number
  help_type: string
  description: string
  money?: number
  current_money?: number
}

export interface FosterFamilyUpdate {
  person_name?: string
  person_age?: number
  help_type?: string
  description?: string
  money?: number
  current_money?: number
}
