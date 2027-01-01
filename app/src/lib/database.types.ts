// 데이터베이스 타입. Modudolbom Supabase 프로젝트(ocwcxwtgklpyqwciygso)에서 만들었어요(2026-12-30).
// 스키마를 바꾼 뒤에는 다시 만들어요:
//   npx supabase gen types typescript --project-id ocwcxwtgklpyqwciygso > src/lib/database.types.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          building_name: string | null
          complex_id: string | null
          created_at: string
          detail: string | null
          dong_code: string | null
          dong_name: string | null
          entry_code: string | null
          entry_method: string
          id: string
          is_default: boolean
          label: string
          lat: number | null
          lng: number | null
          owner_id: string
          pickup_note: string | null
          road_address: string
        }
        ComputedFields: never
        Insert: {
          building_name?: string | null
          complex_id?: string | null
          created_at?: string
          detail?: string | null
          dong_code?: string | null
          dong_name?: string | null
          entry_code?: string | null
          entry_method?: string
          id?: string
          is_default?: boolean
          label?: string
          lat?: number | null
          lng?: number | null
          owner_id: string
          pickup_note?: string | null
          road_address: string
        }
        Update: {
          building_name?: string | null
          complex_id?: string | null
          created_at?: string
          detail?: string | null
          dong_code?: string | null
          dong_name?: string | null
          entry_code?: string | null
          entry_method?: string
          id?: string
          is_default?: boolean
          label?: string
          lat?: number | null
          lng?: number | null
          owner_id?: string
          pickup_note?: string | null
          road_address?: string
        }
        Relationships: [
          {
            foreignKeyName: "addresses_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_request_dogs: {
        Row: {
          dog_id: string
          request_id: string
        }
        ComputedFields: never
        Insert: {
          dog_id: string
          request_id: string
        }
        Update: {
          dog_id?: string
          request_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_request_dogs_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_request_dogs_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "booking_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_request_slots: {
        Row: {
          day: string | null
          id: string
          request_id: string
          start_time: string
          weekday: number | null
        }
        ComputedFields: never
        Insert: {
          day?: string | null
          id?: string
          request_id: string
          start_time: string
          weekday?: number | null
        }
        Update: {
          day?: string | null
          id?: string
          request_id?: string
          start_time?: string
          weekday?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_request_slots_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "booking_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_requests: {
        Row: {
          address_id: string | null
          created_at: string
          duration_min: number
          end_date: string | null
          guardian_id: string
          id: string
          is_urgent: boolean
          pickup_note: string | null
          schedule: Database["public"]["Enums"]["schedule_kind"]
          start_date: string
        }
        ComputedFields: never
        Insert: {
          address_id?: string | null
          created_at?: string
          duration_min: number
          end_date?: string | null
          guardian_id: string
          id?: string
          is_urgent?: boolean
          pickup_note?: string | null
          schedule: Database["public"]["Enums"]["schedule_kind"]
          start_date: string
        }
        Update: {
          address_id?: string | null
          created_at?: string
          duration_min?: number
          end_date?: string | null
          guardian_id?: string
          id?: string
          is_urgent?: boolean
          pickup_note?: string | null
          schedule?: Database["public"]["Enums"]["schedule_kind"]
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_requests_address_id_fkey"
            columns: ["address_id"]
            isOneToOne: false
            referencedRelation: "addresses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_requests_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          confirmed_at: string | null
          created_at: string
          guardian_confirmed_at: string | null
          guardian_id: string
          id: string
          price_per_walk: number
          request_id: string
          sitter_confirmed_at: string | null
          sitter_id: string
          status: Database["public"]["Enums"]["booking_status"]
          target_id: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          created_at?: string
          guardian_confirmed_at?: string | null
          guardian_id: string
          id?: string
          price_per_walk: number
          request_id: string
          sitter_confirmed_at?: string | null
          sitter_id: string
          status?: Database["public"]["Enums"]["booking_status"]
          target_id: string
        }
        Update: {
          confirmed_at?: string | null
          created_at?: string
          guardian_confirmed_at?: string | null
          guardian_id?: string
          id?: string
          price_per_walk?: number
          request_id?: string
          sitter_confirmed_at?: string | null
          sitter_id?: string
          status?: Database["public"]["Enums"]["booking_status"]
          target_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "booking_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_sitter_id_fkey"
            columns: ["sitter_id"]
            isOneToOne: false
            referencedRelation: "sitter_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "bookings_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: true
            referencedRelation: "request_targets"
            referencedColumns: ["id"]
          },
        ]
      }
      dogs: {
        Row: {
          birth_year: number | null
          breed: string | null
          created_at: string
          id: string
          name: string
          notes: string | null
          owner_id: string
          photo_path: string | null
          size: Database["public"]["Enums"]["dog_size"]
        }
        ComputedFields: never
        Insert: {
          birth_year?: number | null
          breed?: string | null
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          owner_id: string
          photo_path?: string | null
          size: Database["public"]["Enums"]["dog_size"]
        }
        Update: {
          birth_year?: number | null
          breed?: string | null
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          owner_id?: string
          photo_path?: string | null
          size?: Database["public"]["Enums"]["dog_size"]
        }
        Relationships: [
          {
            foreignKeyName: "dogs_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          body: string
          created_at: string
          id: string
          sender_id: string | null
          target_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          sender_id?: string | null
          target_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          sender_id?: string | null
          target_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "request_targets"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          complex_id: string | null
          complex_name: string | null
          created_at: string
          display_name: string
          id: string
          identity_verified_at: string | null
          is_guardian: boolean
          is_sitter: boolean
          neighborhood: string | null
          photo_path: string | null
          residence_verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          complex_id?: string | null
          complex_name?: string | null
          created_at?: string
          display_name: string
          id: string
          identity_verified_at?: string | null
          is_guardian?: boolean
          is_sitter?: boolean
          neighborhood?: string | null
          photo_path?: string | null
          residence_verified_at?: string | null
        }
        Update: {
          complex_id?: string | null
          complex_name?: string | null
          created_at?: string
          display_name?: string
          id?: string
          identity_verified_at?: string | null
          is_guardian?: boolean
          is_sitter?: boolean
          neighborhood?: string | null
          photo_path?: string | null
          residence_verified_at?: string | null
        }
        Relationships: []
      }
      request_targets: {
        Row: {
          created_at: string
          id: string
          is_new_sitter_slot: boolean
          request_id: string
          responded_at: string | null
          sitter_id: string
          status: Database["public"]["Enums"]["target_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_new_sitter_slot?: boolean
          request_id: string
          responded_at?: string | null
          sitter_id: string
          status?: Database["public"]["Enums"]["target_status"]
        }
        Update: {
          created_at?: string
          id?: string
          is_new_sitter_slot?: boolean
          request_id?: string
          responded_at?: string | null
          sitter_id?: string
          status?: Database["public"]["Enums"]["target_status"]
        }
        Relationships: [
          {
            foreignKeyName: "request_targets_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "booking_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "request_targets_sitter_id_fkey"
            columns: ["sitter_id"]
            isOneToOne: false
            referencedRelation: "sitter_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      reviews: {
        Row: {
          body: string | null
          created_at: string
          guardian_id: string
          id: string
          rating: number
          share_to_social: boolean
          sitter_id: string
          walk_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          guardian_id: string
          id?: string
          rating: number
          share_to_social?: boolean
          sitter_id: string
          walk_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          guardian_id?: string
          id?: string
          rating?: number
          share_to_social?: boolean
          sitter_id?: string
          walk_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_sitter_id_fkey"
            columns: ["sitter_id"]
            isOneToOne: false
            referencedRelation: "sitter_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "reviews_walk_id_fkey"
            columns: ["walk_id"]
            isOneToOne: true
            referencedRelation: "walks"
            referencedColumns: ["id"]
          },
        ]
      }
      sitter_day_overrides: {
        Row: {
          available: boolean
          day: string
          sitter_id: string
        }
        ComputedFields: never
        Insert: {
          available: boolean
          day: string
          sitter_id: string
        }
        Update: {
          available?: boolean
          day?: string
          sitter_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sitter_day_overrides_sitter_id_fkey"
            columns: ["sitter_id"]
            isOneToOne: false
            referencedRelation: "sitter_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      sitter_homes: {
        Row: {
          building_name: string | null
          complex_id: string | null
          dong_code: string
          dong_name: string
          road_address: string
          show_same_complex: boolean
          updated_at: string
          user_id: string
          verified_at: string | null
        }
        Insert: {
          building_name?: string | null
          complex_id?: string | null
          dong_code: string
          dong_name: string
          road_address: string
          show_same_complex?: boolean
          updated_at?: string
          user_id: string
          verified_at?: string | null
        }
        Update: {
          building_name?: string | null
          complex_id?: string | null
          dong_code?: string
          dong_name?: string
          road_address?: string
          show_same_complex?: boolean
          updated_at?: string
          user_id?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sitter_homes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "sitter_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      sitter_profiles: {
        Row: {
          accepts_repeat: boolean
          accepts_sizes: Database["public"]["Enums"]["dog_size"][]
          accepts_two: boolean
          approved_at: string | null
          bio: string | null
          booking_deadline_days: number
          created_at: string
          free_cancel_days: number
          intro_line: string | null
          is_visible: boolean
          max_walks_per_day: number
          price_30: number | null
          price_60: number | null
          price_90: number | null
          rank_penalty_until: string | null
          status: Database["public"]["Enums"]["sitter_status"]
          suspended_until: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepts_repeat?: boolean
          accepts_sizes?: Database["public"]["Enums"]["dog_size"][]
          accepts_two?: boolean
          approved_at?: string | null
          bio?: string | null
          booking_deadline_days?: number
          created_at?: string
          free_cancel_days?: number
          intro_line?: string | null
          is_visible?: boolean
          max_walks_per_day?: number
          price_30?: number | null
          price_60?: number | null
          price_90?: number | null
          rank_penalty_until?: string | null
          status?: Database["public"]["Enums"]["sitter_status"]
          suspended_until?: string | null
          user_id: string
        }
        Update: {
          accepts_repeat?: boolean
          accepts_sizes?: Database["public"]["Enums"]["dog_size"][]
          accepts_two?: boolean
          approved_at?: string | null
          bio?: string | null
          booking_deadline_days?: number
          created_at?: string
          free_cancel_days?: number
          intro_line?: string | null
          is_visible?: boolean
          max_walks_per_day?: number
          price_30?: number | null
          price_60?: number | null
          price_90?: number | null
          rank_penalty_until?: string | null
          status?: Database["public"]["Enums"]["sitter_status"]
          suspended_until?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sitter_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      sitter_weekly_hours: {
        Row: {
          end_time: string
          id: string
          sitter_id: string
          start_time: string
          weekday: number
        }
        ComputedFields: never
        Insert: {
          end_time: string
          id?: string
          sitter_id: string
          start_time: string
          weekday: number
        }
        Update: {
          end_time?: string
          id?: string
          sitter_id?: string
          start_time?: string
          weekday?: number
        }
        Relationships: [
          {
            foreignKeyName: "sitter_weekly_hours_sitter_id_fkey"
            columns: ["sitter_id"]
            isOneToOne: false
            referencedRelation: "sitter_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      waitlist_signups: {
        Row: {
          consented_at: string
          contact: string
          created_at: string
          dong_code: string
          dong_name: string
          id: string
          role: string
        }
        Insert: {
          consented_at?: string
          contact: string
          created_at?: string
          dong_code: string
          dong_name: string
          id?: string
          role: string
        }
        Update: {
          consented_at?: string
          contact?: string
          created_at?: string
          dong_code?: string
          dong_name?: string
          id?: string
          role?: string
        }
        Relationships: []
      }
      walk_events: {
        Row: {
          happened_at: string
          id: string
          kind: string
          photo_path: string | null
          walk_id: string
        }
        ComputedFields: never
        Insert: {
          happened_at?: string
          id?: string
          kind: string
          photo_path?: string | null
          walk_id: string
        }
        Update: {
          happened_at?: string
          id?: string
          kind?: string
          photo_path?: string | null
          walk_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "walk_events_walk_id_fkey"
            columns: ["walk_id"]
            isOneToOne: false
            referencedRelation: "walks"
            referencedColumns: ["id"]
          },
        ]
      }
      walk_points: {
        Row: {
          accuracy_m: number | null
          id: number
          lat: number
          lng: number
          recorded_at: string
          walk_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy_m?: number | null
          id?: never
          lat: number
          lng: number
          recorded_at: string
          walk_id: string
        }
        Update: {
          accuracy_m?: number | null
          id?: never
          lat?: number
          lng?: number
          recorded_at?: string
          walk_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "walk_points_walk_id_fkey"
            columns: ["walk_id"]
            isOneToOne: false
            referencedRelation: "walks"
            referencedColumns: ["id"]
          },
        ]
      }
      walks: {
        Row: {
          booking_id: string
          created_at: string
          distance_m: number | null
          ended_at: string | null
          id: string
          scheduled_at: string
          sitter_comment: string | null
          started_at: string | null
          status: Database["public"]["Enums"]["walk_status"]
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          created_at?: string
          distance_m?: number | null
          ended_at?: string | null
          id?: string
          scheduled_at: string
          sitter_comment?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["walk_status"]
        }
        Update: {
          booking_id?: string
          created_at?: string
          distance_m?: number | null
          ended_at?: string | null
          id?: string
          scheduled_at?: string
          sitter_comment?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["walk_status"]
        }
        Relationships: [
          {
            foreignKeyName: "walks_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      confirm_booking: {
        Args: { p_target: string }
        Returns: {
          confirmed_at: string | null
          created_at: string
          guardian_confirmed_at: string | null
          guardian_id: string
          id: string
          price_per_walk: number
          request_id: string
          sitter_confirmed_at: string | null
          sitter_id: string
          status: Database["public"]["Enums"]["booking_status"]
          target_id: string
        }
        SetofOptions: {
          from: "*"
          to: "bookings"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      join_waitlist: {
        Args: {
          p_consent: boolean
          p_contact: string
          p_dong_code: string
          p_dong_name: string
          p_role: string
        }
        Returns: number
      }
      respond_to_request: {
        Args: {
          p_answer: Database["public"]["Enums"]["target_status"]
          p_target: string
        }
        Returns: {
          created_at: string
          id: string
          is_new_sitter_slot: boolean
          request_id: string
          responded_at: string | null
          sitter_id: string
          status: Database["public"]["Enums"]["target_status"]
        }
        SetofOptions: {
          from: "*"
          to: "request_targets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      save_sitter_settings: { Args: { p: Json }; Returns: undefined }
      waitlist_count: { Args: { p_dong_code: string }; Returns: number }
    }
    Enums: {
      booking_status: "pending" | "confirmed" | "canceled" | "completed"
      dog_size: "small" | "medium" | "large"
      schedule_kind: "once" | "repeat"
      sitter_status: "applied" | "approved" | "suspended" | "withdrawn"
      target_status: "pending" | "opened" | "declined" | "closed"
      walk_status:
        | "scheduled"
        | "walking"
        | "done"
        | "canceled"
        | "no_show_sitter"
        | "no_show_guardian"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      booking_status: ["pending", "confirmed", "canceled", "completed"],
      dog_size: ["small", "medium", "large"],
      schedule_kind: ["once", "repeat"],
      sitter_status: ["applied", "approved", "suspended", "withdrawn"],
      target_status: ["pending", "opened", "declined", "closed"],
      walk_status: [
        "scheduled",
        "walking",
        "done",
        "canceled",
        "no_show_sitter",
        "no_show_guardian",
      ],
    },
  },
} as const
