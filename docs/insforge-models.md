# InsForge Database Models

This document contains the complete SQL schema for all database tables required for the CLM Platform.

## How to Create Models in InsForge

1. Go to your InsForge dashboard
2. Navigate to Database > Tables
3. Create each table using the SQL below, or use the InsForge UI to create tables with the specified fields

## Models

### 1. Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name VARCHAR(100) NOT NULL,
  middle_name VARCHAR(100),
  last_name VARCHAR(100) NOT NULL,
  preferred_name VARCHAR(100),
  title VARCHAR(50),
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20),
  password_hash TEXT NOT NULL,
  role VARCHAR(20) DEFAULT 'USER' CHECK (role IN ('GUEST', 'USER', 'ADMIN', 'MODERATOR')),
  date_of_birth DATE,
  nationality VARCHAR(100),
  city VARCHAR(100),
  postal_code VARCHAR(20),
  province VARCHAR(50) CHECK (province IN ('WesternCape', 'EasternCape', 'KwaZuluNatal', 'Gauteng', 'FreeState', 'NorthWest', 'NorthernCape', 'Mpumalanga', 'Limpopo', 'OutsideSA')),
  residential_status VARCHAR(20) CHECK (residential_status IN ('SA', 'Other', 'Unknown')),
  languages JSONB DEFAULT '{"home": "", "other": []}',
  population_group VARCHAR(50) CHECK (population_group IN ('AFRICAN', 'COLOURED', 'INDIAN_ASIAN', 'WHITE', 'OTHER')),
  disabilities JSONB DEFAULT '{"none": true, "sight": false, "hearing": false, "speech": false, "physical": false, "other": null}',
  profile_image_url TEXT,
  status VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'DISABLED')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);
```

### 2. Applications Table

```sql
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  application_type VARCHAR(50) NOT NULL CHECK (application_type IN ('CLM_MEMBERSHIP', 'BIBLE_SCHOOL')),
  form_data JSONB NOT NULL DEFAULT '{}',
  attachments JSONB DEFAULT '[]',
  status VARCHAR(20) DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED')),
  admin_notes TEXT,
  reviewer_id UUID REFERENCES users(id) ON DELETE SET NULL,
  submitted_at TIMESTAMP WITH TIME ZONE,
  reviewed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  reference_number VARCHAR(50) UNIQUE NOT NULL
);

CREATE INDEX idx_applications_type_status ON applications(application_type, status);
CREATE INDEX idx_applications_user_id ON applications(user_id);
CREATE INDEX idx_applications_reference_number ON applications(reference_number);
CREATE INDEX idx_applications_submitted_at ON applications(submitted_at);
```

### 3. Bible School Sessions Table

```sql
CREATE TABLE bible_school_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_datetime TIMESTAMP WITH TIME ZONE NOT NULL,
  end_datetime TIMESTAMP WITH TIME ZONE NOT NULL,
  meeting_link TEXT NOT NULL,
  meeting_type VARCHAR(20) NOT NULL CHECK (meeting_type IN ('TEAMS', 'ZOOM', 'GOOGLE_MEET', 'IN_PERSON', 'OTHER')),
  location TEXT,
  capacity INTEGER,
  materials JSONB DEFAULT '[]',
  is_cancelled BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES users(id) ON DELETE CASCADE,
  published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_bible_school_sessions_start_datetime ON bible_school_sessions(start_datetime);
CREATE INDEX idx_bible_school_sessions_published ON bible_school_sessions(published);
CREATE INDEX idx_bible_school_sessions_created_by ON bible_school_sessions(created_by);
```

### 4. Events Table

```sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_datetime TIMESTAMP WITH TIME ZONE NOT NULL,
  end_datetime TIMESTAMP WITH TIME ZONE NOT NULL,
  location TEXT,
  meeting_link TEXT,
  poster_url TEXT,
  ticketing JSONB DEFAULT '{"paid": false, "priceCents": null, "currency": "ZAR"}',
  created_by UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_events_start_datetime ON events(start_datetime);
CREATE INDEX idx_events_created_by ON events(created_by);
```

### 5. Attendance Table

```sql
CREATE TABLE attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  session_id UUID REFERENCES bible_school_sessions(id) ON DELETE CASCADE,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  method VARCHAR(20) NOT NULL CHECK (method IN ('JOIN_BUTTON', 'MANUAL', 'AUTO_IMPORT')),
  recorded_by UUID REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT check_session_or_event CHECK (
    (session_id IS NOT NULL AND event_id IS NULL) OR
    (session_id IS NULL AND event_id IS NOT NULL)
  ),
  CONSTRAINT unique_user_session UNIQUE(user_id, session_id),
  CONSTRAINT unique_user_event UNIQUE(user_id, event_id)
);

