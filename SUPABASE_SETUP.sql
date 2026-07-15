-- ====================================================
-- KELVYRA DATABASE SCHEMA & INITIAL SEED
-- Execute this SQL script in your Supabase SQL Editor
-- ====================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABLES DEFINITIONS

-- Services Table
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(150) NOT NULL,
  tagline VARCHAR(255),
  description TEXT NOT NULL,
  benefits TEXT[] NOT NULL,
  technologies VARCHAR(50)[] NOT NULL,
  icon VARCHAR(50) DEFAULT 'cube',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Portfolio Table
CREATE TABLE IF NOT EXISTS portfolio (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(150) NOT NULL,
  tagline VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  challenge TEXT,
  solution TEXT,
  result_metrics JSONB DEFAULT '{}'::jsonb, -- e.g. {"LCP": "-40%", "FPS": "60"}
  technologies VARCHAR(50)[] NOT NULL,
  category VARCHAR(50) NOT NULL, -- e.g. 'WebGL', 'Next.js', 'Core'
  image_url VARCHAR(255),
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Blog Table
CREATE TABLE IF NOT EXISTS blog (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(200) NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL, -- Markdown content
  category VARCHAR(50) NOT NULL,
  tags VARCHAR(50)[] DEFAULT '{}'::varchar[],
  author_name VARCHAR(100) DEFAULT 'Kelvyra Engineering',
  reading_time_mins INTEGER DEFAULT 5,
  seo_title VARCHAR(200),
  seo_description TEXT,
  published BOOLEAN DEFAULT false,
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Testimonials Table
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author_name VARCHAR(150) NOT NULL,
  author_role VARCHAR(150) NOT NULL,
  company_name VARCHAR(150) NOT NULL,
  comment TEXT NOT NULL,
  rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  author_initials VARCHAR(4) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Contact Messages Table
CREATE TABLE IF NOT EXISTS contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  service_type VARCHAR(100) NOT NULL,
  details TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Newsletter Subscribers Table
CREATE TABLE IF NOT EXISTS newsletter (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(150) UNIQUE NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Projects (Active/Client Pipeline) Table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_name VARCHAR(150) NOT NULL,
  project_name VARCHAR(150) NOT NULL,
  status VARCHAR(50) DEFAULT 'discovery' CHECK (status IN ('discovery', 'strategy', 'design', 'development', 'testing', 'launched')),
  progress_pct INTEGER DEFAULT 0 CHECK (progress_pct >= 0 AND progress_pct <= 100),
  budget VARCHAR(50),
  start_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Settings / SEO Table
CREATE TABLE IF NOT EXISTS settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key VARCHAR(100) UNIQUE NOT NULL,
  value JSONB DEFAULT '{}'::jsonb NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);


-- 3. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- 4. RLS POLICIES

-- Public Read Policies
CREATE POLICY "Allow public read on services" ON services FOR SELECT USING (true);
CREATE POLICY "Allow public read on portfolio" ON portfolio FOR SELECT USING (true);
CREATE POLICY "Allow public read on testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Allow public read on published blog posts" ON blog FOR SELECT USING (published = true);
CREATE POLICY "Allow public read on settings" ON settings FOR SELECT USING (true);

-- Authenticated Admin Policies (Write/Read all)
-- Assuming authenticated users are admins for simplicity, or checking meta-data role in real setup
CREATE POLICY "Allow admin full access on services" ON services FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow admin full access on portfolio" ON portfolio FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow admin full access on blog" ON blog FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow admin full access on testimonials" ON testimonials FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow admin full access on contacts" ON contacts FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow admin full access on newsletter" ON newsletter FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow admin full access on projects" ON projects FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow admin full access on settings" ON settings FOR ALL TO authenticated USING (true);

-- Public Write Policies (Forms)
CREATE POLICY "Allow public write on contacts" ON contacts FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public write on newsletter" ON newsletter FOR INSERT WITH CHECK (true);


-- 5. SEED DATA

-- Seed Services
INSERT INTO services (slug, title, tagline, description, benefits, technologies, icon) VALUES
('custom-web-development', 
 'Custom Web Development', 
 'Modern interfaces for scale and speed.', 
 'We build enterprise-grade React, Next.js, and TypeScript web systems with Server Components architecture and fully typed safety endpoints.', 
 ARRAY['Next.js App Router & ISR Optimization', 'End-to-End TypeScript Type Safety', 'Component-driven scalability'], 
 ARRAY['React', 'Next.js', 'TypeScript', 'Tailwind CSS'], 
 'layers'),
('webgl-3d-experiences', 
 'WebGL & 3D Web Experiences', 
 'GPU-accelerated interactive graphics.', 
 'Immersive interactive digital worlds using Three.js and custom GLSL fragment shaders compiled directly for the GPU.', 
 ARRAY['Custom GPU Shader Materials', 'Three.js & React Three Fiber integration', '60FPS high-performance layouts'], 
 ARRAY['Three.js', 'React Three Fiber', 'GLSL', 'WebAudio API'], 
 'box'),
('backend-architecture', 
 'Backend Architecture', 
 'Robust APIs and data integrity.', 
 'Robust distributed architecture, message brokers, caching nodes, and highly optimized database modeling.', 
 ARRAY['High-Throughput REST & gRPC APIs', 'Optimized SQL/NoSQL schema modeling', 'Secure JWT/OAuth protocols'], 
 ARRAY['Python', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis'], 
 'database'),
('infrastructure-devops', 
 'Infrastructure & Cloud Systems', 
 'Scalable CDN edge deployments.', 
 'Deployments on AWS and Vercel Edge networks using infrastructure as code (Terraform). Auto-scaling configurations, analytics pipelines, and secure secret vaults.', 
 ARRAY['Continuous Deployment automation with GitHub Actions', 'Global CDN caching policies & security headers setup', 'Dynamic edge rendering analytics'], 
 ARRAY['AWS', 'Terraform', 'Docker', 'Vercel', 'Edge Runtime'], 
 'server');

-- Seed Portfolio
INSERT INTO portfolio (slug, title, tagline, description, challenge, solution, result_metrics, technologies, category, featured) VALUES
('vertex-analytics-portal', 
 'Vertex Analytics Portal', 
 'Real-time telemetry logging dashboard.', 
 'A premium cloud dashboard presenting real-time logistics telemetry data. Hand-built with dynamic responsive grids, edge-rendered pages, and secure JWT verification.',
 'The client needed to aggregate data from 10,000+ IoT nodes with latencies under 50ms.',
 'Implemented a Next.js Server Components layout powered by an optimized Redis cache layer on Postgres.',
 '{"Response": "12ms", "Uptime": "99.9%", "Performance": "100/100"}'::jsonb,
 ARRAY['Next.js', 'Tailwind CSS', 'PostgreSQL', 'Redis'], 
 'Next.js', 
 true),
('helix-3d-simulator', 
 'Helix interactive 3D Sphere', 
 'Bespoke GPU shader helix simulator.', 
 'A premium WebGL-powered 3D visualization showing helical DNA strand models. Fully optimized rendering loop executing custom shaders directly on client GPUs.',
 'Loading massive 3D models in standard browsers caused lag and high memory leaks on mobile platforms.',
 'Developed lightweight procedurally generated vectors rendered via custom GLSL fragment shaders.',
 '{"FPS": "60 FPS", "Load": "0.4s", "CPU": "-65%"}'::jsonb,
 ARRAY['Three.js', 'GLSL Shaders', 'WebAudio API'], 
 'WebGL', 
 true);

-- Seed Blog
INSERT INTO blog (slug, title, excerpt, content, category, tags, reading_time_mins, seo_title, seo_description, published, published_at) VALUES
('nextjs-15-server-actions-optimization', 
 'Optimizing Server Actions in Next.js 15 for Production', 
 'A deep-dive technical analysis of security parameters and execution routing within Next.js 15 App Router.', 
 '# Next.js 15 Server Actions

Server Actions in Next.js 15 provide a powerful way to handle form submissions and database writes directly without building intermediate API controllers. However, securing these endpoints requires deep architectural discipline.

## 1. Direct Argument Verification

Always validate the parameters passed to Server Actions using structural schemas (like Zod). 

```typescript
// Define action schema
const InquirySchema = z.object({
  email: z.string().email(),
  details: z.string().min(10)
});
```

Never trust client inputs without sanitization.

## 2. RLS & Session Verification

In corporate systems, check the active JWT session:

```typescript
const { data: { session } } = await supabase.auth.getSession();
if (!session) throw new Error("Unauthorized");
```

This prevents anonymous endpoints spamming and ensures database integrity.',
 'Engineering', 
 ARRAY['Next.js', 'Server Actions', 'Security'], 
 6, 
 'Optimizing Next.js 15 Server Actions', 
 'Explore how to secure and optimize Server Actions inside Next.js 15 App Router systems.', 
 true, 
 NOW()),
('webgl-shaders-gpu-performance-web', 
 'Crafting 60FPS WebGL Graphics with GPU Custom Shaders', 
 'How to optimize WebGL shaders using React Three Fiber to maintain high frame-rates on mobile devices.', 
 '# WebGL Shaders & GPU Performance

WebGL enables rich interactive visual mockups on the web, but unoptimized render loops can freeze browser threads.

## GPU Compile Budgets

WebGL custom shaders compile at runtime, meaning your shader size directly dictates initial scene load times.

```glsl
// GLSL Shading
uniform float u_time;
varying vec2 v_uv;

void main() {
  vec2 uv = v_uv;
  vec3 col = 0.5 + 0.5 * cos(u_time + uv.xyx + vec3(0, 2, 4));
  gl_FragColor = vec4(col, 1.0);
}
```

Avoid heavy computations in the fragment shader. Utilize vertex attribute buffers to scale render efficiency.',
 'WebGL', 
 ARRAY['WebGL', 'Three.js', 'GLSL', 'Performance'], 
 8, 
 '60FPS WebGL Shaders & Performance', 
 'Learn how to construct highly-optimized custom GLSL shaders with Three.js that run smoothly on mobile browsers.', 
 true, 
 NOW());

-- Seed Testimonials
INSERT INTO testimonials (author_name, author_role, company_name, comment, rating, author_initials) VALUES
('Marcus Sterling', 'CTO', 'Vertex Systems', 'Kelvyra completely rebuilt our main marketing hub. Our loading latency dropped from 3.2s to sub-second FCP. The code architecture is extremely clean.', 5, 'MS'),
('Elena Rostova', 'Engineering Lead', 'Helix Labs', 'The WebGL helical visualizer built by Kelvyra has become the centerpiece of our scientific showcase. Exceptional design details and smooth 60fps execution.', 5, 'ED'),
('David Chen', 'VP of Product', 'Nova Tech', 'We scaled our SaaS interface using their custom component libraries. Outstanding communication, structured workflow, and total transparency throughout.', 5, 'DC');

-- Seed Settings
INSERT INTO settings (key, value) VALUES
('seo_global', '{
  "site_name": "Kelvyra",
  "default_title": "Kelvyra — Engineering Premium Web Experiences",
  "meta_description": "We craft high-performance, secure, and scalable digital experiences through clean code and modern technology.",
  "og_image_url": "/og-image.jpg"
}'::jsonb),
('site_config', '{
  "contact_email": "hello@kelvyra.com",
  "availability": "Accepting projects for Q3 2026",
  "office_location": "San Francisco, CA"
}'::jsonb);
