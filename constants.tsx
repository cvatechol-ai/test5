
import { Service, Project, Testimonial, PricingPlan, ProcessStep, FAQItem, Industry, TeamMember, BlogPost, ClientLogo, Milestone } from './types';

export const TECH_STACK = [
  { name: 'HTML5', icon: '🌐', color: '#E34F26', category: 'frontend' },
  { name: 'CSS3', icon: '🎨', color: '#1572B6', category: 'frontend' },
  { name: 'JavaScript', icon: '📜', color: '#F7DF1E', category: 'frontend' },
  { name: 'React', icon: '⚛️', color: '#61DAFB', category: 'frontend' },
  { name: 'TypeScript', icon: 'TS', color: '#3178C6', category: 'frontend' },
  { name: 'Node.js', icon: 'JS', color: '#339933', category: 'backend' },
  { name: 'Python', icon: '🐍', color: '#3776AB', category: 'ai' },
  { name: 'Next.js', icon: 'N', color: '#FFFFFF', category: 'frontend' },
  { name: 'Tailwind', icon: '🌊', color: '#06B6D4', category: 'frontend' },
  { name: 'Three.js', icon: '3D', color: '#FFFFFF', category: 'frontend' },
  { name: 'PostgreSQL', icon: '🐘', color: '#336791', category: 'database' },
  { name: 'MongoDB', icon: '🍃', color: '#47A248', category: 'database' },
  { name: 'AWS', icon: '☁️', color: '#FF9900', category: 'devops' },
  { name: 'Docker', icon: '🐳', color: '#2496ED', category: 'devops' },
  { name: 'Flutter', icon: '💙', color: '#02569B', category: 'mobile' },
  { name: 'TensorFlow', icon: '🧠', color: '#FF6F00', category: 'ai' },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    icon: '🎨',
    title: 'Visual Identity',
    description: 'We craft immersive brand experiences through avant-garde design and psychological design principles.',
    features: ['Logo Evolution', 'Design Systems', 'Motion Branding', 'UI/UX Ecosystems'],
    priceRange: '₹15,000 - ₹45,000'
  },
  {
    id: '2',
    icon: '⚛️',
    title: 'Web Engineering',
    description: 'Architecting high-performance, SEO-centric digital engines using the latest web standards and frameworks.',
    features: ['Next.js / React', 'Three.js Visuals', 'headless CMS', 'Web3 Integration'],
    priceRange: '₹30,000 - ₹90,000'
  },
  {
    id: '3',
    icon: '🧬',
    title: 'App Development',
    description: 'Engineering native-feel cross-platform mobile experiences that live at the intersection of utility and beauty.',
    features: ['Flutter Mastery', 'React Native', 'Swift/Kotlin', 'Cloud Architecture'],
    priceRange: '₹60,000 - ₹2,50,000'
  },
  {
    id: '4',
    icon: '🤖',
    title: 'AI Solutions',
    description: 'Harnessing cutting-edge machine learning and neural networks to supercharge your business intelligence.',
    features: ['Custom ML Models', 'NLP Integration', 'Computer Vision', 'Predictive Analytics'],
    priceRange: '₹80,000 - ₹3,00,000'
  },
  {
    id: '5',
    icon: '🔐',
    title: 'Cybersecurity',
    description: 'Enterprise-grade security audits, penetration testing, and compliance frameworks for digital resilience.',
    features: ['Security Audits', 'Penetration Testing', 'SOC-2 Compliance', 'DDoS Protection'],
    priceRange: '₹40,000 - ₹1,50,000'
  },
  {
    id: '6',
    icon: '☁️',
    title: 'Cloud Architecture',
    description: 'Designing scalable, fault-tolerant cloud infrastructures that handle millions of requests seamlessly.',
    features: ['AWS/GCP/Azure', 'Kubernetes', 'CI/CD Pipelines', 'Auto-scaling'],
    priceRange: '₹50,000 - ₹2,00,000'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nexus Real Estate',
    category: 'web',
    description: 'A revolutionary property portal with AI-driven valuation algorithms.',
    longDescription: 'Nexus is a high-performance real estate ecosystem that utilizes custom neural networks to provide real-time property valuation. The platform features an immersive 3D walkthrough engine built on Three.js, allowing prospective buyers to explore properties from anywhere in the world. Engineered for speed and massive data throughput.',
    image: 'https://images.unsplash.com/photo-1460472178825-e5240623abe5?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'PostgreSQL', 'Three.js'],
    results: [
      { metric: 'User Engagement', value: '+340%' },
      { metric: 'Conversion Rate', value: '+180%' },
      { metric: 'Load Time', value: '0.8s' }
    ]
  },
  {
    id: '2',
    title: 'Aura Fintech',
    category: 'dev',
    description: 'Next-generation banking dashboard with complex data visualization.',
    longDescription: 'Aura redefines personal finance with a focus on data transparency. We built a high-frequency data processing layer that syncs thousands of transactions per second. The UI focuses on military-grade security patterns and a "command-center" aesthetic, giving users absolute control over their digital assets.',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=800',
    tags: ['Vue.js', 'Web3', 'Node.js'],
    results: [
      { metric: 'Transaction Speed', value: '10K/s' },
      { metric: 'Security Score', value: 'A+' },
      { metric: 'User Satisfaction', value: '98%' }
    ]
  },
  {
    id: '3',
    title: 'Pulse Health',
    category: 'mobile',
    description: 'Comprehensive fitness ecosystem utilizing wearable data for predictive health insights.',
    longDescription: 'Pulse is an end-to-end health monitoring solution. It integrates with major wearable devices via custom APIs to collect biometric data. Our proprietary ML models then analyze this data to predict potential health risks and offer personalized wellness routines. The app features a sleek, dark-mode interface optimized for high-intensity tracking.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    tags: ['Flutter', 'Firebase', 'Analytics'],
    results: [
      { metric: 'Daily Active Users', value: '50K+' },
      { metric: 'App Store Rating', value: '4.9' },
      { metric: 'Data Accuracy', value: '99.2%' }
    ]
  },
  {
    id: '4',
    title: 'Vanguard Identity',
    category: 'branding',
    description: 'A futuristic rebrand for a security firm focusing on cyber-resilience.',
    longDescription: 'Vanguard required an identity that felt both impenetrable and cutting-edge. We developed a generative logo system that evolves based on real-time security data, paired with a high-contrast color palette of "obsidian" and "neon-pulse". The branding package includes full motion assets and a digital-first design manual.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    tags: ['Branding', 'Motion', 'Identity'],
    results: [
      { metric: 'Brand Recognition', value: '+250%' },
      { metric: 'Client Acquisition', value: '+120%' },
      { metric: 'NPS Score', value: '82' }
    ]
  },
  {
    id: '5',
    title: 'Lumina Dashboard',
    category: 'uiux',
    description: 'A glassmorphic administrative interface for smart-city management.',
    longDescription: 'Lumina is an exercise in complex information hierarchy. We designed a dashboard that aggregates data from thousands of IoT sensors across a city grid. Using advanced glassmorphism and depth-mapping UI techniques, we reduced user cognitive load while maintaining a futuristic, high-fidelity aesthetic.',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800',
    tags: ['UI/UX', 'Figma', 'Prototyping'],
    results: [
      { metric: 'Task Completion', value: '+65%' },
      { metric: 'User Errors', value: '-80%' },
      { metric: 'Efficiency', value: '+200%' }
    ]
  },
  {
    id: '6',
    title: 'Quantum Commerce',
    category: 'web',
    description: 'High-performance e-commerce platform handling 100K+ daily orders.',
    longDescription: 'Quantum Commerce is built for scale. The headless architecture supports millions of SKUs with sub-second search. We implemented AI-powered recommendations, dynamic pricing, and a checkout flow optimized through extensive A/B testing.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800',
    tags: ['Next.js', 'Stripe', 'Redis'],
    results: [
      { metric: 'Daily Orders', value: '100K+' },
      { metric: 'Cart Abandonment', value: '-45%' },
      { metric: 'Revenue Growth', value: '+320%' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Rajesh Kumar',
    role: 'CEO, Quantum Startups',
    company: 'Quantum Startups',
    content: 'The level of sophistication TechOl brings to the table is unmatched. They dont just build websites; they build digital legacies.',
    avatar: 'RK',
    rating: 5
  },
  {
    id: '2',
    author: 'Elena Vance',
    role: 'CMO, Global Reach',
    company: 'Global Reach',
    content: 'Vihaans vision for design is prophetic. The UI they delivered increased our conversion rate by over 200%.',
    avatar: 'EV',
    rating: 5
  },
  {
    id: '3',
    author: 'Arjun Mehta',
    role: 'CTO, FinStack Labs',
    company: 'FinStack Labs',
    content: 'Their engineering depth is extraordinary. The API architecture they built handles 10K req/s without breaking a sweat. Zero downtime since launch.',
    avatar: 'AM',
    rating: 5
  },
  {
    id: '4',
    author: 'Priya Sharma',
    role: 'Founder, NovaBrand Studio',
    company: 'NovaBrand Studio',
    content: 'TechOl transformed our outdated site into a cinematic experience. Our bounce rate dropped 60% and session time tripled in the first month.',
    avatar: 'PS',
    rating: 5
  },
  {
    id: '5',
    author: 'Daniel Chen',
    role: 'VP Engineering, CloudSync',
    company: 'CloudSync',
    content: 'Working with TechOl felt like having a SWAT team for code. Precision, speed, and an obsessive attention to detail that is rare in this industry.',
    avatar: 'DC',
    rating: 5
  },
  {
    id: '6',
    author: 'Sarah Mitchell',
    role: 'Product Director, Nexus AI',
    company: 'Nexus AI',
    content: 'From concept to launch in 6 weeks. The team delivered a product that exceeded every expectation. Our investors were blown away.',
    avatar: 'SM',
    rating: 5
  }
];

export const INDUSTRIES: Industry[] = [
  { name: 'FinTech', icon: '💳', projects: 24, description: 'High-security banking dashboards, payment gateways, and real-time trading platforms.' },
  { name: 'HealthTech', icon: '🧬', projects: 18, description: 'HIPAA-compliant patient portals, telemedicine solutions, and wearable integrations.' },
  { name: 'E-Commerce', icon: '🛒', projects: 32, description: 'Scalable storefronts, inventory management systems, and AI-driven recommendation engines.' },
  { name: 'EdTech', icon: '📚', projects: 15, description: 'Interactive learning platforms, LMS architectures, and gamified course interfaces.' },
  { name: 'Real Estate', icon: '🏗️', projects: 12, description: '3D virtual tours, AI property valuation, and geospatial mapping applications.' },
  { name: 'SaaS', icon: '☁️', projects: 28, description: 'Multi-tenant architectures, subscription billing, and enterprise-grade admin panels.' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: '1',
    number: '01',
    title: 'Deep Discovery',
    description: 'We dive deep into your brand DNA, market positioning, and target demographics to find the unique "why" behind your project.',
    icon: '🔍'
  },
  {
    id: '2',
    number: '02',
    title: 'Strategic Blueprint',
    description: 'Architecture before aesthetics. We map out every user flow, data structure, and technical requirement.',
    icon: '📐'
  },
  {
    id: '3',
    number: '03',
    title: 'Craft & Code',
    description: 'Our development phase combines pixel-perfect design with robust, high-performance engineering.',
    icon: '🛠️'
  },
  {
    id: '4',
    number: '04',
    title: 'Rigorous Polishing',
    description: 'Quality assurance at every breakpoint. We ensure your digital product is bulletproof before launch.',
    icon: '✨'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What makes TechOl different from other agencies?",
    answer: "We blend deep technical engineering with high-concept design. Most agencies focus on one; we master both to create digital products that are as fast as they are beautiful.",
    category: 'process'
  },
  {
    question: "How long does a typical web project take?",
    answer: "A standard high-end website usually takes 4-8 weeks from discovery to deployment, depending on complexity and integrations.",
    category: 'process'
  },
  {
    question: "Do you offer post-launch support?",
    answer: "Absolutely. We view our clients as long-term partners and offer dedicated maintenance and scaling packages.",
    category: 'technical'
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept UPI, bank transfers, and international wire transfers. We offer a 40-30-30 milestone-based payment structure: 40% upfront, 30% at mid-development, and 30% on delivery.",
    category: 'billing'
  },
  {
    question: "Can I request revisions during development?",
    answer: "Yes! All our plans include unlimited revisions during the active development phase. We believe in iterating until you're 100% satisfied with the result.",
    category: 'process'
  },
  {
    question: "What technologies do you primarily use?",
    answer: "Our core stack includes React, Next.js, TypeScript, Node.js, and Python for AI/ML. For mobile, we use Flutter and React Native. We also work with Three.js for 3D, Firebase/Supabase for backends, and AWS/GCP for cloud infrastructure.",
    category: 'technical'
  },
  {
    question: "Do you sign NDAs?",
    answer: "Yes. We sign NDAs before every project discovery session. Your ideas and intellectual property are always protected under full legal agreements.",
    category: 'legal'
  },
  {
    question: "Do you provide hosting and domain services?",
    answer: "We can assist with hosting setup on Vercel, AWS, or GCP and domain procurement. While hosting costs are separate, we ensure your deployment pipeline is optimized for cost and performance.",
    category: 'technical'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Essence',
    price: '15,000',
    monthlyPrice: '1,500',
    description: 'Ideal for establishing a professional digital footprint.',
    features: ['5 Pages Design', 'SEO Foundation', 'Mobile Optimized', 'Contact Form', 'Basic Animations', '1 Month Support']
  },
  {
    id: 'pro',
    name: 'Ascent',
    price: '35,000',
    monthlyPrice: '3,500',
    description: 'The standard for high-growth modern businesses.',
    features: ['12 Pages Design', 'Advanced Animations', 'CMS Integration', 'Analytics Dashboard', 'API Integrations', '3 Months Support'],
    featured: true
  },
  {
    id: 'enterprise',
    name: 'Infinite',
    price: '95,000',
    monthlyPrice: '9,500',
    description: 'Fully custom enterprise-grade digital ecosystems.',
    features: ['Unlimited Pages', 'Custom API Architecture', 'E-commerce Engine', 'AI Features', 'Dedicated PM', 'Priority 24/7 Support']
  }
];

// New data for enhanced features

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Vihaan Sankhla',
    role: 'Founder & Lead Architect',
    bio: 'Full-stack polymath with a decade of experience building high-performance digital systems. Obsessed with the intersection of design and engineering.',
    skills: ['System Design', 'React', 'Python', 'AI/ML', 'Leadership'],
    social: {
      linkedin: 'https://linkedin.com/in/vihaansankhla',
      twitter: 'https://twitter.com/vihaansankhla',
      github: 'https://github.com/vihaansankhla',
      email: 'vihaan@techol.in'
    }
  },
  {
    id: '2',
    name: 'Aanya Patel',
    role: 'Creative Director',
    bio: 'Award-winning designer with a passion for creating immersive digital experiences that push the boundaries of web aesthetics.',
    skills: ['UI/UX', 'Motion Design', 'Figma', 'Branding', 'Art Direction'],
    social: {
      linkedin: 'https://linkedin.com/in/aanyapatel',
      twitter: 'https://twitter.com/aanyapatel'
    }
  },
  {
    id: '3',
    name: 'Rohan Mehta',
    role: 'Lead Engineer',
    bio: 'Backend wizard specializing in distributed systems and cloud architecture. Former tech lead at Fortune 500 companies.',
    skills: ['Node.js', 'AWS', 'Kubernetes', 'PostgreSQL', 'System Design'],
    social: {
      github: 'https://github.com/rohanmehta',
      linkedin: 'https://linkedin.com/in/rohanmehta'
    }
  },
  {
    id: '4',
    name: 'Maya Singh',
    role: 'AI/ML Specialist',
    bio: 'Machine learning researcher focused on practical AI applications. PhD in Computational Intelligence from IIT Delhi.',
    skills: ['TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'Data Science'],
    social: {
      linkedin: 'https://linkedin.com/in/mayasingh',
      github: 'https://github.com/mayasingh'
    }
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Web Development: What 2026 Holds',
    excerpt: 'Exploring emerging trends in web development including AI-powered coding, edge computing, and the evolution of JavaScript frameworks.',
    category: 'Engineering',
    date: 'March 25, 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    slug: 'future-of-web-development-2026',
    featured: true,
    author: 'Vihaan Sankhla',
    tags: ['Web Development', 'AI', 'JavaScript']
  },
  {
    id: '2',
    title: 'Building Performant React Applications at Scale',
    excerpt: 'Deep dive into optimization techniques, code splitting strategies, and architectural patterns for large React codebases.',
    category: 'Technical',
    date: 'March 20, 2026',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    slug: 'building-performant-react-applications',
    author: 'Rohan Mehta',
    tags: ['React', 'Performance', 'Architecture']
  },
  {
    id: '3',
    title: 'Design Systems That Scale: A Practical Guide',
    excerpt: 'How to build and maintain design systems that grow with your product while ensuring consistency across platforms.',
    category: 'Design',
    date: 'March 15, 2026',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    slug: 'design-systems-that-scale',
    author: 'Aanya Patel',
    tags: ['Design Systems', 'UI/UX', 'Figma']
  }
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Quantum', icon: '⚡' },
  { name: 'NovaTech', icon: '🌟' },
  { name: 'CloudSync', icon: '☁️' },
  { name: 'FinStack', icon: '💳' },
  { name: 'Nexus AI', icon: '🤖' },
  { name: 'DataPulse', icon: '📊' },
  { name: 'CyberShield', icon: '🛡️' },
  { name: 'Velocity', icon: '🚀' },
  { name: 'Prism Labs', icon: '🔮' },
  { name: 'MetaFlow', icon: '🌊' }
];

export const MILESTONES: Milestone[] = [
  {
    year: '2022',
    title: 'Genesis',
    description: 'TechOl Studio was founded with a vision to bridge the gap between design and engineering.',
    icon: '🚀'
  },
  {
    year: '2023',
    title: 'First 50 Projects',
    description: 'Reached our first major milestone, delivering 50+ successful projects across 4 industries.',
    icon: '🎯'
  },
  {
    year: '2024',
    title: 'AI Integration',
    description: 'Launched our AI solutions division, helping businesses leverage machine learning.',
    icon: '🤖'
  },
  {
    year: '2025',
    title: '100+ Projects',
    description: 'Crossed 100 delivered projects with a 98% client satisfaction rate.',
    icon: '💯'
  },
  {
    year: '2026',
    title: 'Global Expansion',
    description: 'Extended operations to serve clients across 12 countries with a growing team.',
    icon: '🌍'
  }
];
