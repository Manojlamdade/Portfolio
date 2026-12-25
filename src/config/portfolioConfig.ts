/**
 * Centralized Portfolio Configuration
 * --------------------------------------------------------------------------
 * Edit personal info, social URLs, project repository/live demo links,
 * skills, education, certifications, or resume paths in this single file.
 */

export interface SocialLinkConfig {
  id: 'linkedin' | 'github';
  label: string;
  url: string;
  handle: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'brain' | 'globe' | 'database' | 'plug' | 'git' | 'users';
  accent: 'blue' | 'purple' | 'mixed';
  items: {
    name: string;
    tag?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl: string;
  screenshotUrl?: string;
  accent: 'blue' | 'purple';
  editableByDefault?: boolean;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
}

export interface LeadershipStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  collaboration?: string;
  category: string;
  fileUrl?: string;
  fileName?: string;
  fileType?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const portfolioConfig = {
  personal: {
    name: 'Manoj Lamdade',
    firstName: 'Manoj',
    lastName: 'Lamdade',
    initials: 'ML',
    headline: 'Aspiring Software Developer | AI/ML Enthusiast',
    tagline: 'Building intelligent solutions through code, creativity, and innovation.',
    availabilityBadge: 'Open to Opportunities',
    email: 'manojlamdade45@gmail.com',
    phone: '+91 93928 82621',
    phoneHref: 'tel:+919392882621',
    location: 'Moinabad, Telangana, India',
    profileImage: {
      src: '/images/manoj-profile.jpeg',
      alt: 'Portrait photograph of Manoj Lamdade in formal black suit and tie',
    },
  },

  /**
   * Centrally editable social links.
   * All external links open in a new tab with rel="noopener noreferrer".
   */
  socialLinks: {
    linkedin: {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/manoj-lamdade-758055299?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      handle: 'manoj-lamdade',
    } satisfies SocialLinkConfig,
    github: {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/Manojlamdade',
      handle: '@Manojlamdade',
    } satisfies SocialLinkConfig,
  },

  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'resume', label: 'Resume', href: '#resume' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  about: {
    paragraphs: [
      'I am a Computer Science and Engineering undergraduate passionate about software development, Artificial Intelligence, Machine Learning and Natural Language Processing.',
      'I enjoy building practical technology solutions, developing intelligent conversational systems and exploring innovative applications of AI.',
      'Through academic projects, internships and leadership experiences, I have developed technical knowledge, analytical thinking, adaptability and team collaboration skills.',
      'My goal is to grow as a software developer and contribute to impactful real-world technology solutions.',
    ],
    pillars: [
      {
        title: 'AI, ML & Conversational NLP',
        description:
          'Fine-tuning transformer models like DialoGPT and GPT-2 using Hugging Face libraries and regex-cleaned dialogue pipelines.',
      },
      {
        title: 'Full-Stack Web Engineering',
        description:
          'Shipping responsive React, Vite, Firebase, and Python Flask web platforms backed by RESTful APIs and relational SQL databases.',
      },
      {
        title: 'Ownership & Team Leadership',
        description:
          'Leading 60+ team members and coordinating across 5+ cross-functional teams for national-level technical and cultural events.',
      },
    ],
  },

  skills: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core application & algorithmic languages',
      iconName: 'code',
      accent: 'blue',
      items: [
        { name: 'Python', tag: 'AI / Backend' },
        { name: 'Java', tag: 'OOP / Core' },
      ],
    },
    {
      id: 'aiml',
      title: 'AI / ML / NLP',
      subtitle: 'Transformer models & intelligent systems',
      iconName: 'brain',
      accent: 'purple',
      items: [
        { name: 'Hugging Face Transformers', tag: 'NLP Pipeline' },
        { name: 'DialoGPT', tag: 'Dialogue AI' },
        { name: 'GPT-2', tag: 'Fine-Tuning' },
        { name: 'Machine Learning', tag: 'Modeling' },
        { name: 'Natural Language Processing', tag: 'Text & Context' },
        { name: 'AI Agents', tag: 'Automation' },
      ],
    },
    {
      id: 'web',
      title: 'Web Development',
      subtitle: 'Frontend interfaces & Python web backends',
      iconName: 'globe',
      accent: 'blue',
      items: [
        { name: 'HTML5', tag: 'Semantic UI' },
        { name: 'CSS3', tag: 'Responsive' },
        { name: 'JavaScript', tag: 'Interactive' },
        { name: 'Flask', tag: 'API Server' },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: 'Structured relational querying & schemas',
      iconName: 'database',
      accent: 'purple',
      items: [
        { name: 'MySQL', tag: 'RDBMS' },
        { name: 'SQL', tag: 'Queries' },
      ],
    },
    {
      id: 'apis-tools',
      title: 'APIs and Tools',
      subtitle: 'Service integration & live tunneling',
      iconName: 'plug',
      accent: 'mixed',
      items: [
        { name: 'REST APIs', tag: 'Integration' },
        { name: 'Ngrok', tag: 'Tunneling' },
      ],
    },
    {
      id: 'vcs',
      title: 'Version Control',
      subtitle: 'Collaborative code & release workflows',
      iconName: 'git',
      accent: 'blue',
      items: [
        { name: 'Git', tag: 'Branching' },
        { name: 'GitHub', tag: 'Collaboration' },
      ],
    },
    {
      id: 'soft-skills',
      title: 'Soft Skills',
      subtitle: 'Execution mindset & cross-team synergy',
      iconName: 'users',
      accent: 'purple',
      items: [
        { name: 'Analytical Thinking' },
        { name: 'Adaptability' },
        { name: 'Ownership Mindset' },
        { name: 'Team Collaboration' },
      ],
    },
  ] satisfies SkillCategory[],

