import { supabase } from "./supabase"
import type { Kid, KidInsert, KidUpdate } from "../types/kids"
import type {
  FosterFamily,
  FosterFamilyInsert,
  FosterFamilyUpdate
} from "../types/foster_family"
import type {
  YoungAdult,
  YoungAdultInsert,
  YoungAdultUpdate
} from "../types/young_adults"
import type { Partner, PartnerInsert, PartnerUpdate } from "../types/partners"

// Functions for partners table
export const partnersApi = {
  // Get all partners
  getAll: async (): Promise<Partner[]> => {
    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error
    return data || []
  },
  // Get recent partners limited
  getRecent: async (limit: number): Promise<Partner[]> => {
    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit)

    if (error) throw error
    return data || []
  },
  // Get partner by id
  getById: async (id: number): Promise<Partner | null> => {
    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    if (error) throw error
    return data
  },
  // Create partner
  create: async (payload: PartnerInsert): Promise<Partner> => {
    const { data, error } = await supabase
      .from("partners")
      .insert(payload)
      .select("*")
      .single()

    if (error) throw error
    return data as Partner
  },
  // Update partner
  update: async (id: number, payload: PartnerUpdate): Promise<Partner> => {
    const { data, error } = await supabase
      .from("partners")
      .update(payload)
      .eq("id", id)
      .select("*")
      .single()

    if (error) throw error
    return data as Partner
  },
  // Delete partner
  remove: async (id: number): Promise<void> => {
    const { error } = await supabase.from("partners").delete().eq("id", id)

    if (error) throw error
  }
}

// Functions for kids table
export const kidsApi = {
  // Get all kids
  getAll: async (): Promise<Kid[]> => {
    const { data, error } = await supabase
      .from("kids")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error
    return data || []
  },
  // Get recent kids limited
  getRecent: async (limit: number): Promise<Kid[]> => {
    const { data, error } = await supabase
      .from("kids")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit)

    if (error) throw error
    return data || []
  },
  // Get kid by id
  getById: async (id: number): Promise<Kid | null> => {
    const { data, error } = await supabase
      .from("kids")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    if (error) throw error
    return data
  },
  // Create kid
  create: async (payload: KidInsert): Promise<Kid> => {
    const { data, error } = await supabase
      .from("kids")
      .insert(payload)
      .select("*")
      .single()

    if (error) throw error
    return data as Kid
  },
  // Update kid
  update: async (id: number, payload: KidUpdate): Promise<Kid> => {
    const { data, error } = await supabase
      .from("kids")
      .update(payload)
      .eq("id", id)
      .select("*")
      .single()

    if (error) throw error
    return data as Kid
  },
  // Delete kid
  remove: async (id: number): Promise<void> => {
    const { error } = await supabase.from("kids").delete().eq("id", id)

    if (error) throw error
  }
}

// Functions for foster_family table
export const fosterFamilyApi = {
  // Get all foster families
  getAll: async (): Promise<FosterFamily[]> => {
    const { data, error } = await supabase
      .from("foster_family")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error
    return data || []
  },
  getRecent: async (limit: number): Promise<FosterFamily[]> => {
    const { data, error } = await supabase
      .from("foster_family")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit)

    if (error) throw error
    return data || []
  },
  getById: async (id: number): Promise<FosterFamily | null> => {
    const { data, error } = await supabase
      .from("foster_family")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    if (error) throw error
    return data
  },
  create: async (payload: FosterFamilyInsert): Promise<FosterFamily> => {
    const { data, error } = await supabase
      .from("foster_family")
      .insert(payload)
      .select("*")
      .single()

    if (error) throw error
    return data as FosterFamily
  },
  update: async (id: number, payload: FosterFamilyUpdate): Promise<FosterFamily> => {
    const { data, error } = await supabase
      .from("foster_family")
      .update(payload)
      .eq("id", id)
      .select("*")
      .single()

    if (error) throw error
    return data as FosterFamily
  },
  remove: async (id: number): Promise<void> => {
    const { error } = await supabase.from("foster_family").delete().eq("id", id)

    if (error) throw error
  }
}

// Functions for young_adults table
export const youngAdultsApi = {
  // Get all young adults
  getAll: async (): Promise<YoungAdult[]> => {
    const { data, error } = await supabase
      .from("young_adults")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error
    return data || []
  },
  getRecent: async (limit: number): Promise<YoungAdult[]> => {
    const { data, error } = await supabase
      .from("young_adults")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit)

    if (error) throw error
    return data || []
  },
  getById: async (id: number): Promise<YoungAdult | null> => {
    const { data, error } = await supabase
      .from("young_adults")
      .select("*")
      .eq("id", id)
      .maybeSingle()

    if (error) throw error
    return data
  },
  create: async (payload: YoungAdultInsert): Promise<YoungAdult> => {
    const { data, error } = await supabase
      .from("young_adults")
      .insert(payload)
      .select("*")
      .single()

    if (error) throw error
    return data as YoungAdult
  },
  update: async (id: number, payload: YoungAdultUpdate): Promise<YoungAdult> => {
    const { data, error } = await supabase
      .from("young_adults")
      .update(payload)
      .eq("id", id)
      .select("*")
      .single()

    if (error) throw error
    return data as YoungAdult
  },
  remove: async (id: number): Promise<void> => {
    const { error } = await supabase.from("young_adults").delete().eq("id", id)

    if (error) throw error
  }
}
