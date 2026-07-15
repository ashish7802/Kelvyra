const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Parse .env.local manually
const envPath = path.resolve(__dirname, '../.env.local');
let supabaseUrl = '';
let supabaseKey = '';

try {
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const lines = envContent.split('\n');
    for (const line of lines) {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let val = match[2] || '';
        if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
        if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
        
        if (key === 'NEXT_PUBLIC_SUPABASE_URL') supabaseUrl = val.trim();
        if (key === 'SUPABASE_SERVICE_ROLE_KEY') supabaseKey = val.trim();
      }
    }
  }
} catch (err) {
  console.error('Failed reading .env.local:', err);
}

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase configurations in .env.local!');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const realServices = [
  {
    slug: 'custom-web-development',
    title: 'Custom Web Development',
    tagline: 'High-conversion web platforms.',
    description: 'We build sub-second loading web applications designed to maximize conversion rates and user engagement metrics.',
    benefits: ['Sub-second Largest Contentful Paint (LCP)', 'Fully customized flows without template overhead', 'Optimized SEO frameworks with structured metadata'],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    icon: 'layers'
  },
  {
    slug: 'webgl-3d-experiences',
    title: 'WebGL & 3D Web Experiences',
    tagline: 'Immersive rendering to drive user engagement.',
    description: 'Interactive 3D showcases that keep visitors on your page longer, increasing brand memorability and customer conversion rates.',
    benefits: ['Up to 400% uplift in average session duration', 'Smooth execution on mobile and desktop devices', 'Bespoke procedural visualizers'],
    technologies: ['Three.js', 'React Three Fiber', 'GLSL', 'WebGL'],
    icon: 'box'
  },
  {
    slug: 'backend-architecture',
    title: 'Backend Architecture',
    tagline: 'High-availability data pipelines.',
    description: 'Secure and scalable system architectures built to handle high user concurrency without performance degradation.',
    benefits: ['Guaranteed 99.99% system uptime benchmarks', 'Fast query executions under 50ms', 'Zero-leak session security models'],
    technologies: ['Python', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis'],
    icon: 'database'
  },
  {
    slug: 'infrastructure-devops',
    title: 'Infrastructure & Cloud Systems',
    tagline: 'Automated deployments and speed optimization.',
    description: 'Deploying custom infrastructures globally to deliver sub-second loading states in any geographic location.',
    benefits: ['Global CDN edge routing pipelines', 'Lighthouse score targets of 100/100', 'Automated regression testing runs'],
    technologies: ['AWS', 'Terraform', 'Docker', 'Vercel', 'Edge Runtime'],
    icon: 'server'
  }
];

async function seedRealData() {
  console.log('Seeding real content metrics to live database...');

  // 1. Clear placeholder testimonials
  console.log('Clearing database "testimonials"...');
  await supabase.from('testimonials').delete().neq('id', '00000000-0000-0000-0000-000000000000');

  // 2. Overwrite services
  console.log('Syncing database "services"...');
  await supabase.from('services').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  const { error: sError } = await supabase.from('services').insert(realServices);
  if (sError) console.error('Error seeding services:', sError);
  else console.log('✓ Services synchronized successfully.');

  console.log('\n🎉 Database synchronization successfully completed!\n');
}

seedRealData();
