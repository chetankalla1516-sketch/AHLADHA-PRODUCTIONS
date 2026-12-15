/**
 * Core type definitions for Ahladha Productions
 */

// User roles
export type UserRole = "admin" | "customer" | "photographer" | "editor";

// Database types (Supabase)
export interface Database {
  public: {
    Tables: {
      admin_users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          role: UserRole;
          phone: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name: string;
          role: UserRole;
          phone?: string | null;
          avatar_url?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          role?: UserRole;
          phone?: string | null;
          avatar_url?: string | null;
          updated_at?: string;
        };
      };
      customers: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          email: string;
          phone: string | null;
          address: string | null;
          city: string | null;
          state: string | null;
          pincode: string | null;
          referral_code: string | null;
          referred_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          user_id?: string | null;
          name: string;
          email: string;
          phone?: string | null;
          address?: string | null;
          city?: string | null;
          state?: string | null;
          pincode?: string | null;
          referral_code?: string | null;
          referred_by?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          name?: string;
          email?: string;
          phone?: string | null;
          address?: string | null;
          city?: string | null;
          state?: string | null;
          pincode?: string | null;
          referral_code?: string | null;
          referred_by?: string | null;
          updated_at?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          image_url: string | null;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name: string;
          slug: string;
          description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          sort_order?: number;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          sort_order?: number;
          updated_at?: string;
        };
      };
      services: {
        Row: {
          id: string;
          category_id: string | null;
          name: string;
          slug: string;
          short_description: string | null;
          full_description: string | null;
          image_url: string | null;
          is_active: boolean;
          sort_order: number;
          features: string[] | null;
          starting_price: number | null;
          price_type: "fixed" | "custom" | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          category_id?: string | null;
          name: string;
          slug: string;
          short_description?: string | null;
          full_description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          sort_order?: number;
          features?: string[] | null;
          starting_price?: number | null;
          price_type?: "fixed" | "custom" | null;
        };
        Update: {
          id?: string;
          category_id?: string | null;
          name?: string;
          slug?: string;
          short_description?: string | null;
          full_description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          sort_order?: number;
          features?: string[] | null;
          starting_price?: number | null;
          price_type?: "fixed" | "custom" | null;
          updated_at?: string;
        };
      };
      portfolio_projects: {
        Row: {
          id: string;
          category_id: string | null;
          title: string;
          slug: string;
          description: string | null;
          client_name: string | null;
          event_date: string | null;
          location: string | null;
          cover_image_url: string | null;
          is_featured: boolean;
          is_published: boolean;
          tags: string[] | null;
          seo_title: string | null;
          seo_description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          category_id?: string | null;
          title: string;
          slug: string;
          description?: string | null;
          client_name?: string | null;
          event_date?: string | null;
          location?: string | null;
          cover_image_url?: string | null;
          is_featured?: boolean;
          is_published?: boolean;
          tags?: string[] | null;
          seo_title?: string | null;
          seo_description?: string | null;
        };
        Update: {
          id?: string;
          category_id?: string | null;
          title?: string;
          slug?: string;
          description?: string | null;
          client_name?: string | null;
          event_date?: string | null;
          location?: string | null;
          cover_image_url?: string | null;
          is_featured?: boolean;
          is_published?: boolean;
          tags?: string[] | null;
          seo_title?: string | null;
          seo_description?: string | null;
          updated_at?: string;
        };
      };
      media_assets: {
        Row: {
          id: string;
          project_id: string | null;
          gallery_id: string | null;
          file_name: string;
          file_url: string;
          thumbnail_url: string | null;
          file_type: "image" | "video";
          file_size: number | null;
          width: number | null;
          height: number | null;
          duration: number | null;
          alt_text: string | null;
          is_public: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          project_id?: string | null;
          gallery_id?: string | null;
          file_name: string;
          file_url: string;
          thumbnail_url?: string | null;
          file_type: "image" | "video";
          file_size?: number | null;
          width?: number | null;
          height?: number | null;
          duration?: number | null;
          alt_text?: string | null;
          is_public?: boolean;
          sort_order?: number;
        };
        Update: {
          id?: string;
          project_id?: string | null;
          gallery_id?: string | null;
          file_name?: string;
          file_url?: string;
          thumbnail_url?: string | null;
          file_type?: "image" | "video";
          file_size?: number | null;
          width?: number | null;
          height?: number | null;
          duration?: number | null;
          alt_text?: string | null;
          is_public?: boolean;
          sort_order?: number;
          updated_at?: string;
        };
      };
      packages: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          short_description: string | null;
          type: "photography" | "videography" | "combined";
          starting_price: number;
          promotional_price: number | null;
          is_featured: boolean;
          is_active: boolean;
          coverage_hours: number | null;
          edited_photos: number | null;
          edited_videos: number | null;
          album_included: boolean;
          cinematic_video: boolean;
          additional_photographers: number | null;
          additional_videographers: number | null;
          drone_coverage: boolean;
          extra_hours: number | null;
          addons: string[] | null;
          seo_title: string | null;
          seo_description: string | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name: string;
          slug: string;
          description?: string | null;
          short_description?: string | null;
          type: "photography" | "videography" | "combined";
          starting_price: number;
          promotional_price?: number | null;
          is_featured?: boolean;
          is_active?: boolean;
          coverage_hours?: number | null;
          edited_photos?: number | null;
          edited_videos?: number | null;
          album_included?: boolean;
          cinematic_video?: boolean;
          additional_photographers?: number | null;
          additional_videographers?: number | null;
          drone_coverage?: boolean;
          extra_hours?: number | null;
          addons?: string[] | null;
          seo_title?: string | null;
          seo_description?: string | null;
          sort_order?: number;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          short_description?: string | null;
          type?: "photography" | "videography" | "combined";
          starting_price?: number;
          promotional_price?: number | null;
          is_featured?: boolean;
          is_active?: boolean;
          coverage_hours?: number | null;
          edited_photos?: number | null;
          edited_videos?: number | null;
          album_included?: boolean;
          cinematic_video?: boolean;
          additional_photographers?: number | null;
          additional_videographers?: number | null;
          drone_coverage?: boolean;
          extra_hours?: number | null;
          addons?: string[] | null;
          seo_title?: string | null;
          seo_description?: string | null;
          sort_order?: number;
          updated_at?: string;
        };
      };
      package_features: {
        Row: {
          id: string;
          package_id: string;
          name: string;
          included: boolean;
          sort_order: number;
        };
        Insert: {
          id: string;
          package_id: string;
          name: string;
          included: boolean;
          sort_order: number;
        };
        Update: {
          id?: string;
          package_id?: string;
          name?: string;
          included?: boolean;
          sort_order?: number;
        };
      };
      package_addons: {
        Row: {
          id: string;
          package_id: string | null;
          name: string;
          description: string | null;
          price: number;
          is_active: boolean;
          sort_order: number;
        };
        Insert: {
          id: string;
          package_id?: string | null;
          name: string;
          description?: string | null;
          price: number;
          is_active?: boolean;
          sort_order?: number;
        };
        Update: {
          id?: string;
          package_id?: string | null;
          name?: string;
          description?: string | null;
          price?: number;
          is_active?: boolean;
          sort_order?: number;
        };
      };
      bookings: {
        Row: {
          id: string;
          customer_id: string;
          service_id: string | null;
          package_id: string | null;
          event_date: string;
          event_time: string | null;
          event_location: string | null;
          event_details: string | null;
          status: "enquiry" | "quoted" | "confirmed" | "rescheduled" | "completed" | "cancelled";
          payment_status: "pending" | "partial" | "paid" | "refunded" | "failed";
          advance_amount: number;
          total_amount: number;
          remaining_balance: number;
          coupon_code: string | null;
          discount_amount: number;
          notes: string | null;
          admin_notes: string | null;
          assigned_photographer: string | null;
          assigned_editor: string | null;
          workflow_stage: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          customer_id: string;
          service_id?: string | null;
          package_id?: string | null;
          event_date: string;
          event_time?: string | null;
          event_location?: string | null;
          event_details?: string | null;
          status?: "enquiry" | "quoted" | "confirmed" | "rescheduled" | "completed" | "cancelled";
          payment_status?: "pending" | "partial" | "paid" | "refunded" | "failed";
          advance_amount?: number;
          total_amount: number;
          remaining_balance?: number;
          coupon_code?: string | null;
          discount_amount?: number;
          notes?: string | null;
          admin_notes?: string | null;
          assigned_photographer?: string | null;
          assigned_editor?: string | null;
          workflow_stage?: string | null;
        };
        Update: {
          id?: string;
          customer_id?: string;
          service_id?: string | null;
          package_id?: string | null;
          event_date?: string;
          event_time?: string | null;
          event_location?: string | null;
          event_details?: string | null;
          status?: "enquiry" | "quoted" | "confirmed" | "rescheduled" | "completed" | "cancelled";
          payment_status?: "pending" | "partial" | "paid" | "refunded" | "failed";
          advance_amount?: number;
          total_amount?: number;
          remaining_balance?: number;
          coupon_code?: string | null;
          discount_amount?: number;
          notes?: string | null;
          admin_notes?: string | null;
          assigned_photographer?: string | null;
          assigned_editor?: string | null;
          workflow_stage?: string | null;
          updated_at?: string;
        };
      };
      booking_payments: {
        Row: {
          id: string;
          booking_id: string;
          payment_method: "cash" | "bank_transfer" | "upi" | "cheque" | "other";
          amount: number;
          currency: string;
          status: "pending" | "received" | "failed" | "refunded";
          receipt_url: string | null;
          payment_date: string | null;
          notes: string | null;
          recorded_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          booking_id: string;
          payment_method: "cash" | "bank_transfer" | "upi" | "cheque" | "other";
          amount: number;
          currency?: string;
          status?: "pending" | "received" | "failed" | "refunded";
          receipt_url?: string | null;
          payment_date?: string | null;
          notes?: string | null;
          recorded_by?: string | null;
        };
        Update: {
          id?: string;
          booking_id?: string;
          payment_method?: "cash" | "bank_transfer" | "upi" | "cheque" | "other";
          amount?: number;
          currency?: string;
          status?: "pending" | "received" | "failed" | "refunded";
          receipt_url?: string | null;
          payment_date?: string | null;
          notes?: string | null;
          recorded_by?: string | null;
          updated_at?: string;
        };
      };
      invoices: {
        Row: {
          id: string;
          booking_id: string | null;
          customer_id: string;
          invoice_number: string;
          title: string;
          subtotal: number;
          tax_rate: number;
          tax_amount: number;
          discount_amount: number;
          total_amount: number;
          advance_paid: number;
          remaining_balance: number;
          status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
          due_date: string | null;
          pdf_url: string | null;
          sent_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          booking_id?: string | null;
          customer_id: string;
          invoice_number: string;
          title: string;
          subtotal: number;
          tax_rate?: number;
          tax_amount?: number;
          discount_amount?: number;
          total_amount: number;
          advance_paid?: number;
          remaining_balance?: number;
          status?: "draft" | "sent" | "paid" | "overdue" | "cancelled";
          due_date?: string | null;
          pdf_url?: string | null;
          sent_at?: string | null;
        };
        Update: {
          id?: string;
          booking_id?: string | null;
          customer_id?: string;
          invoice_number?: string;
          title?: string;
          subtotal?: number;
          tax_rate?: number;
          tax_amount?: number;
          discount_amount?: number;
          total_amount?: number;
          advance_paid?: number;
          remaining_balance?: number;
          status?: "draft" | "sent" | "paid" | "overdue" | "cancelled";
          due_date?: string | null;
          pdf_url?: string | null;
          sent_at?: string | null;
          updated_at?: string;
        };
      };
      quotations: {
        Row: {
          id: string;
          booking_id: string | null;
          customer_id: string;
          quotation_number: string;
          title: string;
          subtotal: number;
          tax_rate: number;
          tax_amount: number;
          discount_amount: number;
          total_amount: number;
          status: "draft" | "sent" | "accepted" | "rejected" | "expired";
          valid_until: string | null;
          pdf_url: string | null;
          sent_at: string | null;
          accepted_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          booking_id?: string | null;
          customer_id: string;
          quotation_number: string;
          title: string;
          subtotal: number;
          tax_rate?: number;
          tax_amount?: number;
          discount_amount?: number;
          total_amount: number;
          status?: "draft" | "sent" | "accepted" | "rejected" | "expired";
          valid_until?: string | null;
          pdf_url?: string | null;
          sent_at?: string | null;
          accepted_at?: string | null;
        };
        Update: {
          id?: string;
          booking_id?: string | null;
          customer_id?: string;
          quotation_number?: string;
          title?: string;
          subtotal?: number;
          tax_rate?: number;
          tax_amount?: number;
          discount_amount?: number;
          total_amount?: number;
          status?: "draft" | "sent" | "accepted" | "rejected" | "expired";
          valid_until?: string | null;
          pdf_url?: string | null;
          sent_at?: string | null;
          accepted_at?: string | null;
          updated_at?: string;
        };
      };
      client_galleries: {
        Row: {
          id: string;
          booking_id: string | null;
          customer_id: string;
          name: string;
          slug: string;
          password_hash: string | null;
          expires_at: string | null;
          download_enabled: boolean;
          is_active: boolean;
          view_count: number;
          last_accessed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          booking_id?: string | null;
          customer_id: string;
          name: string;
          slug: string;
          password_hash?: string | null;
          expires_at?: string | null;
          download_enabled?: boolean;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          booking_id?: string | null;
          customer_id?: string;
          name?: string;
          slug?: string;
          password_hash?: string | null;
          expires_at?: string | null;
          download_enabled?: boolean;
          is_active?: boolean;
          view_count?: number;
          last_accessed_at?: string | null;
          updated_at?: string;
        };
      };
      gallery_media: {
        Row: {
          id: string;
          gallery_id: string;
          media_asset_id: string;
          album_name: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id: string;
          gallery_id: string;
          media_asset_id: string;
          album_name?: string | null;
          sort_order?: number;
        };
        Update: {
          id?: string;
          gallery_id?: string;
          media_asset_id?: string;
          album_name?: string | null;
          sort_order?: number;
        };
      };
      gallery_access: {
        Row: {
          id: string;
          gallery_id: string;
          ip_address: string | null;
          accessed_at: string;
          user_agent: string | null;
        };
        Insert: {
          id: string;
          gallery_id: string;
          ip_address?: string | null;
          accessed_at?: string;
          user_agent?: string | null;
        };
        Update: {
          id?: string;
          gallery_id?: string;
          ip_address?: string | null;
          accessed_at?: string;
          user_agent?: string | null;
        };
      };
      photo_selections: {
        Row: {
          id: string;
          gallery_id: string;
          customer_id: string;
          status: "draft" | "submitted" | "approved" | "revision_requested";
          comments: string | null;
          submitted_at: string | null;
          approved_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          gallery_id: string;
          customer_id: string;
          status?: "draft" | "submitted" | "approved" | "revision_requested";
          comments?: string | null;
          submitted_at?: string | null;
          approved_at?: string | null;
        };
        Update: {
          id?: string;
          gallery_id?: string;
          customer_id?: string;
          status?: "draft" | "submitted" | "approved" | "revision_requested";
          comments?: string | null;
          submitted_at?: string | null;
          approved_at?: string | null;
          updated_at?: string;
        };
      };
      photo_selection_items: {
        Row: {
          id: string;
          selection_id: string;
          media_asset_id: string;
          is_favourite: boolean;
          is_for_album: boolean;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          selection_id: string;
          media_asset_id: string;
          is_favourite?: boolean;
          is_for_album?: boolean;
          notes?: string | null;
        };
        Update: {
          id?: string;
          selection_id?: string;
          media_asset_id?: string;
          is_favourite?: boolean;
          is_for_album?: boolean;
          notes?: string | null;
        };
      };
      blog_posts: {
        Row: {
          id: string;
          category_id: string | null;
          title: string;
          slug: string;
          excerpt: string | null;
          content: string | null;
          cover_image_url: string | null;
          author_name: string | null;
          is_published: boolean;
          is_scheduled: boolean;
          publish_at: string | null;
          seo_title: string | null;
          seo_description: string | null;
          og_image_url: string | null;
          tags: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          category_id?: string | null;
          title: string;
          slug: string;
          excerpt?: string | null;
          content?: string | null;
          cover_image_url?: string | null;
          author_name?: string | null;
          is_published?: boolean;
          is_scheduled?: boolean;
          publish_at?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
          og_image_url?: string | null;
          tags?: string[] | null;
        };
        Update: {
          id?: string;
          category_id?: string | null;
          title?: string;
          slug?: string;
          excerpt?: string | null;
          content?: string | null;
          cover_image_url?: string | null;
          author_name?: string | null;
          is_published?: boolean;
          is_scheduled?: boolean;
          publish_at?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
          og_image_url?: string | null;
          tags?: string[] | null;
          updated_at?: string;
        };
      };
      blog_categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          slug: string;
          description?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
        };
      };
      testimonials: {
        Row: {
          id: string;
          booking_id: string | null;
          customer_name: string;
          rating: number;
          review: string;
          photo_url: string | null;
          is_approved: boolean;
          is_featured: boolean;
          service_type: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          booking_id?: string | null;
          customer_name: string;
          rating: number;
          review: string;
          photo_url?: string | null;
          is_approved?: boolean;
          is_featured?: boolean;
          service_type?: string | null;
        };
        Update: {
          id?: string;
          booking_id?: string | null;
          customer_name?: string;
          rating?: number;
          review?: string;
          photo_url?: string | null;
          is_approved?: boolean;
          is_featured?: boolean;
          service_type?: string | null;
          updated_at?: string;
        };
      };
      faqs: {
        Row: {
          id: string;
          question: string;
          answer: string;
          category: string | null;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          question: string;
          answer: string;
          category?: string | null;
          is_active?: boolean;
          sort_order?: number;
        };
        Update: {
          id?: string;
          question?: string;
          answer?: string;
          category?: string | null;
          is_active?: boolean;
          sort_order?: number;
          updated_at?: string;
        };
      };
      site_settings: {
        Row: {
          id: string;
          key: string;
          value: string;
          type: "string" | "number" | "boolean" | "json";
          category: string | null;
          updated_at: string;
        };
        Insert: {
          id: string;
          key: string;
          value: string;
          type: "string" | "number" | "boolean" | "json";
          category?: string | null;
        };
        Update: {
          id?: string;
          key?: string;
          value?: string;
          type?: "string" | "number" | "boolean" | "json";
          category?: string | null;
          updated_at?: string;
        };
      };
      coupons: {
        Row: {
          id: string;
          code: string;
          type: "percentage" | "fixed";
          value: number;
          min_order_amount: number | null;
          max_discount: number | null;
          applicable_packages: string[] | null;
          valid_from: string;
          valid_until: string | null;
          usage_limit: number | null;
          usage_count: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          code: string;
          type: "percentage" | "fixed";
          value: number;
          min_order_amount?: number | null;
          max_discount?: number | null;
          applicable_packages?: string[] | null;
          valid_from: string;
          valid_until?: string | null;
          usage_limit?: number | null;
          usage_count?: number;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          code?: string;
          type?: "percentage" | "fixed";
          value?: number;
          min_order_amount?: number | null;
          max_discount?: number | null;
          applicable_packages?: string[] | null;
          valid_from?: string;
          valid_until?: string | null;
          usage_limit?: number | null;
          usage_count?: number;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      referrals: {
        Row: {
          id: string;
          referrer_customer_id: string;
          referred_customer_id: string | null;
          referral_code: string;
          status: "pending" | "enquiry" | "booking" | "completed" | "rewarded";
          reward_type: "discount" | "cash" | "free_service";
          reward_value: number | null;
          reward_claimed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          referrer_customer_id: string;
          referred_customer_id?: string | null;
          referral_code: string;
          status?: "pending" | "enquiry" | "booking" | "completed" | "rewarded";
          reward_type?: "discount" | "cash" | "free_service";
          reward_value?: number | null;
          reward_claimed?: boolean;
        };
        Update: {
          id?: string;
          referrer_customer_id?: string;
          referred_customer_id?: string | null;
          referral_code?: string;
          status?: "pending" | "enquiry" | "booking" | "completed" | "rewarded";
          reward_type?: "discount" | "cash" | "free_service";
          reward_value?: number | null;
          reward_claimed?: boolean;
          updated_at?: string;
        };
      };
      project_tasks: {
        Row: {
          id: string;
          booking_id: string;
          title: string;
          description: string | null;
          stage: string;
          status: "pending" | "in_progress" | "completed" | "blocked";
          assigned_to: string | null;
          due_date: string | null;
          completed_at: string | null;
          internal_notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          booking_id: string;
          title: string;
          description?: string | null;
          stage: string;
          status?: "pending" | "in_progress" | "completed" | "blocked";
          assigned_to?: string | null;
          due_date?: string | null;
          completed_at?: string | null;
          internal_notes?: string | null;
        };
        Update: {
          id?: string;
          booking_id?: string;
          title?: string;
          description?: string | null;
          stage?: string;
          status?: "pending" | "in_progress" | "completed" | "blocked";
          assigned_to?: string | null;
          due_date?: string | null;
          completed_at?: string | null;
          internal_notes?: string | null;
          updated_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string | null;
          customer_id: string | null;
          type: "email" | "whatsapp" | "sms";
          title: string;
          message: string;
          status: "pending" | "sent" | "delivered" | "failed";
          sent_at: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          user_id?: string | null;
          customer_id?: string | null;
          type: "email" | "whatsapp" | "sms";
          title: string;
          message: string;
          status?: "pending" | "sent" | "delivered" | "failed";
          sent_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          customer_id?: string | null;
          type?: "email" | "whatsapp" | "sms";
          title?: string;
          message?: string;
          status?: "pending" | "sent" | "delivered" | "failed";
          sent_at?: string | null;
        };
      };
      admin_audit_logs: {
        Row: {
          id: string;
          admin_id: string | null;
          action: string;
          entity_type: string | null;
          entity_id: string | null;
          details: string | null;
          ip_address: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          admin_id?: string | null;
          action: string;
          entity_type?: string | null;
          entity_id?: string | null;
          details?: string | null;
          ip_address?: string | null;
        };
        Update: {
          id?: string;
          admin_id?: string | null;
          action?: string;
          entity_type?: string | null;
          entity_id?: string | null;
          details?: string | null;
          ip_address?: string | null;
          created_at?: string;
        };
      };
      enquiry_notes: {
        Row: {
          id: string;
          enquiry_id: string;
          admin_id: string | null;
          note: string;
          is_internal: boolean;
          created_at: string;
        };
        Insert: {
          id: string;
          enquiry_id: string;
          admin_id?: string | null;
          note: string;
          is_internal?: boolean;
        };
        Update: {
          id?: string;
          enquiry_id?: string;
          admin_id?: string | null;
          note?: string;
          is_internal?: boolean;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Service type for public pages
export interface ServiceType {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  image_url: string;
  starting_price: number | null;
  price_type: string;
  features: string[];
  is_active: boolean;
}

// Package type for public pages
export interface PackageType {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  type: string;
  starting_price: number;
  promotional_price: number | null;
  is_featured: boolean;
  is_active: boolean;
  coverage_hours: number | null;
  edited_photos: number | null;
  edited_videos: number | null;
  album_included: boolean;
  cinematic_video: boolean;
  additional_photographers: number | null;
  additional_videographers: number | null;
  drone_coverage: boolean;
  extra_hours: number | null;
  addons: string[];
  package_features: Array<{ name: string; included: boolean }>;
}

// Portfolio project type
export interface PortfolioProjectType {
  id: string;
  title: string;
  slug: string;
  description: string;
  client_name: string | null;
  cover_image_url: string;
  tags: string[];
  is_featured: boolean;
  media_assets: Array<{
    id: string;
    file_url: string;
    thumbnail_url: string | null;
    file_type: string;
    alt_text: string | null;
  }>;
}

// Booking status types
export type BookingStatus = "enquiry" | "quoted" | "confirmed" | "rescheduled" | "completed" | "cancelled";
export type PaymentStatus = "pending" | "partial" | "paid" | "refunded" | "failed";

// API response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Language types
export type SupportedLanguage = "en" | "te" | "hi";

export interface TranslationKeys {
  nav: {
    home: string;
    about: string;
    services: string;
    packages: string;
    portfolio: string;
    booking: string;
    contact: string;
    testimonials: string;
    blog: string;
    faq: string;
    admin: string;
    login: string;
    logout: string;
  };
  // ... more keys
}