CREATE INDEX idx_attendance_user_id ON attendance(user_id);
CREATE INDEX idx_attendance_session_id ON attendance(session_id);
CREATE INDEX idx_attendance_event_id ON attendance(event_id);
```

### 6. Partners Table

```sql
CREATE TABLE partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  logo_url TEXT NOT NULL,
  website TEXT,
  description TEXT,
  contact_email VARCHAR(255),
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_partners_active ON partners(active);
```

### 7. Posts Table

```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN ('VERSE', 'ANNOUNCEMENT', 'TESTIMONY', 'PRAYER_REQUEST', 'GENERAL')),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  publish_at TIMESTAMP WITH TIME ZONE,
  allow_comments BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_posts_author_id ON posts(author_id);
CREATE INDEX idx_posts_type ON posts(type);
CREATE INDEX idx_posts_published ON posts(is_published);
CREATE INDEX idx_posts_publish_at ON posts(publish_at);
```

### 8. Donations Table

```sql
CREATE TABLE donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  donor_name VARCHAR(255) NOT NULL,
  donor_email VARCHAR(255) NOT NULL,
  amount_cents BIGINT NOT NULL,
  currency VARCHAR(10) DEFAULT 'ZAR',
  provider VARCHAR(20) NOT NULL CHECK (provider IN ('STRIPE', 'PAYFAST', 'PAYPAL', 'OTHER')),
  provider_payment_id VARCHAR(255) NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('PENDING', 'SUCCEEDED', 'FAILED', 'REFUNDED')),
  metadata JSONB DEFAULT '{}',
  receipt_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_donations_user_id ON donations(user_id);
CREATE INDEX idx_donations_status ON donations(status);
CREATE INDEX idx_donations_created_at ON donations(created_at);
CREATE INDEX idx_donations_provider_payment_id ON donations(provider_payment_id);
```

### 9. Notifications Table

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  data JSONB DEFAULT '{}',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);
```

### 10. Resources Table

```sql
CREATE TABLE resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  type VARCHAR(100),
  visibility VARCHAR(20) DEFAULT 'PUBLIC' CHECK (visibility IN ('PUBLIC', 'MEMBERS', 'ADMINS')),
  created_by UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_resources_visibility ON resources(visibility);
CREATE INDEX idx_resources_created_by ON resources(created_by);
```

## Functions for Reference Number Generation

Create a function to auto-generate reference numbers:

```sql
CREATE OR REPLACE FUNCTION generate_reference_number()
RETURNS TRIGGER AS $$
DECLARE
  prefix TEXT;
  year_part TEXT;
  sequence_num INTEGER;
BEGIN
  IF NEW.reference_number IS NULL OR NEW.reference_number = '' THEN
    prefix := CASE 
      WHEN NEW.application_type = 'CLM_MEMBERSHIP' THEN 'CLM'
      WHEN NEW.application_type = 'BIBLE_SCHOOL' THEN 'BIBLESCHOOL'
      ELSE 'APP'
    END;
    
    year_part := TO_CHAR(NOW(), 'YYYY');
    
    -- Get the next sequence number for this year and type
    SELECT COALESCE(MAX(CAST(SUBSTRING(reference_number FROM '(\d+)$') AS INTEGER)), 0) + 1
    INTO sequence_num
    FROM applications
    WHERE application_type = NEW.application_type
      AND reference_number LIKE prefix || '-' || year_part || '-%';
    
    NEW.reference_number := prefix || '-' || year_part || '-' || LPAD(sequence_num::TEXT, 5, '0');
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_reference_number
BEFORE INSERT ON applications
FOR EACH ROW
EXECUTE FUNCTION generate_reference_number();
```

## Row Level Security (RLS) Policies

Enable RLS on sensitive tables and create policies:

```sql
-- Enable RLS
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Applications: Users can see their own, admins can see all
CREATE POLICY "Users can view own applications"
  ON applications FOR SELECT
  USING (auth.uid() = user_id OR auth.jwt() ->> 'role' IN ('ADMIN', 'MODERATOR'));

CREATE POLICY "Users can create own applications"
  ON applications FOR INSERT
  WITH CHECK (auth.uid() = user_id OR auth.uid() IS NULL);

-- Donations: Users can see their own, admins can see all
CREATE POLICY "Users can view own donations"
  ON donations FOR SELECT
  USING (auth.uid() = user_id OR auth.jwt() ->> 'role' IN ('ADMIN', 'MODERATOR'));

-- Notifications: Users can only see their own
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);
```

