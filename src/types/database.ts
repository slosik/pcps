import type { Kid, KidInsert, KidUpdate } from "./kids"
import type {
  FosterFamily,
  FosterFamilyInsert,
  FosterFamilyUpdate
} from "./foster_family"
import type { YoungAdult, YoungAdultInsert, YoungAdultUpdate } from "./young_adults"
import type { Partner, PartnerInsert, PartnerUpdate } from "./partners"

// Supabase database schema
export interface Database {
  public: {
    Tables: {
      kids: {
        Row: Kid
        Insert: KidInsert
        Update: KidUpdate
      }
      young_adults: {
        Row: YoungAdult
        Insert: YoungAdultInsert
        Update: YoungAdultUpdate
      }
      foster_family: {
        Row: FosterFamily
        Insert: FosterFamilyInsert
        Update: FosterFamilyUpdate
      }
      partners: {
        Row: Partner
        Insert: PartnerInsert
        Update: PartnerUpdate
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
