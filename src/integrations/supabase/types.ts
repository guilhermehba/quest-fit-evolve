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
      achievements: {
        Row: {
          code: string
          created_at: string
          criteria: Json | null
          description: string
          icon: string
          id: string
          rarity: Database["public"]["Enums"]["achievement_rarity"]
          title: string
          xp_reward: number
        }
        Insert: {
          code: string
          created_at?: string
          criteria?: Json | null
          description: string
          icon?: string
          id?: string
          rarity?: Database["public"]["Enums"]["achievement_rarity"]
          title: string
          xp_reward?: number
        }
        Update: {
          code?: string
          created_at?: string
          criteria?: Json | null
          description?: string
          icon?: string
          id?: string
          rarity?: Database["public"]["Enums"]["achievement_rarity"]
          title?: string
          xp_reward?: number
        }
        Relationships: []
      }
      body_metrics: {
        Row: {
          body_fat_pct: number | null
          id: string
          measured_at: string
          muscle_mass_kg: number | null
          user_id: string
          weight_kg: number | null
        }
        Insert: {
          body_fat_pct?: number | null
          id?: string
          measured_at?: string
          muscle_mass_kg?: number | null
          user_id: string
          weight_kg?: number | null
        }
        Update: {
          body_fat_pct?: number | null
          id?: string
          measured_at?: string
          muscle_mass_kg?: number | null
          user_id?: string
          weight_kg?: number | null
        }
        Relationships: []
      }
      exercises: {
        Row: {
          created_at: string
          equipment: string | null
          id: string
          instructions: string | null
          muscle_group: string | null
          name: string
          video_url: string | null
        }
        Insert: {
          created_at?: string
          equipment?: string | null
          id?: string
          instructions?: string | null
          muscle_group?: string | null
          name: string
          video_url?: string | null
        }
        Update: {
          created_at?: string
          equipment?: string | null
          id?: string
          instructions?: string | null
          muscle_group?: string | null
          name?: string
          video_url?: string | null
        }
        Relationships: []
      }
      heart_rate_logs: {
        Row: {
          bpm: number
          context: string | null
          id: string
          logged_at: string
          user_id: string
        }
        Insert: {
          bpm: number
          context?: string | null
          id?: string
          logged_at?: string
          user_id: string
        }
        Update: {
          bpm?: number
          context?: string | null
          id?: string
          logged_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mission_templates: {
        Row: {
          active: boolean
          category: Database["public"]["Enums"]["mission_category"]
          code: string
          created_at: string
          description: string
          goal: number
          id: string
          title: string
          type: Database["public"]["Enums"]["mission_type"]
          unit: string | null
          xp_reward: number
        }
        Insert: {
          active?: boolean
          category: Database["public"]["Enums"]["mission_category"]
          code: string
          created_at?: string
          description: string
          goal?: number
          id?: string
          title: string
          type: Database["public"]["Enums"]["mission_type"]
          unit?: string | null
          xp_reward?: number
        }
        Update: {
          active?: boolean
          category?: Database["public"]["Enums"]["mission_category"]
          code?: string
          created_at?: string
          description?: string
          goal?: number
          id?: string
          title?: string
          type?: Database["public"]["Enums"]["mission_type"]
          unit?: string | null
          xp_reward?: number
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          kind: string
          read_at: string | null
          title: string
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          kind: string
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          kind?: string
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      nutrition_logs: {
        Row: {
          calories: number | null
          carbs_g: number | null
          fat_g: number | null
          id: string
          logged_at: string
          meal: string
          protein_g: number | null
          user_id: string
        }
        Insert: {
          calories?: number | null
          carbs_g?: number | null
          fat_g?: number | null
          id?: string
          logged_at?: string
          meal: string
          protein_g?: number | null
          user_id: string
        }
        Update: {
          calories?: number | null
          carbs_g?: number | null
          fat_g?: number | null
          id?: string
          logged_at?: string
          meal?: string
          protein_g?: number | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_emoji: string
          created_at: string
          current_streak: number
          display_name: string
          handle: string | null
          hero_class: string
          id: string
          last_active_date: string | null
          level: number
          longest_streak: number
          total_xp: number
          updated_at: string
          weekly_goal_xp: number
        }
        Insert: {
          avatar_emoji?: string
          created_at?: string
          current_streak?: number
          display_name: string
          handle?: string | null
          hero_class?: string
          id: string
          last_active_date?: string | null
          level?: number
          longest_streak?: number
          total_xp?: number
          updated_at?: string
          weekly_goal_xp?: number
        }
        Update: {
          avatar_emoji?: string
          created_at?: string
          current_streak?: number
          display_name?: string
          handle?: string | null
          hero_class?: string
          id?: string
          last_active_date?: string | null
          level?: number
          longest_streak?: number
          total_xp?: number
          updated_at?: string
          weekly_goal_xp?: number
        }
        Relationships: []
      }
      sleep_logs: {
        Row: {
          hours: number
          id: string
          logged_for: string
          quality: number | null
          user_id: string
        }
        Insert: {
          hours: number
          id?: string
          logged_for?: string
          quality?: number | null
          user_id: string
        }
        Update: {
          hours?: number
          id?: string
          logged_for?: string
          quality?: number | null
          user_id?: string
        }
        Relationships: []
      }
      step_logs: {
        Row: {
          id: string
          logged_for: string
          source: string | null
          steps: number
          user_id: string
        }
        Insert: {
          id?: string
          logged_for?: string
          source?: string | null
          steps: number
          user_id: string
        }
        Update: {
          id?: string
          logged_for?: string
          source?: string | null
          steps?: number
          user_id?: string
        }
        Relationships: []
      }
      trainer_student_links: {
        Row: {
          created_at: string
          goal: string | null
          id: string
          status: Database["public"]["Enums"]["link_status"]
          student_id: string
          trainer_id: string
        }
        Insert: {
          created_at?: string
          goal?: string | null
          id?: string
          status?: Database["public"]["Enums"]["link_status"]
          student_id: string
          trainer_id: string
        }
        Update: {
          created_at?: string
          goal?: string | null
          id?: string
          status?: Database["public"]["Enums"]["link_status"]
          student_id?: string
          trainer_id?: string
        }
        Relationships: []
      }
      user_achievements: {
        Row: {
          achievement_id: string
          id: string
          unlocked_at: string
          user_id: string
        }
        Insert: {
          achievement_id: string
          id?: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          achievement_id?: string
          id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      user_missions: {
        Row: {
          category: Database["public"]["Enums"]["mission_category"]
          completed_at: string | null
          created_at: string
          description: string | null
          due_at: string | null
          goal: number
          id: string
          progress: number
          template_id: string | null
          title: string
          type: Database["public"]["Enums"]["mission_type"]
          user_id: string
          xp_reward: number
        }
        Insert: {
          category: Database["public"]["Enums"]["mission_category"]
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          goal?: number
          id?: string
          progress?: number
          template_id?: string | null
          title: string
          type: Database["public"]["Enums"]["mission_type"]
          user_id: string
          xp_reward?: number
        }
        Update: {
          category?: Database["public"]["Enums"]["mission_category"]
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          goal?: number
          id?: string
          progress?: number
          template_id?: string | null
          title?: string
          type?: Database["public"]["Enums"]["mission_type"]
          user_id?: string
          xp_reward?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_missions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "mission_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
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
      water_logs: {
        Row: {
          amount_ml: number
          id: string
          logged_at: string
          user_id: string
        }
        Insert: {
          amount_ml: number
          id?: string
          logged_at?: string
          user_id: string
        }
        Update: {
          amount_ml?: number
          id?: string
          logged_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wearable_integrations: {
        Row: {
          id: string
          last_synced_at: string | null
          metadata: Json | null
          provider: string
          status: string
          user_id: string
        }
        Insert: {
          id?: string
          last_synced_at?: string | null
          metadata?: Json | null
          provider: string
          status?: string
          user_id: string
        }
        Update: {
          id?: string
          last_synced_at?: string | null
          metadata?: Json | null
          provider?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      workout_exercises: {
        Row: {
          created_at: string
          exercise_id: string | null
          id: string
          load: string | null
          name: string
          position: number
          reps: string
          rest_seconds: number
          sets: number
          workout_id: string
        }
        Insert: {
          created_at?: string
          exercise_id?: string | null
          id?: string
          load?: string | null
          name: string
          position?: number
          reps?: string
          rest_seconds?: number
          sets?: number
          workout_id: string
        }
        Update: {
          created_at?: string
          exercise_id?: string | null
          id?: string
          load?: string | null
          name?: string
          position?: number
          reps?: string
          rest_seconds?: number
          sets?: number
          workout_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workout_exercises_exercise_id_fkey"
            columns: ["exercise_id"]
            isOneToOne: false
            referencedRelation: "exercises"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workout_exercises_workout_id_fkey"
            columns: ["workout_id"]
            isOneToOne: false
            referencedRelation: "workouts"
            referencedColumns: ["id"]
          },
        ]
      }
      workouts: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          duration_min: number | null
          id: string
          name: string
          owner_id: string
          scheduled_for: string | null
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          duration_min?: number | null
          id?: string
          name: string
          owner_id: string
          scheduled_for?: string | null
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          duration_min?: number | null
          id?: string
          name?: string
          owner_id?: string
          scheduled_for?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      xp_logs: {
        Row: {
          amount: number
          created_at: string
          id: string
          source: string
          source_id: string | null
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          source: string
          source_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          source?: string
          source_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      award_xp: {
        Args: {
          _amount: number
          _source: string
          _source_id: string
          _user_id: string
        }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_trainer_of: {
        Args: { _student: string; _trainer: string }
        Returns: boolean
      }
      provision_default_missions: {
        Args: { _user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      achievement_rarity: "common" | "rare" | "epic" | "legendary"
      app_role: "student" | "trainer" | "admin"
      link_status: "pending" | "active" | "paused" | "ended"
      mission_category:
        | "treino"
        | "agua"
        | "passos"
        | "sono"
        | "nutricao"
        | "mindfulness"
      mission_type: "daily" | "weekly" | "custom"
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
      achievement_rarity: ["common", "rare", "epic", "legendary"],
      app_role: ["student", "trainer", "admin"],
      link_status: ["pending", "active", "paused", "ended"],
      mission_category: [
        "treino",
        "agua",
        "passos",
        "sono",
        "nutricao",
        "mindfulness",
      ],
      mission_type: ["daily", "weekly", "custom"],
    },
  },
} as const