  /**
   * Projects configuration.
   * Populate `githubUrl` or `liveDemoUrl` with specific repository/demo URLs
   * whenever available. Empty strings display a "Coming Soon" state rather
   * than fabricating URLs or pointing to the personal GitHub profile.
   */
  projects: [
    {
      id: 'intelligent-conversational-agent',
      title: 'Intelligent Conversational Agent for Interactive Chatbots',
      category: 'AI / NLP Engineering',
      summary:
        'Character-driven conversational chatbot powered by fine-tuned DialoGPT, GPT-2, and a Python/Flask REST backend.',
      description:
        'Developed and fine-tuned a character-driven conversational chatbot using DialoGPT, GPT-2 and Hugging Face libraries. Implemented Python and Flask backend functionality with regex-based data cleaning and REST API integration.',
      features: [
        'Fine-tuned DialoGPT and GPT-2 transformer models for persona-consistent dialogue',
        'Custom regex-based text cleaning and context preparation pipeline',
        'Python & Flask RESTful API backend connected to a web interface via Ngrok',
      ],
      technologies: [
        'Python',
        'Flask',
        'Hugging Face',
        'DialoGPT',
        'GPT-2',
        'REST APIs',
        'Ngrok',
      ],
      githubUrl: '',
      liveDemoUrl: '',
      accent: 'blue',
      editableByDefault: true,
    },
    {
      id: 'orsa-26-techfest-platform',
      title: "ORSA'26 Techfest Web Platform",
      category: 'Full-Stack Web Platform',
      summary:
        'Gamified web platform supporting live registrations and interactive event workflows for 2,000+ participants.',
      description:
        'Contributed to a gamified web platform for a national-level technical fest using React (Vite) and Firebase. Supported registration and event management for 2,000+ participants, including quiz, coding and puzzle-based workflows.',
      features: [
        'Scalable registration and event management serving 2,000+ participants',
        'Interactive workflows tailored for quiz, coding, and puzzle competitions',
        'Real-time Firebase backend integration with fast React + Vite UI',
      ],
      technologies: ['React', 'Vite', 'Firebase', 'JavaScript'],
      githubUrl: '',
      liveDemoUrl: '',
      accent: 'purple',
      editableByDefault: true,
    },
    {
      id: 'edutales-ai-storytelling',
      title: 'Edutales – AI-Powered Educational Storytelling Platform',
      category: 'EdTech & Generative AI',
      summary:
        'Educational platform transforming learning concepts into engaging animated storytelling experiences for young learners.',
      description:
        'An educational platform concept focused on transforming educational topics into engaging animated storytelling experiences for young learners.',
      features: [
        'Concept-to-story transformation tailored for young learners',
        'Interactive animated narrative flows to boost topic retention',
        'Configurable screenshots, features, and links directly from project settings',
      ],
      technologies: ['AI Storytelling', 'Web Platform', 'Interactive UI'],
      githubUrl: '',
      liveDemoUrl: '',
      accent: 'blue',
      editableByDefault: true,
    },
    {
      id: 'face-recognition-identity-verification',
      title: 'Face Recognition & Automated Identity Verification',
      category: 'Computer Vision & Security',
      summary:
        'Automated identity verification system built with computer vision techniques and structured software workflows.',
      description:
        'A project focused on face recognition and automated identity verification using computer vision and software technologies.',
      features: [
        'Automated facial feature detection and identity matching workflow',
        'Structured verification pipeline designed for accuracy and speed',
        'Configurable screenshots, features, and links directly from project settings',
      ],
      technologies: ['Computer Vision', 'Face Recognition', 'Python', 'Software Engineering'],
      githubUrl: '',
      liveDemoUrl: '',
      accent: 'purple',
      editableByDefault: true,
    },
  ] satisfies ProjectItem[],

