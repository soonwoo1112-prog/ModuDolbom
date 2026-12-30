// 데이터베이스 타입. supabase/migrations의 스키마에서 만들었어요.
// Supabase 프로젝트를 만든 뒤에는 이 명령으로 다시 만들어요:
//   npx supabase gen types typescript --project-id <프로젝트 ID> > src/lib/database.types.ts

export type Database = {
  public: {
    Tables: {
      addresses: {
        Row: {
          id: string;
          owner_id: string;
          label: string;
          road_address: string;
          detail: string | null;
          complex_id: string | null;
          lat: number | null;
          lng: number | null;
          pickup_note: string | null;
          is_default: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          label?: string;
          road_address: string;
          detail?: string | null;
          complex_id?: string | null;
          lat?: number | null;
          lng?: number | null;
          pickup_note?: string | null;
          is_default?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          label?: string;
          road_address?: string;
          detail?: string | null;
          complex_id?: string | null;
          lat?: number | null;
          lng?: number | null;
          pickup_note?: string | null;
          is_default?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      booking_request_dogs: {
        Row: {
          request_id: string;
          dog_id: string;
        };
        Insert: {
          request_id: string;
          dog_id: string;
        };
        Update: {
          request_id?: string;
          dog_id?: string;
        };
        Relationships: [];
      };
      booking_request_slots: {
        Row: {
          id: string;
          request_id: string;
          day: string | null;
          weekday: number | null;
          start_time: string;
        };
        Insert: {
          id?: string;
          request_id: string;
          day?: string | null;
          weekday?: number | null;
          start_time: string;
        };
        Update: {
          id?: string;
          request_id?: string;
          day?: string | null;
          weekday?: number | null;
          start_time?: string;
        };
        Relationships: [];
      };
      booking_requests: {
        Row: {
          id: string;
          guardian_id: string;
          duration_min: number;
          schedule: Database["public"]["Enums"]["schedule_kind"];
          start_date: string;
          end_date: string | null;
          address_id: string | null;
          pickup_note: string | null;
          is_urgent: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          guardian_id: string;
          duration_min: number;
          schedule: Database["public"]["Enums"]["schedule_kind"];
          start_date: string;
          end_date?: string | null;
          address_id?: string | null;
          pickup_note?: string | null;
          is_urgent?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          guardian_id?: string;
          duration_min?: number;
          schedule?: Database["public"]["Enums"]["schedule_kind"];
          start_date?: string;
          end_date?: string | null;
          address_id?: string | null;
          pickup_note?: string | null;
          is_urgent?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      bookings: {
        Row: {
          id: string;
          target_id: string;
          request_id: string;
          guardian_id: string;
          sitter_id: string;
          price_per_walk: number;
          guardian_confirmed_at: string | null;
          sitter_confirmed_at: string | null;
          confirmed_at: string | null;
          status: Database["public"]["Enums"]["booking_status"];
          created_at: string;
        };
        Insert: {
          id?: string;
          target_id: string;
          request_id: string;
          guardian_id: string;
          sitter_id: string;
          price_per_walk: number;
          guardian_confirmed_at?: string | null;
          sitter_confirmed_at?: string | null;
          confirmed_at?: string | null;
          status?: Database["public"]["Enums"]["booking_status"];
          created_at?: string;
        };
        Update: {
          id?: string;
          target_id?: string;
          request_id?: string;
          guardian_id?: string;
          sitter_id?: string;
          price_per_walk?: number;
          guardian_confirmed_at?: string | null;
          sitter_confirmed_at?: string | null;
          confirmed_at?: string | null;
          status?: Database["public"]["Enums"]["booking_status"];
          created_at?: string;
        };
        Relationships: [];
      };
      dogs: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          size: Database["public"]["Enums"]["dog_size"];
          breed: string | null;
          birth_year: number | null;
          notes: string | null;
          photo_path: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          size: Database["public"]["Enums"]["dog_size"];
          breed?: string | null;
          birth_year?: number | null;
          notes?: string | null;
          photo_path?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          name?: string;
          size?: Database["public"]["Enums"]["dog_size"];
          breed?: string | null;
          birth_year?: number | null;
          notes?: string | null;
          photo_path?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      messages: {
        Row: {
          id: string;
          target_id: string;
          sender_id: string | null;
          body: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          target_id: string;
          sender_id?: string | null;
          body: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          target_id?: string;
          sender_id?: string | null;
          body?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          display_name: string;
          photo_path: string | null;
          is_guardian: boolean;
          is_sitter: boolean;
          identity_verified_at: string | null;
          neighborhood: string | null;
          complex_id: string | null;
          complex_name: string | null;
          residence_verified_at: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          photo_path?: string | null;
          is_guardian?: boolean;
          is_sitter?: boolean;
          identity_verified_at?: string | null;
          neighborhood?: string | null;
          complex_id?: string | null;
          complex_name?: string | null;
          residence_verified_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          photo_path?: string | null;
          is_guardian?: boolean;
          is_sitter?: boolean;
          identity_verified_at?: string | null;
          neighborhood?: string | null;
          complex_id?: string | null;
          complex_name?: string | null;
          residence_verified_at?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      request_targets: {
        Row: {
          id: string;
          request_id: string;
          sitter_id: string;
          status: Database["public"]["Enums"]["target_status"];
          is_new_sitter_slot: boolean;
          responded_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          request_id: string;
          sitter_id: string;
          status?: Database["public"]["Enums"]["target_status"];
          is_new_sitter_slot?: boolean;
          responded_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          request_id?: string;
          sitter_id?: string;
          status?: Database["public"]["Enums"]["target_status"];
          is_new_sitter_slot?: boolean;
          responded_at?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          walk_id: string;
          guardian_id: string;
          sitter_id: string;
          rating: number;
          body: string | null;
          share_to_social: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          walk_id: string;
          guardian_id: string;
          sitter_id: string;
          rating: number;
          body?: string | null;
          share_to_social?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          walk_id?: string;
          guardian_id?: string;
          sitter_id?: string;
          rating?: number;
          body?: string | null;
          share_to_social?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      sitter_day_overrides: {
        Row: {
          sitter_id: string;
          day: string;
          available: boolean;
        };
        Insert: {
          sitter_id: string;
          day: string;
          available: boolean;
        };
        Update: {
          sitter_id?: string;
          day?: string;
          available?: boolean;
        };
        Relationships: [];
      };
      sitter_profiles: {
        Row: {
          user_id: string;
          intro_line: string | null;
          bio: string | null;
          price_30: number | null;
          price_60: number | null;
          price_90: number | null;
          booking_deadline_days: number;
          free_cancel_days: number;
          status: Database["public"]["Enums"]["sitter_status"];
          approved_at: string | null;
          suspended_until: string | null;
          rank_penalty_until: string | null;
          created_at: string;
        };
        Insert: {
          user_id: string;
          intro_line?: string | null;
          bio?: string | null;
          price_30?: number | null;
          price_60?: number | null;
          price_90?: number | null;
          booking_deadline_days?: number;
          free_cancel_days?: number;
          status?: Database["public"]["Enums"]["sitter_status"];
          approved_at?: string | null;
          suspended_until?: string | null;
          rank_penalty_until?: string | null;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          intro_line?: string | null;
          bio?: string | null;
          price_30?: number | null;
          price_60?: number | null;
          price_90?: number | null;
          booking_deadline_days?: number;
          free_cancel_days?: number;
          status?: Database["public"]["Enums"]["sitter_status"];
          approved_at?: string | null;
          suspended_until?: string | null;
          rank_penalty_until?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      sitter_weekly_hours: {
        Row: {
          id: string;
          sitter_id: string;
          weekday: number;
          start_time: string;
          end_time: string;
        };
        Insert: {
          id?: string;
          sitter_id: string;
          weekday: number;
          start_time: string;
          end_time: string;
        };
        Update: {
          id?: string;
          sitter_id?: string;
          weekday?: number;
          start_time?: string;
          end_time?: string;
        };
        Relationships: [];
      };
      walk_events: {
        Row: {
          id: string;
          walk_id: string;
          kind: string;
          photo_path: string | null;
          happened_at: string;
        };
        Insert: {
          id?: string;
          walk_id: string;
          kind: string;
          photo_path?: string | null;
          happened_at?: string;
        };
        Update: {
          id?: string;
          walk_id?: string;
          kind?: string;
          photo_path?: string | null;
          happened_at?: string;
        };
        Relationships: [];
      };
      walk_points: {
        Row: {
          id: number;
          walk_id: string;
          recorded_at: string;
          lat: number;
          lng: number;
          accuracy_m: number | null;
        };
        Insert: {
          id?: number;
          walk_id: string;
          recorded_at: string;
          lat: number;
          lng: number;
          accuracy_m?: number | null;
        };
        Update: {
          id?: number;
          walk_id?: string;
          recorded_at?: string;
          lat?: number;
          lng?: number;
          accuracy_m?: number | null;
        };
        Relationships: [];
      };
      walks: {
        Row: {
          id: string;
          booking_id: string;
          scheduled_at: string;
          started_at: string | null;
          ended_at: string | null;
          status: Database["public"]["Enums"]["walk_status"];
          distance_m: number | null;
          sitter_comment: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          scheduled_at: string;
          started_at?: string | null;
          ended_at?: string | null;
          status?: Database["public"]["Enums"]["walk_status"];
          distance_m?: number | null;
          sitter_comment?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          booking_id?: string;
          scheduled_at?: string;
          started_at?: string | null;
          ended_at?: string | null;
          status?: Database["public"]["Enums"]["walk_status"];
          distance_m?: number | null;
          sitter_comment?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      confirm_booking: { Args: { p_target: string }; Returns: Database["public"]["Tables"]["bookings"]["Row"] };
      respond_to_request: {
        Args: { p_target: string; p_answer: Database["public"]["Enums"]["target_status"] };
        Returns: Database["public"]["Tables"]["request_targets"]["Row"];
      };
      is_request_guardian: { Args: { p_request: string }; Returns: boolean };
      is_request_sitter: { Args: { p_request: string }; Returns: boolean };
      is_target_participant: { Args: { p_target: string }; Returns: boolean };
      is_walk_participant: { Args: { p_walk: string }; Returns: boolean };
      is_walk_sitter: { Args: { p_walk: string }; Returns: boolean };
    };
    Enums: {
      booking_status: "pending" | "confirmed" | "canceled" | "completed";
      dog_size: "small" | "medium" | "large";
      schedule_kind: "once" | "repeat";
      sitter_status: "applied" | "approved" | "suspended" | "withdrawn";
      target_status: "pending" | "opened" | "declined" | "closed";
      walk_status: "scheduled" | "walking" | "done" | "canceled" | "no_show_sitter" | "no_show_guardian";
    };
    CompositeTypes: { [_ in never]: never };
  };
};

type PublicTables = Database["public"]["Tables"];
export type Tables<T extends keyof PublicTables> = PublicTables[T]["Row"];
export type TablesInsert<T extends keyof PublicTables> = PublicTables[T]["Insert"];
export type TablesUpdate<T extends keyof PublicTables> = PublicTables[T]["Update"];
export type Enums<T extends keyof Database["public"]["Enums"]> = Database["public"]["Enums"][T];

