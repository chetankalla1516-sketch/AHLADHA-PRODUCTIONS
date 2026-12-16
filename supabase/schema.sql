  -- Ahladha Productions Database Schema
  -- Run this in Supabase SQL Editor

  -- Enable UUID extension
  CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

  -- ============================================
  -- ADMIN USERS
  -- ============================================
  CREATE TABLE admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'photographer', 'editor')),
    phone TEXT,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- CUSTOMERS
  -- ============================================
  CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    pincode TEXT,
    referral_code TEXT UNIQUE,
    referred_by TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- CATEGORIES
  -- ============================================
  CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- SERVICES
  -- ============================================
  CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    short_description TEXT,
    full_description TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0,
    features TEXT[],
    starting_price INTEGER,
    price_type TEXT DEFAULT 'custom' CHECK (price_type IN ('fixed', 'custom')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- PORTFOLIO PROJECTS
  -- ============================================
  CREATE TABLE portfolio_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    client_name TEXT,
    event_date DATE,
    location TEXT,
    cover_image_url TEXT,
    is_featured BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    tags TEXT[],
    seo_title TEXT,
    seo_description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- MEDIA ASSETS
  -- ============================================
  CREATE TABLE media_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES portfolio_projects(id) ON DELETE SET NULL,
    gallery_id UUID REFERENCES client_galleries(id) ON DELETE SET NULL,
    file_name TEXT NOT NULL,
    file_url TEXT NOT NULL,
    thumbnail_url TEXT,
    file_type TEXT NOT NULL CHECK (file_type IN ('image', 'video')),
    file_size INTEGER,
    width INTEGER,
    height INTEGER,
    duration INTEGER,
    alt_text TEXT,
    is_public BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- PACKAGES
  -- ============================================
  CREATE TABLE packages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    short_description TEXT,
    type TEXT NOT NULL CHECK (type IN ('photography', 'videography', 'combined')),
    starting_price INTEGER NOT NULL,
    promotional_price INTEGER,
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    coverage_hours INTEGER,
    edited_photos INTEGER,
    edited_videos INTEGER,
    album_included BOOLEAN DEFAULT FALSE,
    cinematic_video BOOLEAN DEFAULT FALSE,
    additional_photographers INTEGER,
    additional_videographers INTEGER,
    drone_coverage BOOLEAN DEFAULT FALSE,
    extra_hours INTEGER,
    addons TEXT[],
    seo_title TEXT,
    seo_description TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- PACKAGE FEATURES
  -- ============================================
  CREATE TABLE package_features (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    package_id UUID NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    included BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0
  );

  -- ============================================
  -- PACKAGE ADDONS
  -- ============================================
  CREATE TABLE package_addons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    package_id UUID REFERENCES packages(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    description TEXT,
    price INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0
  );

  -- ============================================
  -- BOOKINGS
  -- ============================================
  CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    service_id UUID REFERENCES services(id) ON DELETE SET NULL,
    package_id UUID REFERENCES packages(id) ON DELETE SET NULL,
    event_date DATE NOT NULL,
    event_time TIME,
    event_location TEXT,
    event_details TEXT,
    status TEXT NOT NULL DEFAULT 'enquiry' CHECK (status IN ('enquiry', 'quoted', 'confirmed', 'rescheduled', 'completed', 'cancelled')),
    payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'partial', 'paid', 'refunded', 'failed')),
    advance_amount INTEGER DEFAULT 0,
    total_amount INTEGER NOT NULL,
    remaining_balance INTEGER DEFAULT 0,
    coupon_code TEXT,
    discount_amount INTEGER DEFAULT 0,
    notes TEXT,
    admin_notes TEXT,
    assigned_photographer TEXT,
    assigned_editor TEXT,
    workflow_stage TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- BOOKING PAYMENTS (Manual tracking - no online payment gateway)
  -- ============================================
  CREATE TABLE booking_payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    payment_method TEXT NOT NULL CHECK (payment_method IN ('cash', 'bank_transfer', 'upi', 'cheque', 'other')),
    amount INTEGER NOT NULL,
    currency TEXT DEFAULT 'INR',
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'received', 'failed', 'refunded')),
    receipt_url TEXT,
    payment_date DATE,
    notes TEXT,
    recorded_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- INVOICES
  -- ============================================
  CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    invoice_number TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    subtotal INTEGER NOT NULL,
    tax_rate INTEGER DEFAULT 0,
    tax_amount INTEGER DEFAULT 0,
    discount_amount INTEGER DEFAULT 0,
    total_amount INTEGER NOT NULL,
    advance_paid INTEGER DEFAULT 0,
    remaining_balance INTEGER DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'paid', 'overdue', 'cancelled')),
    due_date DATE,
    pdf_url TEXT,
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- QUOTATIONS
  -- ============================================
  CREATE TABLE quotations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    quotation_number TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    subtotal INTEGER NOT NULL,
    tax_rate INTEGER DEFAULT 0,
    tax_amount INTEGER DEFAULT 0,
    discount_amount INTEGER DEFAULT 0,
    total_amount INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'accepted', 'rejected', 'expired')),
    valid_until DATE,
    pdf_url TEXT,
    sent_at TIMESTAMPTZ,
    accepted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- CLIENT GALLERIES
  -- ============================================
  CREATE TABLE client_galleries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    password_hash TEXT,
    expires_at TIMESTAMPTZ,
    download_enabled BOOLEAN DEFAULT TRUE,
    is_active BOOLEAN DEFAULT TRUE,
    view_count INTEGER DEFAULT 0,
    last_accessed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- GALLERY MEDIA
  -- ============================================
  CREATE TABLE gallery_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    gallery_id UUID NOT NULL REFERENCES client_galleries(id) ON DELETE CASCADE,
    media_asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
    album_name TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- GALLERY ACCESS (Tracking)
  -- ============================================
  CREATE TABLE gallery_access (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    gallery_id UUID NOT NULL REFERENCES client_galleries(id) ON DELETE CASCADE,
    ip_address TEXT,
    accessed_at TIMESTAMPTZ DEFAULT NOW(),
    user_agent TEXT
  );

  -- ============================================
  -- PHOTO SELECTIONS
  -- ============================================
  CREATE TABLE photo_selections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    gallery_id UUID NOT NULL REFERENCES client_galleries(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'revision_requested')),
    comments TEXT,
    submitted_at TIMESTAMPTZ,
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- PHOTO SELECTION ITEMS
  -- ============================================
  CREATE TABLE photo_selection_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    selection_id UUID NOT NULL REFERENCES photo_selections(id) ON DELETE CASCADE,
    media_asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
    is_favourite BOOLEAN DEFAULT FALSE,
    is_for_album BOOLEAN DEFAULT FALSE,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- BLOG POSTS
  -- ============================================
  CREATE TABLE blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES blog_categories(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    excerpt TEXT,
    content TEXT,
    cover_image_url TEXT,
    author_name TEXT,
    is_published BOOLEAN DEFAULT FALSE,
    is_scheduled BOOLEAN DEFAULT FALSE,
    publish_at TIMESTAMPTZ,
    seo_title TEXT,
    seo_description TEXT,
    og_image_url TEXT,
    tags TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- BLOG CATEGORIES
  -- ============================================
  CREATE TABLE blog_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- TESTIMONIALS
  -- ============================================
  CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review TEXT NOT NULL,
    photo_url TEXT,
    is_approved BOOLEAN DEFAULT FALSE,
    is_featured BOOLEAN DEFAULT FALSE,
    service_type TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- FAQS
  -- ============================================
  CREATE TABLE faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- SITE SETTINGS
  -- ============================================
  CREATE TABLE site_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT UNIQUE NOT NULL,
    value TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'string' CHECK (type IN ('string', 'number', 'boolean', 'json')),
    category TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- COUPONS
  -- ============================================
  CREATE TABLE coupons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('percentage', 'fixed')),
    value INTEGER NOT NULL,
    min_order_amount INTEGER,
    max_discount INTEGER,
    applicable_packages TEXT[],
    valid_from DATE NOT NULL,
    valid_until DATE,
    usage_limit INTEGER,
    usage_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- REFERRALS
  -- ============================================
  CREATE TABLE referrals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    referrer_customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    referred_customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    referral_code TEXT UNIQUE NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'enquiry', 'booking', 'completed', 'rewarded')),
    reward_type TEXT CHECK (reward_type IN ('discount', 'cash', 'free_service')),
    reward_value INTEGER,
    reward_claimed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- PROJECT TASKS (Workflow)
  -- ============================================
  CREATE TABLE project_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    stage TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'blocked')),
    assigned_to TEXT,
    due_date DATE,
    completed_at TIMESTAMPTZ,
    internal_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- NOTIFICATIONS
  -- ============================================
  CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    type TEXT NOT NULL CHECK (type IN ('email', 'whatsapp', 'sms')),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'failed')),
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- ADMIN AUDIT LOGS
  -- ============================================
  CREATE TABLE admin_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    entity_type TEXT,
    entity_id UUID,
    details TEXT,
    ip_address TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- ENQUIRY NOTES
  -- ============================================
  CREATE TABLE enquiry_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enquiry_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    note TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- ============================================
  -- INDEXES
  -- ============================================
  CREATE INDEX idx_bookings_customer_id ON bookings(customer_id);
  CREATE INDEX idx_bookings_status ON bookings(status);
  CREATE INDEX idx_bookings_event_date ON bookings(event_date);
  CREATE INDEX idx_bookings_package_id ON bookings(package_id);
  CREATE INDEX idx_portfolio_projects_category ON portfolio_projects(category_id);
  CREATE INDEX idx_portfolio_projects_published ON portfolio_projects(is_published);
  CREATE INDEX idx_portfolio_projects_featured ON portfolio_projects(is_featured);
  CREATE INDEX idx_media_assets_gallery ON media_assets(gallery_id);
  CREATE INDEX idx_media_assets_project ON media_assets(project_id);
  CREATE INDEX idx_client_galleries_customer ON client_galleries(customer_id);
  CREATE INDEX idx_client_galleries_slug ON client_galleries(slug);
  CREATE INDEX idx_gallery_media_gallery ON gallery_media(gallery_id);
  CREATE INDEX idx_booking_payments_booking ON booking_payments(booking_id);
  CREATE INDEX idx_invoices_customer ON invoices(customer_id);
  CREATE INDEX idx_quotations_customer ON quotations(customer_id);
  CREATE INDEX idx_photo_selections_gallery ON photo_selections(gallery_id);
  CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
  CREATE INDEX idx_blog_posts_published ON blog_posts(is_published);
  CREATE INDEX idx_testimonials_approved ON testimonials(is_approved);
  CREATE INDEX idx_coupons_code ON coupons(code);
  CREATE INDEX idx_referrals_code ON referrals(referral_code);

  -- ============================================
  -- ROW LEVEL SECURITY
  -- ============================================
  ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
  ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
  ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
  ALTER TABLE services ENABLE ROW LEVEL SECURITY;
  ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;
  ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
  ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
  ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
  ALTER TABLE booking_payments ENABLE ROW LEVEL SECURITY;
  ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
  ALTER TABLE quotations ENABLE ROW LEVEL SECURITY;
  ALTER TABLE client_galleries ENABLE ROW LEVEL SECURITY;
  ALTER TABLE gallery_media ENABLE ROW LEVEL SECURITY;
  ALTER TABLE gallery_access ENABLE ROW LEVEL SECURITY;
  ALTER TABLE photo_selections ENABLE ROW LEVEL SECURITY;
  ALTER TABLE photo_selection_items ENABLE ROW LEVEL SECURITY;
  ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
  ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
  ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
  ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
  ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
  ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
  ALTER TABLE project_tasks ENABLE ROW LEVEL SECURITY;
  ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
  ALTER TABLE admin_audit_logs ENABLE ROW LEVEL SECURITY;
  ALTER TABLE enquiry_notes ENABLE ROW LEVEL SECURITY;

  -- ============================================
  -- RLS POLICIES - PUBLIC READ
  -- ============================================
  CREATE POLICY "Public can view active categories" ON categories FOR SELECT USING (is_active = true);
  CREATE POLICY "Public can view active services" ON services FOR SELECT USING (is_active = true);
  CREATE POLICY "Public can view published projects" ON portfolio_projects FOR SELECT USING (is_published = true);
  CREATE POLICY "Public can view active packages" ON packages FOR SELECT USING (is_active = true);
  CREATE POLICY "Public can view public media" ON media_assets FOR SELECT USING (is_public = true);
  CREATE POLICY "Public can view active blog posts" ON blog_posts FOR SELECT USING (is_published = true);
  CREATE POLICY "Public can view active testimonials" ON testimonials FOR SELECT USING (is_approved = true);
  CREATE POLICY "Public can view active FAQs" ON faqs FOR SELECT USING (is_active = true);
  CREATE POLICY "Public can view site settings" ON site_settings FOR SELECT USING (true);
  CREATE POLICY "Public can view active coupons" ON coupons FOR SELECT USING (is_active = true);

  -- ============================================
  -- RLS POLICIES - CUSTOMER OWN DATA
  -- ============================================
  CREATE POLICY "Customers can view own profile" ON customers FOR SELECT USING (
    auth.uid() = user_id OR auth.uid() IS NOT NULL
  );
  CREATE POLICY "Customers can view own bookings" ON bookings FOR SELECT USING (
    customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid())
  );
  CREATE POLICY "Customers can view own invoices" ON invoices FOR SELECT USING (
    customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid())
  );
  CREATE POLICY "Customers can view own quotations" ON quotations FOR SELECT USING (
    customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid())
  );
  CREATE POLICY "Customers can view own galleries" ON client_galleries FOR SELECT USING (
    customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid())
  );
  CREATE POLICY "Customers can view own selections" ON photo_selections FOR SELECT USING (
    customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid())
  );
  CREATE POLICY "Customers can insert own selections" ON photo_selections FOR INSERT WITH CHECK (
    customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid())
  );
  CREATE POLICY "Customers can insert own referrals" ON referrals FOR INSERT WITH CHECK (
    referrer_customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid())
  );

  -- ============================================
  -- RLS POLICIES - ADMIN
  -- ============================================
  CREATE POLICY "Admins can manage all data" ON admin_users FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all categories" ON categories FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all services" ON services FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all projects" ON portfolio_projects FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all media" ON media_assets FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all packages" ON packages FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all bookings" ON bookings FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all payments" ON booking_payments FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all invoices" ON invoices FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all quotations" ON quotations FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all galleries" ON client_galleries FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all gallery media" ON gallery_media FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all selections" ON photo_selections FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all blog posts" ON blog_posts FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all testimonials" ON testimonials FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all FAQs" ON faqs FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all settings" ON site_settings FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all coupons" ON coupons FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all referrals" ON referrals FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all tasks" ON project_tasks FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all notifications" ON notifications FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all audit logs" ON admin_audit_logs FOR ALL USING (auth.uid() IS NOT NULL);
  CREATE POLICY "Admins can manage all enquiry notes" ON enquiry_notes FOR ALL USING (auth.uid() IS NOT NULL);

  -- ============================================
  -- UPDATED_AT TRIGGERS
  -- ============================================
  CREATE OR REPLACE FUNCTION update_updated_at_column()
  RETURNS TRIGGER AS $$
  BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
  END;
  $$ language 'plpgsql';

  -- Apply trigger to tables with updated_at
  DO $$
  DECLARE
    tbl record;
  BEGIN
    FOR tbl IN (
      SELECT tablename FROM pg_tables WHERE schemaname = 'public'
    ) LOOP
      EXECUTE format('
        DROP TRIGGER IF EXISTS update_%I_updated_at ON %I;
        CREATE TRIGGER update_%I_updated_at
        BEFORE UPDATE ON %I
        FOR EACH ROW
        EXECUTE FUNCTION update_updated_at_column();
      ', tbl.tablename, tbl.tablename, tbl.tablename, tbl.tablename);
    END LOOP;
  END $$;