export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      attendance: {
        Row: {
          created_at: string;
          date: string;
          employee_id: string;
          id: string;
          minutes_late: number;
          note: string | null;
          status: Database["public"]["Enums"]["attendance_status"];
        };
        Insert: {
          created_at?: string;
          date: string;
          employee_id: string;
          id?: string;
          minutes_late?: number;
          note?: string | null;
          status: Database["public"]["Enums"]["attendance_status"];
        };
        Update: {
          created_at?: string;
          date?: string;
          employee_id?: string;
          id?: string;
          minutes_late?: number;
          note?: string | null;
          status?: Database["public"]["Enums"]["attendance_status"];
        };
        Relationships: [
          {
            foreignKeyName: "attendance_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
        ];
      };
      bonuses: {
        Row: {
          amount_mmk: number;
          created_at: string;
          employee_id: string;
          id: string;
          period_month: string;
          reason: string | null;
          source: string;
        };
        Insert: {
          amount_mmk?: number;
          created_at?: string;
          employee_id: string;
          id?: string;
          period_month: string;
          reason?: string | null;
          source?: string;
        };
        Update: {
          amount_mmk?: number;
          created_at?: string;
          employee_id?: string;
          id?: string;
          period_month?: string;
          reason?: string | null;
          source?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bonuses_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
        ];
      };
      candidates: {
        Row: {
          ai_match_score: number;
          created_at: string;
          cv_storage_path: string | null;
          email: string | null;
          full_name: string;
          held_at: string | null;
          hold_reason: string | null;
          id: string;
          next_action: string | null;
          notes: string | null;
          org_id: string;
          role_applied: string;
          skills: string[];
          source: string;
          status: Database["public"]["Enums"]["candidate_status"];
          telegram_chat_id: number | null;
          trainee_salary_mmk: number | null;
          updated_at: string;
        };
        Insert: {
          ai_match_score?: number;
          created_at?: string;
          cv_storage_path?: string | null;
          email?: string | null;
          full_name: string;
          held_at?: string | null;
          hold_reason?: string | null;
          id?: string;
          next_action?: string | null;
          notes?: string | null;
          org_id: string;
          role_applied: string;
          skills?: string[];
          source?: string;
          status?: Database["public"]["Enums"]["candidate_status"];
          telegram_chat_id?: number | null;
          trainee_salary_mmk?: number | null;
          updated_at?: string;
        };
        Update: {
          ai_match_score?: number;
          created_at?: string;
          cv_storage_path?: string | null;
          email?: string | null;
          full_name?: string;
          held_at?: string | null;
          hold_reason?: string | null;
          id?: string;
          next_action?: string | null;
          notes?: string | null;
          org_id?: string;
          role_applied?: string;
          skills?: string[];
          source?: string;
          status?: Database["public"]["Enums"]["candidate_status"];
          telegram_chat_id?: number | null;
          trainee_salary_mmk?: number | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "candidates_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      deductions: {
        Row: {
          amount_mmk: number;
          created_at: string;
          employee_id: string;
          id: string;
          period_month: string;
          reason: string | null;
          source: string;
        };
        Insert: {
          amount_mmk?: number;
          created_at?: string;
          employee_id: string;
          id?: string;
          period_month: string;
          reason?: string | null;
          source?: string;
        };
        Update: {
          amount_mmk?: number;
          created_at?: string;
          employee_id?: string;
          id?: string;
          period_month?: string;
          reason?: string | null;
          source?: string;
        };
        Relationships: [
          {
            foreignKeyName: "deductions_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
        ];
      };
      employee_incident_reports: {
        Row: {
          category: string | null;
          created_at: string;
          description: string;
          id: string;
          org_id: string;
          reporter_department: string | null;
          status: string;
          subject_employee_code: string | null;
          subject_name: string | null;
          updated_at: string;
        };
        Insert: {
          category?: string | null;
          created_at?: string;
          description: string;
          id?: string;
          org_id: string;
          reporter_department?: string | null;
          status?: string;
          subject_employee_code?: string | null;
          subject_name?: string | null;
          updated_at?: string;
        };
        Update: {
          category?: string | null;
          created_at?: string;
          description?: string;
          id?: string;
          org_id?: string;
          reporter_department?: string | null;
          status?: string;
          subject_employee_code?: string | null;
          subject_name?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "employee_incident_reports_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      employee_kpis: {
        Row: {
          attendance: number;
          employee_id: string;
          id: string;
          kpi: number;
          period_month: string;
          productivity: number;
          quality: number;
          task_completion: number;
          updated_at: string;
        };
        Insert: {
          attendance?: number;
          employee_id: string;
          id?: string;
          kpi?: number;
          period_month: string;
          productivity?: number;
          quality?: number;
          task_completion?: number;
          updated_at?: string;
        };
        Update: {
          attendance?: number;
          employee_id?: string;
          id?: string;
          kpi?: number;
          period_month?: string;
          productivity?: number;
          quality?: number;
          task_completion?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "employee_kpis_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
        ];
      };
      employee_promotions: {
        Row: {
          created_at: string;
          created_by: string | null;
          effective_date: string;
          employee_id: string;
          from_base_mmk: number | null;
          from_level: Database["public"]["Enums"]["employee_level"] | null;
          from_position: string | null;
          id: string;
          kpi_adjustment: number;
          note: string | null;
          org_id: string;
          period_month: string | null;
          to_base_mmk: number;
          to_level: Database["public"]["Enums"]["employee_level"];
          to_position: string;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          effective_date?: string;
          employee_id: string;
          from_base_mmk?: number | null;
          from_level?: Database["public"]["Enums"]["employee_level"] | null;
          from_position?: string | null;
          id?: string;
          kpi_adjustment?: number;
          note?: string | null;
          org_id: string;
          period_month?: string | null;
          to_base_mmk: number;
          to_level: Database["public"]["Enums"]["employee_level"];
          to_position: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          effective_date?: string;
          employee_id?: string;
          from_base_mmk?: number | null;
          from_level?: Database["public"]["Enums"]["employee_level"] | null;
          from_position?: string | null;
          id?: string;
          kpi_adjustment?: number;
          note?: string | null;
          org_id?: string;
          period_month?: string | null;
          to_base_mmk?: number;
          to_level?: Database["public"]["Enums"]["employee_level"];
          to_position?: string;
        };
        Relationships: [
          {
            foreignKeyName: "employee_promotions_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "employee_promotions_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      employees: {
        Row: {
          attendance_pct: number;
          avatar_url: string | null;
          candidate_id: string | null;
          created_at: string;
          department: Database["public"]["Enums"]["department"];
          email: string | null;
          employee_code: string | null;
          employment_type: Database["public"]["Enums"]["employment_type"];
          full_name: string;
          id: string;
          join_date: string;
          level: Database["public"]["Enums"]["employee_level"];
          monthly_base_mmk: number;
          org_id: string;
          performance_score: number;
          phone: string | null;
          phone_number: string | null;
          position: string;
          salary_grade: string | null;
          team_id: string | null;
          telegram_chat_id: number | null;
          updated_at: string;
          workload: number;
        };
        Insert: {
          attendance_pct?: number;
          avatar_url?: string | null;
          candidate_id?: string | null;
          created_at?: string;
          department: Database["public"]["Enums"]["department"];
          email?: string | null;
          employee_code?: string | null;
          employment_type?: Database["public"]["Enums"]["employment_type"];
          full_name: string;
          id?: string;
          join_date?: string;
          level?: Database["public"]["Enums"]["employee_level"];
          monthly_base_mmk?: number;
          org_id: string;
          performance_score?: number;
          phone?: string | null;
          phone_number?: string | null;
          position: string;
          salary_grade?: string | null;
          team_id?: string | null;
          telegram_chat_id?: number | null;
          updated_at?: string;
          workload?: number;
        };
        Update: {
          attendance_pct?: number;
          avatar_url?: string | null;
          candidate_id?: string | null;
          created_at?: string;
          department?: Database["public"]["Enums"]["department"];
          email?: string | null;
          employee_code?: string | null;
          employment_type?: Database["public"]["Enums"]["employment_type"];
          full_name?: string;
          id?: string;
          join_date?: string;
          level?: Database["public"]["Enums"]["employee_level"];
          monthly_base_mmk?: number;
          org_id?: string;
          performance_score?: number;
          phone?: string | null;
          phone_number?: string | null;
          position?: string;
          salary_grade?: string | null;
          team_id?: string | null;
          telegram_chat_id?: number | null;
          updated_at?: string;
          workload?: number;
        };
        Relationships: [
          {
            foreignKeyName: "employees_candidate_id_fkey";
            columns: ["candidate_id"];
            isOneToOne: false;
            referencedRelation: "candidates";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "employees_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "employees_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      feedback_responses: {
        Row: {
          department: string | null;
          id: string;
          question_id: string;
          rating_value: number | null;
          submitted_at: string;
          survey_id: string;
          text_comment: string | null;
        };
        Insert: {
          department?: string | null;
          id?: string;
          question_id: string;
          rating_value?: number | null;
          submitted_at?: string;
          survey_id: string;
          text_comment?: string | null;
        };
        Update: {
          department?: string | null;
          id?: string;
          question_id?: string;
          rating_value?: number | null;
          submitted_at?: string;
          survey_id?: string;
          text_comment?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "feedback_responses_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "survey_questions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "feedback_responses_survey_id_fkey";
            columns: ["survey_id"];
            isOneToOne: false;
            referencedRelation: "surveys";
            referencedColumns: ["id"];
          },
        ];
      };
      kpi_override_audit: {
        Row: {
          changed_at: string;
          changed_by: string | null;
          employee_id: string;
          field: string;
          id: string;
          new_value: string | null;
          note: string | null;
          old_value: string | null;
          period_month: string;
        };
        Insert: {
          changed_at?: string;
          changed_by?: string | null;
          employee_id: string;
          field: string;
          id?: string;
          new_value?: string | null;
          note?: string | null;
          old_value?: string | null;
          period_month: string;
        };
        Update: {
          changed_at?: string;
          changed_by?: string | null;
          employee_id?: string;
          field?: string;
          id?: string;
          new_value?: string | null;
          note?: string | null;
          old_value?: string | null;
          period_month?: string;
        };
        Relationships: [];
      };
      kpi_overrides: {
        Row: {
          bonus_override_mmk: number | null;
          created_at: string;
          eligible_override: boolean | null;
          employee_id: string;
          id: string;
          note: string | null;
          period_month: string;
          updated_at: string;
          updated_by: string | null;
        };
        Insert: {
          bonus_override_mmk?: number | null;
          created_at?: string;
          eligible_override?: boolean | null;
          employee_id: string;
          id?: string;
          note?: string | null;
          period_month: string;
          updated_at?: string;
          updated_by?: string | null;
        };
        Update: {
          bonus_override_mmk?: number | null;
          created_at?: string;
          eligible_override?: boolean | null;
          employee_id?: string;
          id?: string;
          note?: string | null;
          period_month?: string;
          updated_at?: string;
          updated_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "kpi_overrides_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
        ];
      };
      meeting_summaries: {
        Row: {
          action_items: Json;
          created_at: string;
          deadlines: Json;
          decisions: Json;
          id: string;
          key_points: Json;
          meeting_id: string;
          participants: Json;
          risks: Json;
          summary: string | null;
        };
        Insert: {
          action_items?: Json;
          created_at?: string;
          deadlines?: Json;
          decisions?: Json;
          id?: string;
          key_points?: Json;
          meeting_id: string;
          participants?: Json;
          risks?: Json;
          summary?: string | null;
        };
        Update: {
          action_items?: Json;
          created_at?: string;
          deadlines?: Json;
          decisions?: Json;
          id?: string;
          key_points?: Json;
          meeting_id?: string;
          participants?: Json;
          risks?: Json;
          summary?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "meeting_summaries_meeting_id_fkey";
            columns: ["meeting_id"];
            isOneToOne: true;
            referencedRelation: "meetings";
            referencedColumns: ["id"];
          },
        ];
      };
      meetings: {
        Row: {
          audio_path: string | null;
          created_at: string;
          id: string;
          org_id: string;
          status: Database["public"]["Enums"]["meeting_status"];
          title: string;
          transcript: string | null;
          updated_at: string;
          uploaded_by: string | null;
        };
        Insert: {
          audio_path?: string | null;
          created_at?: string;
          id?: string;
          org_id: string;
          status?: Database["public"]["Enums"]["meeting_status"];
          title: string;
          transcript?: string | null;
          updated_at?: string;
          uploaded_by?: string | null;
        };
        Update: {
          audio_path?: string | null;
          created_at?: string;
          id?: string;
          org_id?: string;
          status?: Database["public"]["Enums"]["meeting_status"];
          title?: string;
          transcript?: string | null;
          updated_at?: string;
          uploaded_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "meetings_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      member_ratings: {
        Row: {
          created_at: string;
          employee_id: string;
          id: string;
          note: string | null;
          productivity: number;
          quality: number;
          report_id: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          employee_id: string;
          id?: string;
          note?: string | null;
          productivity: number;
          quality: number;
          report_id: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          employee_id?: string;
          id?: string;
          note?: string | null;
          productivity?: number;
          quality?: number;
          report_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "member_ratings_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "member_ratings_report_id_fkey";
            columns: ["report_id"];
            isOneToOne: false;
            referencedRelation: "team_reports";
            referencedColumns: ["id"];
          },
        ];
      };
      organizations: {
        Row: {
          created_at: string;
          default_trainee_salary_mmk: number;
          id: string;
          name: string;
          salary_bands: Json;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          default_trainee_salary_mmk?: number;
          id?: string;
          name: string;
          salary_bands?: Json;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          default_trainee_salary_mmk?: number;
          id?: string;
          name?: string;
          salary_bands?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      payroll_lines: {
        Row: {
          base_mmk: number;
          bonus_mmk: number;
          created_at: string;
          deduction_mmk: number;
          employee_id: string;
          id: string;
          kpi_snapshot: number;
          overtime_mmk: number;
          performance_bonus_mmk: number;
          run_id: string;
          tasks_completed: number;
          total_mmk: number;
        };
        Insert: {
          base_mmk?: number;
          bonus_mmk?: number;
          created_at?: string;
          deduction_mmk?: number;
          employee_id: string;
          id?: string;
          kpi_snapshot?: number;
          overtime_mmk?: number;
          performance_bonus_mmk?: number;
          run_id: string;
          tasks_completed?: number;
          total_mmk?: number;
        };
        Update: {
          base_mmk?: number;
          bonus_mmk?: number;
          created_at?: string;
          deduction_mmk?: number;
          employee_id?: string;
          id?: string;
          kpi_snapshot?: number;
          overtime_mmk?: number;
          performance_bonus_mmk?: number;
          run_id?: string;
          tasks_completed?: number;
          total_mmk?: number;
        };
        Relationships: [
          {
            foreignKeyName: "payroll_lines_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "payroll_lines_run_id_fkey";
            columns: ["run_id"];
            isOneToOne: false;
            referencedRelation: "payroll_runs";
            referencedColumns: ["id"];
          },
        ];
      };
      payroll_runs: {
        Row: {
          created_at: string;
          generated_at: string;
          id: string;
          last_recomputed_at: string | null;
          org_id: string;
          period_month: string;
          total_mmk: number;
        };
        Insert: {
          created_at?: string;
          generated_at?: string;
          id?: string;
          last_recomputed_at?: string | null;
          org_id: string;
          period_month: string;
          total_mmk?: number;
        };
        Update: {
          created_at?: string;
          generated_at?: string;
          id?: string;
          last_recomputed_at?: string | null;
          org_id?: string;
          period_month?: string;
          total_mmk?: number;
        };
        Relationships: [
          {
            foreignKeyName: "payroll_runs_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          full_name: string | null;
          id: string;
          org_id: string;
          preferences: Json;
          updated_at: string;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          full_name?: string | null;
          id: string;
          org_id: string;
          preferences?: Json;
          updated_at?: string;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          full_name?: string | null;
          id?: string;
          org_id?: string;
          preferences?: Json;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      survey_questions: {
        Row: {
          created_at: string;
          id: string;
          options: Json | null;
          question_text: string;
          question_type: string;
          sort_order: number;
          survey_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          options?: Json | null;
          question_text: string;
          question_type: string;
          sort_order?: number;
          survey_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          options?: Json | null;
          question_text?: string;
          question_type?: string;
          sort_order?: number;
          survey_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "survey_questions_survey_id_fkey";
            columns: ["survey_id"];
            isOneToOne: false;
            referencedRelation: "surveys";
            referencedColumns: ["id"];
          },
        ];
      };
      surveys: {
        Row: {
          created_at: string;
          created_by: string | null;
          description: string | null;
          id: string;
          org_id: string;
          status: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          description?: string | null;
          id?: string;
          org_id: string;
          status?: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          description?: string | null;
          id?: string;
          org_id?: string;
          status?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "surveys_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      task_comments: {
        Row: {
          author_user_id: string | null;
          body: string;
          created_at: string;
          id: string;
          task_id: string;
        };
        Insert: {
          author_user_id?: string | null;
          body: string;
          created_at?: string;
          id?: string;
          task_id: string;
        };
        Update: {
          author_user_id?: string | null;
          body?: string;
          created_at?: string;
          id?: string;
          task_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "task_comments_task_id_fkey";
            columns: ["task_id"];
            isOneToOne: false;
            referencedRelation: "tasks";
            referencedColumns: ["id"];
          },
        ];
      };
      tasks: {
        Row: {
          assignee_employee_id: string | null;
          completed_at: string | null;
          created_at: string;
          description: string | null;
          due_date: string | null;
          effort_points: number;
          id: string;
          meeting_id: string | null;
          org_id: string;
          position: number;
          priority: Database["public"]["Enums"]["task_priority"];
          progress: number;
          status: Database["public"]["Enums"]["task_status"];
          team_id: string | null;
          title: string;
          updated_at: string;
        };
        Insert: {
          assignee_employee_id?: string | null;
          completed_at?: string | null;
          created_at?: string;
          description?: string | null;
          due_date?: string | null;
          effort_points?: number;
          id?: string;
          meeting_id?: string | null;
          org_id: string;
          position?: number;
          priority?: Database["public"]["Enums"]["task_priority"];
          progress?: number;
          status?: Database["public"]["Enums"]["task_status"];
          team_id?: string | null;
          title: string;
          updated_at?: string;
        };
        Update: {
          assignee_employee_id?: string | null;
          completed_at?: string | null;
          created_at?: string;
          description?: string | null;
          due_date?: string | null;
          effort_points?: number;
          id?: string;
          meeting_id?: string | null;
          org_id?: string;
          position?: number;
          priority?: Database["public"]["Enums"]["task_priority"];
          progress?: number;
          status?: Database["public"]["Enums"]["task_status"];
          team_id?: string | null;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "tasks_assignee_employee_id_fkey";
            columns: ["assignee_employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tasks_meeting_id_fkey";
            columns: ["meeting_id"];
            isOneToOne: false;
            referencedRelation: "meetings";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tasks_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tasks_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      team_members: {
        Row: {
          created_at: string;
          employee_id: string;
          id: string;
          team_id: string;
        };
        Insert: {
          created_at?: string;
          employee_id: string;
          id?: string;
          team_id: string;
        };
        Update: {
          created_at?: string;
          employee_id?: string;
          id?: string;
          team_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "team_members_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "team_members_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      team_reports: {
        Row: {
          created_at: string;
          file_url: string | null;
          id: string;
          org_id: string;
          period_end: string;
          period_start: string;
          status: string;
          submitted_by: string | null;
          summary: string | null;
          team_id: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          file_url?: string | null;
          id?: string;
          org_id: string;
          period_end: string;
          period_start: string;
          status?: string;
          submitted_by?: string | null;
          summary?: string | null;
          team_id: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          file_url?: string | null;
          id?: string;
          org_id?: string;
          period_end?: string;
          period_start?: string;
          status?: string;
          submitted_by?: string | null;
          summary?: string | null;
          team_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "team_reports_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "team_reports_team_id_fkey";
            columns: ["team_id"];
            isOneToOne: false;
            referencedRelation: "teams";
            referencedColumns: ["id"];
          },
        ];
      };
      teams: {
        Row: {
          created_at: string;
          department: Database["public"]["Enums"]["department"];
          id: string;
          name: string;
          org_id: string;
          team_lead_employee_id: string | null;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          department: Database["public"]["Enums"]["department"];
          id?: string;
          name: string;
          org_id: string;
          team_lead_employee_id?: string | null;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          department?: Database["public"]["Enums"]["department"];
          id?: string;
          name?: string;
          org_id?: string;
          team_lead_employee_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "teams_lead_fk";
            columns: ["team_lead_employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "teams_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      telegram_sessions: {
        Row: {
          chat_id: number;
          org_id: string | null;
          state: Json;
          updated_at: string;
        };
        Insert: {
          chat_id: number;
          org_id?: string | null;
          state?: Json;
          updated_at?: string;
        };
        Update: {
          chat_id?: number;
          org_id?: string | null;
          state?: Json;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "telegram_sessions_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      add_team_member: {
        Args: { _employee_id: string; _team_id: string };
        Returns: undefined;
      };
      admin_list_all_users: {
        Args: never;
        Returns: {
          email: string;
          full_name: string;
          id: string;
          org_id: string;
          org_name: string;
        }[];
      };
      admin_list_organizations: {
        Args: never;
        Returns: {
          created_at: string;
          id: string;
          member_count: number;
          name: string;
        }[];
      };
      admin_set_user_org: {
        Args: { _org_id: string; _user_id: string };
        Returns: undefined;
      };
      appoint_team_leader: {
        Args: { _employee_id: string; _team_id: string };
        Returns: undefined;
      };
      approve_candidate: {
        Args: {
          _candidate_id: string;
          _department: Database["public"]["Enums"]["department"];
          _monthly_base: number;
          _position: string;
          _team_id?: string;
        };
        Returns: string;
      };
      compute_kpi_dashboard: {
        Args: { _period_month?: string };
        Returns: {
          attendance_pct: number;
          base_salary_mmk: number;
          bonus_override_mmk: number;
          days_absent: number;
          days_late: number;
          days_present: number;
          department: string;
          eligible_override: boolean;
          employee_id: string;
          employment_type: string;
          final_bonus_mmk: number;
          final_eligible: boolean;
          full_name: string;
          job_position: string;
          kpi_score: number;
          level: string;
          override_note: string;
          overtime_hours: number;
          system_bonus_mmk: number;
          system_eligible: boolean;
          task_completion_pct: number;
          tasks_done: number;
          tasks_total: number;
          team_id: string;
          working_hours: number;
        }[];
      };
      create_and_switch_org: { Args: { _name: string }; Returns: string };
      current_org_id: { Args: never; Returns: string };
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
      promote_employee: {
        Args: {
          _effective_date?: string;
          _employee_id: string;
          _note?: string;
          _to_base_mmk: number;
          _to_level: Database["public"]["Enums"]["employee_level"];
          _to_position: string;
        };
        Returns: string;
      };
      recompute_employee_kpi: {
        Args: { _employee_id: string; _period: string };
        Returns: undefined;
      };
      recompute_payroll: {
        Args: { _employee_id: string; _period: string };
        Returns: undefined;
      };
      remove_team_leader: { Args: { _team_id: string }; Returns: undefined };
      remove_team_member: {
        Args: { _employee_id: string; _team_id: string };
        Returns: undefined;
      };
      set_kpi_bonus_override: {
        Args: {
          _amount_mmk: number;
          _employee_id: string;
          _note: string;
          _period_month: string;
        };
        Returns: undefined;
      };
      set_kpi_eligibility: {
        Args: {
          _eligible: boolean;
          _employee_id: string;
          _period_month: string;
        };
        Returns: undefined;
      };
      set_org_default_trainee_salary: {
        Args: { _amount: number };
        Returns: undefined;
      };
      switch_my_org: { Args: { _org_id: string }; Returns: undefined };
    };
    Enums: {
      app_role: "admin" | "recruiter" | "hr" | "finance" | "team_leader";
      attendance_status: "present" | "late" | "absent" | "leave";
      candidate_status: "screening" | "interview" | "trainee" | "hired" | "rejected" | "hold";
      department: "HR" | "Operations" | "Finance" | "Admin" | "Engineering";
      employee_level: "trainee" | "junior" | "mid" | "senior" | "lead";
      employment_type: "remote" | "on_site";
      meeting_status: "uploaded" | "transcribing" | "extracting" | "ready" | "failed";
      task_priority: "low" | "medium" | "high" | "urgent";
      task_status: "todo" | "in_progress" | "review" | "done" | "blocked" | "cancelled";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "recruiter", "hr", "finance", "team_leader"],
      attendance_status: ["present", "late", "absent", "leave"],
      candidate_status: ["screening", "interview", "trainee", "hired", "rejected", "hold"],
      department: ["HR", "Operations", "Finance", "Admin", "Engineering"],
      employee_level: ["trainee", "junior", "mid", "senior", "lead"],
      employment_type: ["remote", "on_site"],
      meeting_status: ["uploaded", "transcribing", "extracting", "ready", "failed"],
      task_priority: ["low", "medium", "high", "urgent"],
      task_status: ["todo", "in_progress", "review", "done", "blocked", "cancelled"],
    },
  },
} as const;
