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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      ai_usage: {
        Row: {
          month_key: string
          runs: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          month_key: string
          runs?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          month_key?: string
          runs?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_leads: {
        Row: {
          converted_at: string | null
          created_at: string
          email: string
          id: string
          source: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          converted_at?: string | null
          created_at?: string
          email: string
          id?: string
          source?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          converted_at?: string | null
          created_at?: string
          email?: string
          id?: string
          source?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: []
      }
      member_side_hustles: {
        Row: {
          created_at: string
          id: string
          is_favorite: boolean
          side_hustle_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_favorite?: boolean
          side_hustle_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_favorite?: boolean
          side_hustle_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_side_hustles_side_hustle_id_fkey"
            columns: ["side_hustle_id"]
            isOneToOne: false
            referencedRelation: "side_hustles"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_progress: {
        Row: {
          completed_steps: string[]
          created_at: string
          reminder_count: number
          reminder_sent_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_steps?: string[]
          created_at?: string
          reminder_count?: number
          reminder_sent_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_steps?: string[]
          created_at?: string
          reminder_count?: number
          reminder_sent_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          amount_cents: number | null
          created_at: string
          currency: string
          custom_data: Json | null
          email: string | null
          environment: string
          id: string
          paddle_customer_id: string | null
          paddle_transaction_id: string
          price_id: string | null
          product_id: string | null
          quantity: number
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          created_at?: string
          currency?: string
          custom_data?: Json | null
          email?: string | null
          environment?: string
          id?: string
          paddle_customer_id?: string | null
          paddle_transaction_id: string
          price_id?: string | null
          product_id?: string | null
          quantity?: number
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount_cents?: number | null
          created_at?: string
          currency?: string
          custom_data?: Json | null
          email?: string | null
          environment?: string
          id?: string
          paddle_customer_id?: string | null
          paddle_transaction_id?: string
          price_id?: string | null
          product_id?: string | null
          quantity?: number
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          updated_at: string
          victoria_picks_last_week_key: string | null
          victoria_picks_week_offset: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string | null
          id: string
          updated_at?: string
          victoria_picks_last_week_key?: string | null
          victoria_picks_week_offset?: number
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          victoria_picks_last_week_key?: string | null
          victoria_picks_week_offset?: number
        }
        Relationships: []
      }
      prompt_favorites: {
        Row: {
          created_at: string
          id: string
          prompt_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          prompt_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          prompt_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prompt_favorites_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "prompts"
            referencedColumns: ["id"]
          },
        ]
      }
      prompt_usage: {
        Row: {
          action: string
          created_at: string
          id: string
          prompt_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          created_at?: string
          id?: string
          prompt_id: string
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          prompt_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prompt_usage_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "prompts"
            referencedColumns: ["id"]
          },
        ]
      }
      prompts: {
        Row: {
          body: string
          category: string
          copy_count: number
          created_at: string
          description: string
          id: string
          is_featured: boolean
          is_free: boolean
          is_published: boolean
          min_tier: string
          save_count: number
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          category: string
          copy_count?: number
          created_at?: string
          description: string
          id?: string
          is_featured?: boolean
          is_free?: boolean
          is_published?: boolean
          min_tier?: string
          save_count?: number
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          category?: string
          copy_count?: number
          created_at?: string
          description?: string
          id?: string
          is_featured?: boolean
          is_free?: boolean
          is_published?: boolean
          min_tier?: string
          save_count?: number
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      service_requests: {
        Row: {
          budget: string | null
          business_name: string | null
          created_at: string
          details: string
          email: string
          id: string
          name: string
          order_id: string | null
          paddle_transaction_id: string | null
          phone: string | null
          service_type: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          budget?: string | null
          business_name?: string | null
          created_at?: string
          details: string
          email: string
          id?: string
          name: string
          order_id?: string | null
          paddle_transaction_id?: string | null
          phone?: string | null
          service_type: string
          status?: string
          user_id?: string | null
        }
        Update: {
          budget?: string | null
          business_name?: string | null
          created_at?: string
          details?: string
          email?: string
          id?: string
          name?: string
          order_id?: string | null
          paddle_transaction_id?: string | null
          phone?: string | null
          service_type?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_requests_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      side_hustles: {
        Row: {
          category: string
          created_at: string
          earning_potential: string
          first_steps: string[]
          id: string
          is_free_preview: boolean
          level: string
          slug: string
          startup_cost: string
          summary: string
          title: string
          tools: string[]
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          earning_potential: string
          first_steps?: string[]
          id?: string
          is_free_preview?: boolean
          level: string
          slug: string
          startup_cost: string
          summary: string
          title: string
          tools?: string[]
        }
        Update: {
          category?: string
          created_at?: string
          earning_potential?: string
          first_steps?: string[]
          id?: string
          is_free_preview?: boolean
          level?: string
          slug?: string
          startup_cost?: string
          summary?: string
          title?: string
          tools?: string[]
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          paddle_customer_id: string
          paddle_subscription_id: string
          price_id: string
          product_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          paddle_customer_id: string
          paddle_subscription_id: string
          price_id: string
          product_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          paddle_customer_id?: string
          paddle_subscription_id?: string
          price_id?: string
          product_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      victoria_pick_notes: {
        Row: {
          completed_steps: number[]
          created_at: string
          id: string
          note: string
          side_hustle_id: string
          updated_at: string
          user_id: string
          week_key: string
        }
        ComputedFields: never
        Insert: {
          completed_steps?: number[]
          created_at?: string
          id?: string
          note: string
          side_hustle_id: string
          updated_at?: string
          user_id: string
          week_key: string
        }
        Update: {
          completed_steps?: number[]
          created_at?: string
          id?: string
          note?: string
          side_hustle_id?: string
          updated_at?: string
          user_id?: string
          week_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "victoria_pick_notes_side_hustle_id_fkey"
            columns: ["side_hustle_id"]
            isOneToOne: false
            referencedRelation: "side_hustles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      consume_ai_run:
        | { Args: { free_limit?: number }; Returns: Json }
        | { Args: { check_env?: string; free_limit?: number }; Returns: Json }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_any_active_subscription: {
        Args: { user_uuid: string }
        Returns: boolean
      }
      has_env_membership: {
        Args: { check_env: string; user_uuid: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      membership_rank: {
        Args: { check_env: string; user_uuid: string }
        Returns: number
      }
      my_entitlement:
        | { Args: { free_limit?: number }; Returns: Json }
        | { Args: { check_env?: string; free_limit?: number }; Returns: Json }
      plan_tier_rank: { Args: { _price_id: string }; Returns: number }
      tier_name: { Args: { _rank: number }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "member"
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
      app_role: ["admin", "member"],
    },
  },
} as const
