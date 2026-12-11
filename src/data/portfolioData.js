export const personalInfo = {
  fullName: 'SANTHOSH KUMAR',
  initials: 'SK',
  primaryRole: 'Aspiring Software Developer',
  specialization: 'Automation Developer',
  tagline: 'Computer Science and Engineering Student | Aspiring Developer',
  rolesForTyping: ['Aspiring Software Developer', 'Automation Developer'],
  college: 'Ramco Institute of Technology',
  department: 'Computer Science and Engineering',
  academicYear: 'Second Year',
  location: 'Tamil Nadu, India',
  email: 'santhosh8056345@gmail.com',
  github: 'https://github.com/santhoshkumar-cmd',
  linkedin: 'https://www.linkedin.com/in/santhoshkumarss',
  whatsappNumber: '918056345473',
  whatsappMessage: 'Hello Santhosh! I visited your portfolio and would like to connect with you.',
  heroIntro:
    'Passionate about technology, continuous learning, and building practical digital solutions. Exploring software development and workflow automation to solve real-world problems.',
}

export function getWhatsAppUrl() {
  const cleanNumber = personalInfo.whatsappNumber.replace(/[^\w]/g, '')
  const encodedMessage = encodeURIComponent(personalInfo.whatsappMessage)
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const aboutContent = {
  paragraphs: [
    'I am a Computer Science and Engineering student at Ramco Institute of Technology with a strong passion for learning new technologies and developing practical software solutions.',
    'I am currently exploring workflow automation using n8n while improving my programming and web development skills.',
    'I enjoy learning new concepts, experimenting with technologies, and developing projects that help me understand real-world software development.',
    'My ambition is to become a skilled Software Engineer and contribute to building innovative and useful technology solutions.',
  ],
  highlights: [
    {
      title: 'Computer Science and Engineering',
      detail: 'Second-year undergraduate building strong engineering fundamentals at Ramco Institute of Technology.',
    },
    {
      title: 'Continuous Learning',
      detail: 'Actively exploring modern software tools, design practices, and practical engineering concepts.',
    },
    {
      title: 'Software Development',
      detail: 'Developing structured web and Java applications grounded in object-oriented principles.',
    },
    {
      title: 'Workflow Automation',
      detail: 'Experimenting with visual workflows and application integrations using n8n.',
    },
    {
      title: 'Problem Solving',
      detail: 'Translating everyday operational challenges into clear, maintainable software solutions.',
    },
  ],
}

export const skillCategories = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used for academic coursework and problem solving',
    skills: [
      { id: 'python', name: 'Python', tag: 'General-Purpose & Scripting' },
      { id: 'java', name: 'Java', tag: 'Object-Oriented Applications' },
      { id: 'cpp', name: 'C++', tag: 'Structured & Core Programming' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Foundational technologies for responsive interfaces and interactivity',
    skills: [
      { id: 'html', name: 'HTML', tag: 'Semantic Markup' },
      { id: 'css', name: 'CSS', tag: 'Responsive Styling & Layout' },
      { id: 'javascript', name: 'JavaScript', tag: 'Interactive Client Logic' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    subtitle: 'Visual workflow orchestration and connected process design',
    skills: [
      { id: 'n8n', name: 'n8n', tag: 'Visual Workflow Automation' },
    ],
  },
]

export const projectsData = [
  {
    id: 'student-feedback-management-system',
    previewType: 'feedback',
    title: 'Student Feedback Management System',
    category: 'Web Application',
    course: 'CS25C10 – Object Oriented Software Engineering',
    academicYear: '2026 (III)',
    shortDescription:
      'A web-based Student Feedback Management System designed to support digital feedback collection and management through a responsive web interface.',
    fullDescription:
      'A web-based Student Feedback Management System designed to support digital feedback collection and management through a responsive web interface.',
    sdgAlignment: [
      'SDG 8 – Decent Work and Economic Growth',
      'SDG 9 – Industry, Innovation and Infrastructure',
    ],
    sdgContributions: [
      {
        code: 'SDG 8 (Target 8.10)',
        text: 'Supports accessible digital financial transaction capabilities through a responsive web interface.',
      },
      {
        code: 'SDG 9 (Target 9.c)',
        text: 'Leverages modern web technologies to support secure, cashless digital services.',
      },
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Web Application'],
    tags: ['Web Application', 'CS25C10', 'SDG 8', 'SDG 9'],
    credit: 'SANTHOSH KUMAR',
  },
  {
    id: 'ecommerce-order-cart-management-system',
    previewType: 'ecommerce',
    title: 'E-Commerce Order and Cart Management System',
    category: 'Java Desktop Application',
    course: 'CS25C09 – Java Programming',
    academicYear: '2026 (III)',
    shortDescription:
      'A Java-based E-Commerce Order and Cart Management System developed to manage shopping cart operations, order processing, payment logging, and receipt calculations.',
    fullDescription:
      'A Java-based E-Commerce Order and Cart Management System developed to manage shopping cart operations, order processing, payment logging, and receipt calculations.',
    sdgAlignment: [
      'SDG 8 – Decent Work and Economic Growth',
      'SDG 9 – Industry, Innovation and Infrastructure',
    ],
    sdgContributions: [
      {
        code: 'SDG 8 (Target 8.2)',
        text: 'Automates manual payment logging and receipt calculation through a standalone Java desktop application.',
      },
      {
        code: 'SDG 9 (Target 9.5)',
        text: 'Applies object-oriented software engineering principles to develop resilient local transaction software.',
      },
    ],
    technologies: ['Java', 'Object-Oriented Programming', 'Desktop Application'],
    tags: ['Java Desktop Application', 'CS25C09', 'SDG 8', 'SDG 9'],
    credit: 'SANTHOSH KUMAR',
  },
  {
    id: 'n8n-workflow-automation-projects',
    previewType: 'n8n',
    title: 'n8n Workflow Automation Projects',
    category: 'Workflow Automation',
    technology: 'n8n',
    shortDescription:
      'A collection of workflow automation projects focused on understanding automated processes, connecting applications, and exploring workflow-based solutions.',
    fullDescription:
      'A collection of workflow automation projects focused on understanding automated processes, connecting applications, and exploring workflow-based solutions.',
    highlights: [
      'Visual workflow automation',
      'Workflow design and development',
      'Application integrations',
      'Automation concepts',
      'Continuous learning and experimentation',
    ],
    technologies: ['n8n', 'Workflow Automation', 'Application Integrations'],
    tags: ['Workflow Automation', 'n8n'],
    credit: 'SANTHOSH KUMAR',
  },
]
