const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Import models
const User = require('./models/User');
const TeamMember = require('./models/TeamMember');
const Skill = require('./models/Skill');
const Project = require('./models/Project');
const Service = require('./models/Service');
const Testimonial = require('./models/Testimonial');
const Contact = require('./models/Contact');
const Setting = require('./models/Setting');

dotenv.config();

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/team_portfolio');
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await User.deleteMany();
    await TeamMember.deleteMany();
    await Skill.deleteMany();
    await Project.deleteMany();
    await Service.deleteMany();
    await Testimonial.deleteMany();
    await Contact.deleteMany();
    await Setting.deleteMany();
    console.log('Database cleared.');

    // 1. Create Admin User
    const adminUser = new User({
      email: 'admin@team.com',
      password: 'adminpassword', // Will be hashed by userSchema pre-save hook
      role: 'admin'
    });
    await adminUser.save();
    console.log('Admin user seeded: admin@team.com / adminpassword');

    // 2. Create Global Settings
    const defaultSettings = await Setting.create({
      teamName: 'ApexDevs Studio',
      teamTagline: 'Engineering Premium Solutions for Digital Pioneers',
      heroIntroduction: 'We are a trio of elite freelance software engineers and UI/UX designers specialized in high-performance MERN applications, AI-driven automation, and secure enterprise database integrations.',
      contactEmail: 'hello@apexdevs.com',
      contactPhone: '+1 (415) 555-0142',
      contactLocation: 'San Francisco, CA & Worldwide Remote',
      companyProfileUrl: '#',
      socialLinks: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        twitter: 'https://twitter.com'
      }
    });
    console.log('Global settings seeded.');

    // 3. Create Team Members
    const members = [
      {
        name: 'Alex Rivera',
        designation: 'Lead Full-Stack Architect',
        bio: 'Senior Software Engineer with 8+ years of experience specializing in Node.js backend systems, microservices, and React application structure.',
        experience: '8+ Years',
        location: 'Austin, TX',
        skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Docker', 'REST APIs', 'Cloud (Render/Vercel)'],
        techStack: ['React', 'Node', 'Express', 'MongoDB', 'Docker', 'Git', 'Vercel'],
        socialLinks: {
          linkedin: 'https://linkedin.com/in/alex-rivera',
          github: 'https://github.com/alex-rivera',
          email: 'alex@apexdevs.com'
        },
        resumeUrl: '#',
        imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
        order: 1
      },
      {
        name: 'Jessica Chen',
        designation: 'UI/UX Designer & Frontend Engineer',
        bio: 'Creative frontend developer focused on building interactive, animated, responsive web interfaces with custom Framer Motion transitions and premium SaaS layouts.',
        experience: '6 Years',
        location: 'Los Angeles, CA',
        skills: ['Tailwind CSS', 'Framer Motion', 'React.js', 'Material UI', 'HTML/CSS/JS', 'Figma Design', 'Responsive Development'],
        techStack: ['React', 'Tailwind', 'JavaScript', 'HTML', 'CSS', 'GitHub', 'Netlify'],
        socialLinks: {
          linkedin: 'https://linkedin.com/in/jessica-chen',
          github: 'https://github.com/jessica-chen',
          email: 'jessica@apexdevs.com'
        },
        resumeUrl: '#',
        imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
        order: 2
      },
      {
        name: 'Marcus Vance',
        designation: 'Backend & AI Integration Engineer',
        bio: 'Core system engineer focused on SQL/PLSQL optimizations, enterprise databases (Oracle/MySQL), custom OpenAI/Gemini AI integrations, and background automation scripts.',
        experience: '7 Years',
        location: 'Chicago, IL',
        skills: ['Java', 'Python', 'Oracle SQL & PL/SQL', 'Gemini & OpenAI API', 'Docker/Linux', 'APIs & JWT Auth', 'ETL/PySpark'],
        techStack: ['Node', 'Express', 'Python', 'Oracle', 'MySQL', 'Gemini', 'Postman'],
        socialLinks: {
          linkedin: 'https://linkedin.com/in/marcus-vance',
          github: 'https://github.com/marcus-vance',
          email: 'marcus@apexdevs.com'
        },
        resumeUrl: '#',
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
        order: 3
      }
    ];
    await TeamMember.create(members);
    console.log('Team members seeded.');

    // 4. Create Skills
    const skills = [
      // Backend
      { name: 'Node.js', category: 'Backend', percentage: 92, level: 'Expert' },
      { name: 'Express.js', category: 'Backend', percentage: 95, level: 'Expert' },
      { name: 'Java', category: 'Backend', percentage: 78, level: 'Intermediate' },
      { name: 'Python', category: 'Backend', percentage: 85, level: 'Advanced' },
      { name: 'REST APIs', category: 'Backend', percentage: 96, level: 'Expert' },
      { name: 'JWT Authentication', category: 'Backend', percentage: 92, level: 'Expert' },
      
      // Frontend
      { name: 'React.js', category: 'Frontend', percentage: 95, level: 'Expert' },
      { name: 'JavaScript (ES6+)', category: 'Frontend', percentage: 92, level: 'Expert' },
      { name: 'Tailwind CSS', category: 'Frontend', percentage: 98, level: 'Expert' },
      { name: 'Material UI', category: 'Frontend', percentage: 85, level: 'Advanced' },
      { name: 'HTML & CSS', category: 'Frontend', percentage: 98, level: 'Expert' },
      
      // Database
      { name: 'MongoDB', category: 'Database', percentage: 90, level: 'Expert' },
      { name: 'Oracle SQL & PL/SQL', category: 'Database', percentage: 88, level: 'Advanced' },
      { name: 'MySQL / PostgreSQL', category: 'Database', percentage: 85, level: 'Advanced' },
      
      // Version Control
      { name: 'Git', category: 'Version Control', percentage: 94, level: 'Expert' },
      { name: 'GitHub', category: 'Version Control', percentage: 90, level: 'Expert' },
      
      // Cloud
      { name: 'Vercel / Netlify', category: 'Cloud', percentage: 92, level: 'Expert' },
      { name: 'Render / Heroku', category: 'Cloud', percentage: 85, level: 'Advanced' },
      
      // AI
      { name: 'Google Gemini API', category: 'AI', percentage: 88, level: 'Advanced' },
      { name: 'OpenAI API Integration', category: 'AI', percentage: 90, level: 'Expert' },
      { name: 'AI Chatbots', category: 'AI', percentage: 85, level: 'Advanced' },
      { name: 'Prompt Engineering', category: 'AI', percentage: 90, level: 'Expert' },
      
      // Others
      { name: 'Docker', category: 'Others', percentage: 80, level: 'Advanced' },
      { name: 'Linux OS', category: 'Others', percentage: 75, level: 'Intermediate' },
      { name: 'Postman', category: 'Others', percentage: 95, level: 'Expert' },
      { name: 'PySpark & ETL', category: 'Others', percentage: 70, level: 'Intermediate' }
    ];
    await Skill.create(skills);
    console.log('Skills seeded.');

    // 5. Create Services
    const services = [
      {
        title: 'Full Stack Web Development',
        description: 'End-to-end web apps using React.js for modern interactive UIs and Node/Express for lightning-fast backends.',
        icon: 'FaCode',
        category: 'Development',
        order: 1
      },
      {
        title: 'Backend & API Development',
        description: 'Robust RESTful API architectures, JWT authorization setups, microservices, and secure system communication layers.',
        icon: 'FaServer',
        category: 'Development',
        order: 2
      },
      {
        title: 'Database & SQL Optimization',
        description: 'Database architecture designs, indexing strategies, complex Oracle PL/SQL stored procedures, and MySQL query tuning.',
        icon: 'FaDatabase',
        category: 'Database',
        order: 3
      },
      {
        title: 'AI Integration & Chatbots',
        description: 'Enriching platforms with OpenAI, Google Gemini, Retrieval-Augmented Generation (RAG), and tailored chatbot assistants.',
        icon: 'FaBrain',
        category: 'AI Solutions',
        order: 4
      },
      {
        title: 'Custom SaaS & Dashboards',
        description: 'Creating customized ERP, HRMS, CRM, and Hospital management administrative portals with live statistics and tables.',
        icon: 'FaChartBar',
        category: 'Development',
        order: 5
      },
      {
        title: 'Consultation & Code Review',
        description: 'Evaluating codebase quality, refactoring recommendations, dockerization setups, and system scaling architectures.',
        icon: 'FaLaptopCode',
        category: 'Consulting',
        order: 6
      }
    ];
    await Service.create(services);
    console.log('Services seeded.');

    // 6. Create Projects
    const projects = [
      {
        title: 'SaaS CRM Dashboard',
        description: 'A premium client management platform containing interactive widgets, statistical charts, client lists, and multi-tenant authentication.',
        category: 'Web Development',
        technologyStack: ['React', 'Node', 'Express', 'MongoDB', 'Tailwind', 'Material UI'],
        features: [
          'Live statistics charts using Chart.js',
          'JWT user sessions & cookie validation',
          'Roles and permissions manager (Admin, Editor, Viewer)',
          'CSV and PDF report exporter'
        ],
        images: [
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
        ],
        githubLink: 'https://github.com/apexdevs/crm-dashboard',
        liveDemo: 'https://crm-demo.apexdevs.com',
        clientName: 'Nexus Global Inc.',
        duration: '3 Months',
        role: 'Alex Rivera (Lead Architect) & Jessica Chen (UI Designer)',
        status: 'Completed'
      },
      {
        title: 'AI Customer Support Hub',
        description: 'An AI-driven automated client desk system integrated with Google Gemini API to analyze tickets, auto-reply, and catalog support query sentiments.',
        category: 'AI Solutions',
        technologyStack: ['React', 'Node', 'Express', 'MongoDB', 'Gemini', 'Tailwind'],
        features: [
          'Intelligent auto-reply based on custom prompt contexts',
          'Ticket category auto-classification using AI algorithms',
          'Sentiment analysis score graphs',
          'Slack notification webhook triggers'
        ],
        images: [
          'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&q=80&w=800'
        ],
        githubLink: 'https://github.com/apexdevs/ai-support-hub',
        liveDemo: 'https://ai-desk.apexdevs.com',
        clientName: 'SaaSify Platforms',
        duration: '2.5 Months',
        role: 'Marcus Vance (AI Lead) & Alex Rivera (Full-Stack Integrator)',
        status: 'Completed'
      },
      {
        title: 'Oracle Database Migration & Analytics',
        description: 'High-volume transaction tracking engine involving migration of legacy data into optimized PostgreSQL & Oracle schemas with high-performing stored procedures.',
        category: 'Database Systems',
        technologyStack: ['Oracle', 'PL/SQL', 'Docker', 'Python', 'Node'],
        features: [
          'Over 2 million raw transactions parsed and loaded',
          'Optimized PL/SQL stored procedures, reducing report generation time by 60%',
          'Robust transaction logging & error trigger mechanisms',
          'Python background ETL analytics engine'
        ],
        images: [
          'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800'
        ],
        githubLink: 'https://github.com/apexdevs/oracle-etl-system',
        liveDemo: '',
        clientName: 'Vanguard Mutual Funds',
        duration: '4 Months',
        role: 'Marcus Vance (Database Administrator & Backend Engineer)',
        status: 'Completed'
      },
      {
        title: 'Premium E-Commerce Platform',
        description: 'An interactive, animated glassmorphism web storefront complete with shopping cart mechanics, Stripe API, and responsive order tracking pages.',
        category: 'Web Development',
        technologyStack: ['React', 'Node', 'Express', 'MongoDB', 'Tailwind', 'Framer Motion'],
        features: [
          'Smooth scroll, fade, and zoom layout animations via Framer Motion',
          'Secure payment processing with Stripe custom hooks',
          'Admin control portal to manage product inventory',
          'Instant client notifications using socket streams'
        ],
        images: [
          'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800'
        ],
        githubLink: 'https://github.com/apexdevs/glass-ecommerce',
        liveDemo: 'https://glass-shop.apexdevs.com',
        clientName: 'Vibe Retail LLC',
        duration: '3 Months',
        role: 'Jessica Chen (Frontend Lead) & Alex Rivera (Backend Developer)',
        status: 'Completed'
      }
    ];
    await Project.create(projects);
    console.log('Projects seeded.');

    // 7. Create Testimonials
    const testimonials = [
      {
        name: 'Sarah Jenkins',
        company: 'Nexus Global Inc.',
        review: 'The CRM Dashboard designed by ApexDevs transformed our operations. Their MERN stack architecture is incredibly fast, and their attention to modern styling makes the platform a joy to use every day.',
        rating: 5,
        clientPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
      },
      {
        name: 'Daniel Kojo',
        company: 'SaaSify Platforms',
        review: 'Integrating the Google Gemini API into our ticketing flow was a complex challenge, but Marcus and Alex handled it flawlessly. Automated replies are highly contextual, saving our team 30+ hours weekly.',
        rating: 5,
        clientPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
      },
      {
        name: 'Elena Rostova',
        company: 'Vibe Retail LLC',
        review: 'Jessica has a marvelous eye for animations. Our online boutique shop looks sleek, performs brilliantly on mobile, and the glassmorphism aesthetic has received countless compliments from our customers.',
        rating: 5,
        clientPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
      }
    ];
    await Testimonial.create(testimonials);
    console.log('Testimonials seeded.');

    // 8. Create Contact Message Example
    await Contact.create({
      name: 'Client Inbound',
      email: 'prospect@newbiz.com',
      phone: '+1 (555) 123-4567',
      company: 'Future Enterprise',
      message: 'Hello, we would like to hire you for a custom ERP development project using MongoDB and React. Please call us!',
      status: 'unread'
    });
    console.log('Sample contact message seeded.');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
