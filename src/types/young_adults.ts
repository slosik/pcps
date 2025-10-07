// Types for young_adults table

export interface YoungAdult {
  id: number
  created_at: string
  person_name: string
  person_age?: number
  help_type: string
  description: string
  money?: number
  current_money?: number
}

export interface YoungAdultInsert {
  person_name: string
  person_age?: number
  help_type: string
  description: string
  money?: number
  current_money?: number
}

export interface YoungAdultUpdate {
  person_name?: string
  person_age?: number
  help_type?: string
  description?: string
  money?: number
  current_money?: number
}
