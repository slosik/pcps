// Types for kids table
export interface Kid {
  id: number
  created_at: string
  person_name: string
  person_age?: number
  help_type: string
  description: string
  money?: number
  current_money?: number
}

export interface KidInsert {
  person_name: string
  person_age?: number
  help_type: string
  description: string
  money?: number
  current_money?: number
}

export interface KidUpdate {
  person_name?: string
  person_age?: number
  help_type?: string
  description?: string
  money?: number
  current_money?: number
}
