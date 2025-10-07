export interface Partner {
  id: number
  created_at: string
  name: string
}

export interface PartnerInsert {
  name: string
}

export interface PartnerUpdate {
  name?: string
}