  education: [
    {
      id: 'btech-cse',
      degree: 'Bachelor of Technology – Computer Science and Engineering',
      institution: 'Global Institute of Engineering and Technology, Hyderabad',
      period: '2023–2027',
      status: 'Pursuing',
      scoreLabel: 'CGPA',
      scoreValue: '7.90',
      highlights: [
        'Core focus in Software Engineering, Machine Learning, Natural Language Processing, and Database Systems.',
        'Completed 3-Month AI/ML Internship and served as Chief Coordinator for National-Level Technical & Cultural Fest.',
      ],
    },
    {
      id: 'intermediate',
      degree: 'Intermediate (12th)',
      institution: 'Deeksha Junior College, Nirmal',
      period: 'Higher Secondary',
      status: 'Completed',
      scoreLabel: 'Percentage',
      scoreValue: '93.7%',
      highlights: [
        'Built strong mathematical and analytical problem-solving foundations.',
      ],
    },
    {
      id: 'ssc',
      degree: '10th Standard',
      institution: 'Vedam Tapovan High School, Bhainsa',
      period: 'Secondary School',
      status: 'Completed',
      scoreLabel: 'GPA',
      scoreValue: '10',
      highlights: [
        'Achieved a perfect 10 GPA across core academic subjects.',
      ],
    },
  ] satisfies EducationEntry[],

  leadership: {
    role: 'Chief Coordinator – National-Level Technical and Cultural Fest',
    organization: 'Global Institute of Engineering and Technology',
    summary:
      'Directed end-to-end planning, logistics, cross-team alignment, and live execution for a large-scale national technical and cultural festival.',
    bullets: [
      'Led a team of 60+ members.',
      'Coordinated an event with 2,000+ participants.',
      'Collaborated with 5+ cross-functional teams.',
      'Helped improve participant engagement by 30%+.',
      'Managed planning, logistics and event execution.',
    ],
    stats: [
      {
        id: 'team',
        value: 60,
        suffix: '+',
        label: 'Team Members Led',
        detail: 'Organized and mentored across event verticals',
      },
      {
        id: 'participants',
        value: 2000,
        suffix: '+',
        label: 'Fest Participants',
        detail: 'National-level technical & cultural turnout',
      },
      {
        id: 'teams',
        value: 5,
        suffix: '+',
        label: 'Cross-Functional Teams',
        detail: 'Unified planning, tech, hospitality & ops',
      },
      {
        id: 'engagement',
        value: 30,
        suffix: '%+',
        label: 'Engagement Lift',
        detail: 'Driven through interactive fest workflows',
      },
    ] satisfies LeadershipStat[],
  },

  certifications: [
    {
      id: 'evoastra-aiml-internship',
      title: '3-Month AI/ML Internship Completion Certificate',
      issuer: 'Evoastra Ventures Pvt. Ltd.',
      collaboration: 'In collaboration with Global Institute of Engineering and Technology',
      category: 'AI / ML Internship',
    },
    {
      id: 'sololearn-python-intermediate',
      title: 'Python Intermediate',
      issuer: 'Sololearn',
      category: 'Programming Certification',
    },
  ] satisfies CertificationItem[],

  /**
   * Resume Configuration
   * Replace `public/Manoj_Lamdade_Resume.pdf` with a newer PDF keeping the same
   * filename to update the live download & preview everywhere automatically.
   */
  resume: {
    heading: 'Want to Know More About My Journey?',
    description:
      'Explore my academic background, technical skills, projects, certifications and achievements.',
    pdfUrl: '/Manoj_Lamdade_Resume.pdf',
    downloadFilename: 'Manoj_Lamdade_Resume.pdf',
  },
} as const;
