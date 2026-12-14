import Certificate from '../models/Certificate.js';
import Project from '../models/Project.js';

const projects = [
  {
    title: 'Lawyer Book (Legal Case Management System)',
    slug: 'lawyer-book',
    shortDescription: 'Application for lawyers to manage cases, filings, documents, and court appeals, integrated with Electron for desktop support.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Electron'],
    category: 'Desktop',
    liveUrl: 'https://laweyerbook.onrender.com/',
    featured: true,
    status: 'published',
    order: 0,
    imageUrl: 'https://ruchit.kesug.com/public/img/case-blog-1024x491.jpg',
  },
  {
    title: 'Skill Swap Platform',
    slug: 'skill-swap-platform',
    shortDescription: 'Collaborative platform where people exchange expertise, connect with mentors, learn new abilities, and grow together.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    category: 'Full-Stack',
    liveUrl: 'https://skillswap-2k09.onrender.com/',
    featured: true,
    status: 'published',
    order: 1,
    imageUrl: 'https://ruchit.kesug.com/public/img/sw.png',
  },
  {
    title: 'Leaf Lense (Apple Leaf Disease Detection)',
    slug: 'leaf-lense',
    shortDescription: 'Machine Learning system predicting plant leaf diseases (Apple Scab, Cedar Rust, Black Rot) from uploaded leaf images using KNN.',
    techStack: ['Python', 'Scikit-learn', 'OpenCV', 'NumPy', 'Pandas'],
    category: 'AI / ML',
    liveUrl: 'https://leaf-disease-detection-f3e6.onrender.com/',
    featured: true,
    status: 'published',
    order: 2,
    imageUrl: 'https://ruchit.kesug.com/public/img/Screenshot%202026-03-12%20173946.png',
  },
  {
    title: 'Stock Master',
    slug: 'stock-master',
    shortDescription: 'Warehouse-focused inventory management system that tracks, organizes, and optimizes stock levels in real time.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'Full-Stack',
    liveUrl: 'https://stockmaster-31tf.onrender.com/dashboard',
    featured: true,
    status: 'published',
    order: 3,
    imageUrl: 'https://ruchit.kesug.com/public/img/inventory-control-system-concept-professional-manager-and-worker-are-checking-goods-and-stock-supply-inventory-management-with-goods-demand-vector.jpg',
  },
  {
    title: 'Expense Management System',
    slug: 'expense-management-system',
    shortDescription: 'Helps organizations track, control, and optimize spending with accuracy and transparency.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'Full-Stack',
    liveUrl: 'https://expensemanagementodoo-hgbl.onrender.com/',
    status: 'published',
    order: 4,
    imageUrl: 'https://ruchit.kesug.com/public/img/Expense-management-best-pactices.png',
  },
  {
    title: 'Algorithms Analysis',
    slug: 'algorithms-analysis',
    shortDescription: 'Interactive algorithm analysis dashboard visualizing searching and sorting algorithms, comparing time complexities and Big-O growth.',
    techStack: ['React.js', 'JavaScript', 'DSA'],
    category: 'Frontend',
    liveUrl: 'https://algorithmsanalysis.vercel.app/',
    status: 'published',
    order: 5,
    imageUrl: 'https://ruchit.kesug.com/public/img/Screenshot%202026-11-24%20123325.png',
  },
  {
    title: 'Salon Management',
    slug: 'salon-management',
    shortDescription: 'Salon queue management application streamlining customer flow, waiting queues, and service appointments.',
    techStack: ['React.js', 'JavaScript', 'CSS3'],
    category: 'Full-Stack',
    liveUrl: 'https://salon-queue-management-psi.vercel.app/',
    status: 'published',
    order: 6,
    imageUrl: 'https://ruchit.kesug.com/public/img/OIP.webp',
  },
  {
    title: 'Food Order and Delivery Website',
    slug: 'food-order-delivery',
    shortDescription: 'Online food ordering and delivery platform that digitalizes orders, tracking, and operational reports.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
    category: 'Full-Stack',
    liveUrl: 'https://online-food-ordering-and-delivery-system.onrender.com/',
    status: 'published',
    order: 7,
    imageUrl: 'https://ruchit.kesug.com/public/img/cce2f7c9-1754-460b-b702-f98ff79cbcec-cover.png',
  },
  {
    title: 'Clinic Management System',
    slug: 'clinic-management-system',
    shortDescription: 'Digitalizes clinic appointments, patient scheduling, and day-to-day clinic workflows.',
    techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    category: 'Full-Stack',
    liveUrl: 'https://clinicmanagement.kesug.com/',
    status: 'published',
    order: 8,
    imageUrl: 'https://ruchit.kesug.com/public/img/R.jpg',
  },
  {
    title: 'Attendance Management System',
    slug: 'attendance-management-system',
    shortDescription: 'Web-based employee attendance tracking system built to manage daily check-ins and records online.',
    techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    category: 'Full-Stack',
    liveUrl: 'https://attendbook.kesug.com/',
    status: 'published',
    order: 9,
    imageUrl: 'https://ruchit.kesug.com/public/img/Attendance-Management-System.png',
  },
  {
    title: 'Smart-Todos',
    slug: 'smart-todos',
    shortDescription: 'Clean digital task manager for organizing pending and completed to-do lists.',
    techStack: ['React.js', 'JavaScript', 'CSS3'],
    category: 'Frontend',
    liveUrl: 'https://todo-tan-tau.vercel.app/',
    status: 'published',
    order: 10,
    imageUrl: 'https://ruchit.kesug.com/public/img/1f3f4ce973d946578567f190e2773709--icon-design-mobile-ui.jpg',
  },
];

const certificates = [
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
];

export const syncLegacyPortfolio = async () => {
  const projectResult = await Project.bulkWrite(
    projects.map(({ imageUrl, ...project }) => ({
      updateOne: {
        filter: { slug: project.slug },
        update: {
          $set: { images: [{ url: imageUrl, alt: project.title }] },
          $setOnInsert: project,
        },
        upsert: true,
      },
    }))
  );

  const certificateResult = await Certificate.bulkWrite(
    certificates.map((certificate) => ({
      updateOne: {
        filter: { credentialUrl: certificate.credentialUrl },
        update: { $setOnInsert: certificate },
        upsert: true,
      },
    }))
  );

  return { projectResult, certificateResult };
};
