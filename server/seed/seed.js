import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { connectDB } from '../config/db.js';

import Admin from '../models/Admin.js';
import Profile from '../models/Profile.js';
import Resume from '../models/Resume.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Education from '../models/Education.js';
import Experience from '../models/Experience.js';
import Achievement from '../models/Achievement.js';
import Certificate from '../models/Certificate.js';
import Settings from '../models/Settings.js';
import { syncLegacyPortfolio } from './legacyPortfolioSync.js';

const seed = async () => {
  if (!env.seedAdmin.password) {
    throw new Error('ADMIN_PASSWORD must be set before seeding the database.');
  }

  await connectDB();

  await Promise.all([
    Admin.deleteMany({}),
    Profile.deleteMany({}),
    Resume.deleteMany({}),
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Education.deleteMany({}),
    Experience.deleteMany({}),
    Achievement.deleteMany({}),
    Certificate.deleteMany({}),
    Settings.deleteMany({}),
  ]);

  const passwordHash = await bcrypt.hash(env.seedAdmin.password, 12);
  await Admin.create({
    name: 'Ruchit Solanki',
    email: env.seedAdmin.email,
    passwordHash,
    twoFactorEnabled: false,
  });

  await Profile.create({
    name: 'Ruchit Solanki',
    roleTitle: 'M.Sc. IT Student & Full-Stack Developer (MERN)',
    typingRoles: [
      'Full-Stack Developer',
      'MERN Stack Engineer',
      'M.Sc. IT @ Dhirubhai Ambani University',
      'Cyber Security Enthusiast',
      'Problem Solver',
    ],
    shortPitch:
      'Building scalable MERN web apps, cross-platform Electron tools, and ML-backed systems with a strong foundation in DSA and cyber security.',
    bio: 'Detail-oriented Software Developer and M.Sc. IT student at Dhirubhai Ambani University (Gandhinagar). Experienced in full-stack web application development with React.js, Node.js, Express.js, and MongoDB, as well as cross-platform desktop apps with Electron and Python ML pipelines. Active member of the CINS Cyber Security Club at DAU.',
    email: 'ruchitsolanki08@gmail.com',
    phone: '+91 99784 69471',
    location: 'Gandhinagar / Ahmedabad, Gujarat, India',
    availabilityText: 'Open to Software Engineering Internships & Full-Stack Roles',
    socialLinks: {
      linkedin: 'https://www.linkedin.com/in/rruchit/',
      github: 'https://github.com/RRUCHIT',
      website: 'https://ruchit.kesug.com',
      tryhackme: '',
      twitter: '',
    },
    stats: {
      projectsCount: 11,
      hackathonsCount: 4,
      technologiesCount: 22,
    },
  });

  await Resume.insertMany([
    {
      label: 'Full-Stack Developer Resume',
      slug: 'ruchit-fullstack-resume',
      fileUrl: '/resumes/Ruchit_Resume.pdf',
      fileName: 'Ruchit Resume.pdf',
      isPrimary: true,
      isVisible: true,
      order: 0,
    },
    {
      label: 'DAU Campus Resume (M.Sc. IT)',
      slug: 'ruchit-dau-resume',
      fileUrl: '/resumes/Ruchit_Resume_DAU.pdf',
      fileName: 'Ruchit_Resume_DAU.pdf',
      isPrimary: false,
      isVisible: true,
      order: 1,
    },
  ]);

  await Education.insertMany([
    {
      institution: 'Dhirubhai Ambani University (DAU)',
      degree: 'Master of Science in Information Technology (M.Sc. IT)',
      field: 'Information Technology',
      location: 'Gandhinagar, Gujarat',
      startDate: 'June 2026',
      endDate: 'June 2028 (Expected)',
      grade: 'Pursuing',
      description: 'Focusing on full-stack engineering, distributed systems, algorithms, and cyber security.',
      order: 0,
    },
    {
      institution: 'Gujarat University',
      degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
      field: 'Information Technology',
      location: 'Ahmedabad, Gujarat',
      startDate: 'June 2023',
      endDate: 'June 2026',
      grade: 'CGPA: 7.18',
      description: 'Core coursework in programming, DBMS, web technologies, software engineering, and networking.',
      order: 1,
    },
  ]);

  await Project.insertMany([
    {
      title: 'Lawyer Book (Legal Case Management System)',
      slug: 'lawyer-book',
      shortDescription:
        'Application for lawyers to manage cases, filings, documents, and court appeals, integrated with Electron for desktop support.',
      problem:
        'Legal practitioners often juggle fragmented spreadsheets and paper files for client records, hearing schedules, and case documents, with limited offline reliability.',
      solution:
        'Built a unified MERN + Electron application featuring structured client records, case tracking, hearing calendars, and document workflows backed by optimized RESTful APIs.',
      features: [
        'Client records and end-to-end case lifecycle tracking',
        'Hearing schedules, court appeals, and appointment management',
        'Document management with optimized MongoDB operations',
        'Cross-platform desktop packaging via Electron with offline support',
      ],
      result: 'Delivered a fast, offline-capable desktop and web workflow tailored for legal case management.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Electron'],
      category: 'Desktop',
      period: 'Jan 2026 – Apr 2026',
      liveUrl: 'https://laweyerbook.onrender.com/',
      githubUrl: 'https://github.com/RRUCHIT/LaweyerBook',
      featured: true,
      status: 'published',
      order: 0,
    },
    {
      title: 'Skill Swap Platform',
      slug: 'skill-swap-platform',
      shortDescription:
        'Collaborative platform where people exchange expertise, connect with mentors, learn new abilities, and grow together.',
      problem:
        'Learners struggle to find structured, zero-cost peer mentorship where they can trade skills reciprocally.',
      solution:
        'Engineered a scalable MERN platform with JWT authentication, rich skill profiles, multi-filter search, and peer matching APIs.',
      features: [
        'Secure user authentication and profile management',
        'Skill listings with multi-parameter search and filtering',
        'Peer-to-peer skill matching and mentorship connection workflow',
        'Optimized MongoDB queries for responsive search performance',
      ],
      result: 'Enabled seamless skill discovery and collaboration with low-latency REST endpoints.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      category: 'Full-Stack',
      period: 'May 2026 – Jul 2026',
      liveUrl: 'https://skillswap-2k09.onrender.com/',
      githubUrl: 'https://github.com/RRUCHIT/Skill-Swap-platform',
      featured: true,
      status: 'published',
      order: 1,
    },
    {
      title: 'Leaf Lense (Apple Leaf Disease Detection)',
      slug: 'leaf-lense',
      shortDescription:
        'Machine Learning system predicting plant leaf diseases (Apple Scab, Cedar Rust, Black Rot) from uploaded leaf images using KNN.',
      problem:
        'Early identification of orchard leaf diseases is error-prone when done manually at scale.',
      solution:
        'Created an OpenCV + Scikit-learn pipeline resizing and normalizing 14,252 leaf images to 128x128, extracting pixel features, and tuning a KNN classifier with GridSearchCV.',
      features: [
        'Trained on 14,252 labeled apple leaf images (80/20 train-test split)',
        'Automated 128x128 OpenCV preprocessing and normalization',
        'Hyperparameter optimization using GridSearchCV',
      ],
      result: 'Achieved ~78% classification accuracy as a baseline for ML-assisted crop monitoring.',
      techStack: ['Python', 'Scikit-learn', 'OpenCV', 'NumPy', 'Pandas'],
      category: 'AI / ML',
      period: 'Sep 2025 – Nov 2025',
      liveUrl: 'https://leaf-disease-detection-f3e6.onrender.com/',
      githubUrl: 'https://github.com/RRUCHIT/LeafLence',
      featured: true,
      status: 'published',
      order: 2,
    },
    {
      title: 'Stock Master',
      slug: 'stock-master',
      shortDescription:
        'Warehouse-focused inventory management system that tracks, organizes, and optimizes stock levels in real time.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      category: 'Full-Stack',
      liveUrl: 'https://stockmaster-31tf.onrender.com/dashboard',
      githubUrl: 'https://github.com/RRUCHIT/stockmanagementSyatem',
      featured: true,
      status: 'published',
      order: 3,
    },
    {
      title: 'Expense Management System',
      slug: 'expense-management-system',
      shortDescription:
        'Helps organizations track, control, and optimize spending with accuracy and transparency.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      category: 'Full-Stack',
      liveUrl: 'https://expensemanagementodoo-hgbl.onrender.com/',
      githubUrl: 'https://github.com/RRUCHIT/expensemanagementodoo',
      featured: false,
      status: 'published',
      order: 4,
    },
    {
      title: 'Algorithms Analysis',
      slug: 'algorithms-analysis',
      shortDescription:
        'Interactive algorithm analysis dashboard visualizing searching and sorting algorithms, comparing time complexities and Big-O growth.',
      techStack: ['React.js', 'JavaScript', 'DSA'],
      category: 'Frontend',
      liveUrl: 'https://algorithmsanalysis.vercel.app/',
      githubUrl: 'https://github.com/RRUCHIT/Algorithms_Analysis',
      featured: false,
      status: 'published',
      order: 5,
    },
    {
      title: 'Salon Management',
      slug: 'salon-management',
      shortDescription:
        'Salon queue management application streamlining customer flow, waiting queues, and service appointments.',
      techStack: ['React.js', 'JavaScript', 'CSS3'],
      category: 'Full-Stack',
      liveUrl: 'https://salon-queue-management-psi.vercel.app/',
      githubUrl: 'https://github.com/RRUCHIT/salon-queue-management',
      featured: false,
      status: 'published',
      order: 6,
    },
    {
      title: 'Food Order and Delivery Website',
      slug: 'food-order-delivery',
      shortDescription:
        'Online food ordering and delivery platform that digitalizes orders, tracking, and operational reports.',
      techStack: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
      category: 'Full-Stack',
      liveUrl: 'https://online-food-ordering-and-delivery-system.onrender.com/',
      githubUrl: 'https://github.com/RRUCHIT/Online-Food-Ordering-and-Delivery-System-',
      featured: false,
      status: 'published',
      order: 7,
    },
    {
      title: 'Clinic Management System',
      slug: 'clinic-management-system',
      shortDescription:
        'Digitalizes clinic appointments, patient scheduling, and day-to-day clinic workflows.',
      techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
      category: 'Full-Stack',
      liveUrl: 'https://clinicmanagement.kesug.com/',
      githubUrl: 'https://github.com/RRUCHIT/clinic',
      featured: false,
      status: 'published',
      order: 8,
    },
    {
      title: 'Attendance Management System',
      slug: 'attendance-management-system',
      shortDescription:
        'Web-based employee attendance tracking system built to manage daily check-ins and records online.',
      techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
      category: 'Full-Stack',
      liveUrl: 'https://attendbook.kesug.com/',
      githubUrl: 'https://github.com/RRUCHIT/Attendbook',
      featured: false,
      status: 'published',
      order: 9,
    },
    {
      title: 'Smart-Todos',
      slug: 'smart-todos',
      shortDescription:
        'Clean digital task manager for organizing pending and completed to-do lists.',
      techStack: ['React.js', 'JavaScript', 'CSS3'],
      category: 'Frontend',
      liveUrl: 'https://todo-tan-tau.vercel.app/',
      githubUrl: 'https://github.com/RRUCHIT/TODO-LIST-Mern-Stack-',
      featured: false,
      status: 'published',
      order: 10,
    },
  ]);

  const skillsData = [
    { name: 'Java', group: 'Languages', level: 85, iconKey: 'java', color: '#EA580C' },
    { name: 'JavaScript', group: 'Languages', level: 90, iconKey: 'javascript', color: '#EAB308' },
    { name: 'Python', group: 'Languages', level: 82, iconKey: 'python', color: '#2563EB' },
    { name: 'C++', group: 'Languages', level: 80, iconKey: 'cpp', color: '#0284C7' },
    { name: 'C', group: 'Languages', level: 78, iconKey: 'c', color: '#475569' },
    { name: 'PHP', group: 'Languages', level: 72, iconKey: 'php', color: '#6366F1' },
    { name: 'React.js', group: 'Frontend', level: 90, iconKey: 'react', color: '#38BDF8' },
    { name: 'HTML5', group: 'Frontend', level: 92, iconKey: 'html', color: '#F97316' },
    { name: 'CSS3', group: 'Frontend', level: 88, iconKey: 'css', color: '#2563EB' },
    { name: 'EJS', group: 'Frontend', level: 80, iconKey: 'ejs', color: '#16A34A' },
    { name: 'Node.js', group: 'Backend', level: 88, iconKey: 'nodejs', color: '#16A34A' },
    { name: 'Express.js', group: 'Backend', level: 88, iconKey: 'express', color: '#0F172A' },
    { name: 'RESTful APIs', group: 'Backend', level: 90, iconKey: 'api', color: '#2563EB' },
    { name: 'MongoDB', group: 'Databases', level: 86, iconKey: 'mongodb', color: '#16A34A' },
    { name: 'MySQL', group: 'Databases', level: 80, iconKey: 'mysql', color: '#0284C7' },
    { name: 'PostgreSQL', group: 'Databases', level: 78, iconKey: 'postgresql', color: '#2563EB' },
    { name: 'Git & GitHub', group: 'Tools', level: 88, iconKey: 'git', color: '#F97316' },
    { name: 'Postman', group: 'Tools', level: 85, iconKey: 'postman', color: '#EA580C' },
    { name: 'Figma', group: 'Tools', level: 75, iconKey: 'figma', color: '#9333EA' },
    { name: 'Vercel & Render', group: 'Tools', level: 84, iconKey: 'cloud', color: '#0F172A' },
    { name: 'DSA & OOP', group: 'Core Concepts', level: 84, iconKey: 'cpu', color: '#2563EB' },
    { name: 'Cyber Security Basics', group: 'Core Concepts', level: 75, iconKey: 'shield', color: '#16A34A' },
  ].map((s, idx) => ({ ...s, order: idx }));

  await Skill.insertMany(skillsData);

  await Experience.create({
    role: 'Member',
    organization: 'Cyber Information and Network Security (CINS) Club, DAU',
    type: 'Position',
    location: 'Gandhinagar, Gujarat',
    startDate: 'Nov 2026',
    endDate: 'Present',
    current: true,
    highlights: [
      'Active member of the university cyber security club.',
      'Participating in cyber and network security workshops, CTFs, and peer learning.',
    ],
    order: 0,
  });

  await Achievement.insertMany([
    {
      title: '1st Position — CINS Club Workshop (OSINT & Encryption-Decryption)',
      category: 'Competition',
      issuer: 'CINS Club, Dhirubhai Ambani University',
      date: '2026',
      description: 'Secured 1st place in hands-on workshop challenges covering OSINT and cryptography.',
      order: 0,
    },
    {
      title: 'Hackathon Participant — IIIT Hyderabad, Odoo & Mumbai FEC',
      category: 'Hackathon',
      issuer: 'IIIT Hyderabad / Odoo / Mumbai FEC',
      date: '2025 – 2026',
      description: 'Collaborated in rapid-prototyping teams to build and pitch full-stack solutions under tight deadlines.',
      order: 1,
    },
    {
      title: 'TryHackMe Security Badges',
      category: 'Badge',
      issuer: 'TryHackMe',
      date: '2025 – 2026',
      description: 'Earned Advent of Cyber 2024 & 2025 certificates and multiple room completion badges.',
      order: 2,
    },
  ]);

  await Certificate.insertMany([
    {
      title: 'GenAI Academy 2.0 by Google Cloud',
      issuer: 'Hack2skill',
      issueDate: '2026-01-15',
      credentialUrl: 'https://certificate.hack2skill.com/user/academy2security/2025H2S10GENAI-SE300232',
      order: 0,
    },
    {
      title: 'FEC Mumbai Hackathon',
      issuer: 'Unstop',
      issueDate: '2025-12-29',
      credentialUrl: 'https://unstop.com/certificate-preview/0c8aba88-1dcb-4d36-a62d-5117a909bf88',
      order: 1,
    },
    {
      title: 'Advent of Cyber 2025',
      issuer: 'TryHackMe',
      issueDate: '2025-12-25',
      credentialUrl: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-PUZMSBREMK.pdf',
      order: 2,
    },
    {
      title: '5-Day AI Agents Intensive Course with Google',
      issuer: 'Google X Kaggle',
      issueDate: '2025-12-18',
      credentialUrl: 'https://www.kaggle.com/certification/badges/rruchit/105',
      order: 3,
    },
    {
      title: 'Protect Sensitive Data from Data Loss Prevention',
      issuer: 'Google Cloud Security',
      issueDate: '2025-11-15',
      credentialUrl: 'https://www.credly.com/go/gjk9Md919ziw4j0lSuASXg',
      order: 4,
    },
    {
      title: 'Create a Secure Data Lake on Cloud Storage Skill Badge',
      issuer: 'Google Cloud Skills Boost',
      issueDate: '2025-11-14',
      credentialUrl: 'https://www.credly.com/badges/32ce5049-7183-4966-ae6d-09a1b21d8118/public_url',
      order: 5,
    },
    {
      title: 'Vibe Coding Competition',
      issuer: 'IIT Bhubaneswar',
      issueDate: '2025-10-31',
      credentialUrl: 'https://unstop.com/certificate-preview/9fd5a6db-77d6-4da4-a745-0df0017e5865',
      order: 6,
    },
    {
      title: 'Advent of Cyber 2024',
      issuer: 'TryHackMe',
      issueDate: '2025-07-01',
      credentialUrl: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-LN8ZEZPKBZ.pdf',
      order: 7,
    },
    {
      title: "Certificate of Participation in Felicity '25 Hackathon",
      issuer: 'IIIT Hyderabad',
      issueDate: '2025-02-20',
      credentialUrl: 'https://unstop.com/certificate-preview/aba14435-d4de-4354-8df9-305ff41cccac?utm_campaign',
      order: 8,
    },
  ]);
  await syncLegacyPortfolio();

  await Settings.create({});
  console.log('Database seeded successfully with all 11 projects, 9 certificates, and both resumes.');
  await mongoose.connection.close();
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
