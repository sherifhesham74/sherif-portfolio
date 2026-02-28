/*
    File: data.js
    Author: Ed Park
    Copyright: 2023 - Ed Park https://edpark.space
    Version: 1.0
*/

import * as Icons from "../components/Icons.jsx";

export const navMenu = [
    {
        id: 'Home',
        href: '/',
    },
   /* {
        id: 'Services',
        href: '/services',
    }, */
    {
        id: 'About',
        href: '/about',
    },
    {
        id: 'Resume',
        href: '/resume',
    },
]

export const projects = [
    {
        title: 'OrangeBay Website',
        src: '/assets/images/projects/orange.jpg',
        altText: 'Screenshot of MindFit home page',
        ariaLabel: "Opens modal window with more information about the MindFit Mental Health web project",
        details: {
            description: "Orange Bay is a stunning natural bay in the ecologically protected island of Giftun , The island is surrounded by unspoiled coral reefs, impressive marine life species, and white sandy beaches. The shallow crystal-clear turquoise sea stretches for almost one and a half KM and has a maximum depth of five M, making it an ideal spot to float away your worries " ,
            technologies: [
                {
                    title: 'HTML',
                    Icon: Icons.HtmlIcon,
                },
                {
                    title: 'CSS',
                    Icon: Icons.CSSIcon,
                },
                {
                    title: 'JavaScript',
                    Icon: Icons.JavascriptIcon,
                },
             
              
                {
                    title: 'BackEnd',
                    Icon: Icons.DatabaseIcon,
                },
                {
                    title: 'Nodejs',
                    Icon: Icons.NodeJSIcon,
                },
                {
                    title: 'API',
                    Icon: Icons.APIIcon,
                },
            ],
            url: 'https://orangeebay.onrender.com/',
            githubUrl: null,
        },
    },
    {
        title: 'Orangebay Dashboard',
        src: '/assets/images/projects/dashboard.jpg',
        altText: 'Screenshot of ThreeSeeds home page',
        ariaLabel: "Opens modal window with more information about the ThreeSeeds web project",
        details: {
            description: "Orange Bay is a stunning natural bay in the ecologically protected island of Giftun , The island is surrounded by unspoiled coral reefs, impressive marine life species, and white sandy beaches. The shallow crystal-clear turquoise sea stretches for almost one and a half KM and has a maximum depth of five M, making it an ideal spot to float away your worries " ,
            technologies: [
                {
                    title: 'HTML',
                    Icon: Icons.HtmlIcon,
                },
                {
                    title: 'CSS',
                    Icon: Icons.CSSIcon,
                },
                {
                    title: 'JavaScript',
                    Icon: Icons.JavascriptIcon,
                },
             
              
                {
                    title: 'BackEnd',
                    Icon: Icons.DatabaseIcon,
                },
                {
                    title: 'Nodejs',
                    Icon: Icons.NodeJSIcon,
                },
                {
                    title: 'API',
                    Icon: Icons.APIIcon,
                },
            ],
            url: 'https://dash-orangebay.onrender.com/',
            githubUrl: null,
        },
    },
 
]

export const testimonials = [
    {
        quote: "I am incredibly grateful for Edward's remarkable efforts of completely revamping our nonprofit's website. His dedication and expertise in enhancing the site's security measures while also ensuring a seamless user experience has been nothing short of exceptional. The new website not only boasts a robust security infrastructure that safeguards sensitive data, but it also welcomes visitors with an intuitive and user-friendly interface. Edward took our organization's mission to heart and translated it into an online platform that not only represents our values but also engages our audience effectively. His selfless commitment to improving our online presence has undoubtedly elevated our nonprofit's reach and impact. We owe him a debt of gratitude for his invaluable contribution in making our website a secure and inviting space for all.",
        name: 'Alicia P.',
        title: 'Executive Director of Three Seeds Organization',
        src: '/assets/images/testimonials/alicia.webp',
        altText: 'Profile of Alicia P.',
    },
];

export const socialMedias = [
    {
        href: 'mailto:sherifhesham.f@gmail.com',
        ariaLabel: 'Compose an email to sherif hesham',
        title: 'Write an Email to sherif hesham',
        Icon: Icons.EmailIcon,
    },
    {
        href: 'https://www.linkedin.com/in/sherif-hesham-79b7a1213/',
        ariaLabel: 'Goes to Sherif hesham &apos;s LinkedIn profile',
        title: 'LinkedIn Profile',
        Icon: Icons.LinkedInIcon,
    },
    {
        href: 'https://github.com/sherifhesham74',
        ariaLabel: 'Goes to Sherif hesham;s GitHub profile',
        title: 'GitHub Profile',
        Icon: Icons.GitHubIcon,
    },
    {
        href: 'https://www.facebook.com/profile.php?id=100001121808434',
        ariaLabel: 'Goes to Sherif Hesham&apos;s Facebook profile',
        title: 'Facebook Profile',
        Icon: Icons.TwitterIcon,
    },
];

export const techSkills = [
    {
        category: 'Front-End Development',
        skills: [
            {
                title: 'HTML',
             /*   Icon: Icons.HtmlIcon, */
            },
            {
                title: 'CSS',
            /*    Icon: Icons.CSSIcon, */
            },
            {
                title: 'Tailwind CSS',
                Icon: Icons.TailwindCSSIcon,
            },
            {
                title: 'JavaScript',
                Icon: Icons.JavascriptIcon,
            },
            {
                title: 'React',
                Icon: Icons.ReactIcon,
            },
       
        ],
    },
    {
        category: 'Back-End Development',
        skills: [
     
            {
                title: 'NodeJS',
                Icon: Icons.NodeJSIcon,
            },
            {
                title: 'ExpressJS',
                Icon: Icons.ExpressJSIcon,
            },
            {
                title: 'SQL Server',
                Icon: Icons.SqlServerIcon,
            },
            {
                title: 'MongoDB',
                Icon: Icons.MongoDBIcon,
            },
            {
                title: 'SSRS',
                Icon: Icons.SsrsIcon,
            },
        ],
    },
    {
        category: 'Programming Languages',
        skills: [
            {
                title: 'C#',
                Icon: Icons.CsharpIcon,
            },
            {
                title: 'JavaScript',
                Icon: Icons.JavascriptIcon,
            },
      
        ],
    },
    
    {
        category: 'Build Tools, Frameworks, and Versioning',
        skills: [
           
            {
                title: 'Git',
                Icon: Icons.GitIcon,
            },
            {
                title: 'GitHub',
                Icon: Icons.GitHubIcon,
            },
        ],
    },
    {
        category: 'Design and Prototyping',
        skills: [
            {
                title: 'Responsive Design',
                Icon: Icons.ResponsiveDesignIcon,
            },
            {
                title: 'Pen and Paper',
                Icon: Icons.SketchingIcon,
            },
            {
                title: 'Figma',
                Icon: Icons.FigmaIcon,
            },
        ],
    },
    {
        category: 'Microsoft Products',
        skills: [
            {
                title: 'Sharepoint',
                Icon: Icons.SharepointIcon,
            },
            {
                title: 'Excel',
                Icon: Icons.ExcelIcon,
            },
            {
                title: 'Access',
                Icon: Icons.AccessIcon,
            },
        ],
    },
    {
        category: 'Others',
        skills: [
            {
                title: 'APIs',
                Icon: Icons.APIIcon,
            },
            {
                title: 'REST APIs',
                Icon: Icons.RestAPIIcon,
            },
        
        ],
    },
];

export const softSkills = [
    {
        title: 'Creativity',
        Icon: Icons.BrightIdeaIcon,
    },
    {
        title: 'Teamwork',
        Icon: Icons.TeamworkIcon,
    },
    {
        title: 'Public Speaking',
        Icon: Icons.PublicSpeakingIcon,
    },
    {
        title: 'Time Management',
        Icon: Icons.ScheduleIcon,
    },
];

export const workExp = [
    {
    company: 'FAB Misr (via Raya Data Center)',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Oracle Database Administrator',
        startDate: new Date(2025, 6), // January 2025 (عدل التاريخ حسب البداية الحقيقية)
        endDate: 'Present',
      },
    ],
    tasks: [
      'Managing and supporting Oracle Database environments critical to banking operations',
      'Work with integrations between banking systems and underlying Oracle databases',
      'Install and configure Oracle Database on IBM AIX platforms',
      'Implement and manage Oracle RAC, Grid Infrastructure, and ASM environments',
      'Ensure high availability, performance, and data integrity across production systems',
    ],
  },
  {
    company: 'MUST University',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Oracle Database Administrator',
        startDate: new Date(2024, 11), // December 2024
        endDate: new Date(2025, 6),
      },
    ],
    tasks: [
      'Responsible for DBA activities which increase the availability of Oracle databases, RAC, and Data Guard',
      'Design and implement backup strategies using RMAN and expdp/impdp; author backup scripts and perform restores as needed',
      'Participate in database/grid/RAC upgrades and patching processes',
      'Coordinate with Oracle Support through SRs and apply required fixes',
      'Use OEM (Oracle Enterprise Manager) to monitor databases and perform pro-active health checks',
      'Administer Oracle engineered systems (SuperCluster, PCA, and Exadata)',
      'Monitor ASM disk groups and perform ASM maintenance',
      'Install, troubleshoot, and monitor Oracle WebLogic middleware',
      'Support Ellucian Banner environments',
    ],
  },
  {
    company: 'MisrLifeInsurance',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Database Administrator',
        startDate: new Date(2023, 9),  // October 2023
        endDate: new Date(2024, 11),  // December 2024
      },
    ],
    tasks: [
      'Responsible for DBA activities which increase the availability of Oracle databases, RAC, and Data Guard',
      'Design and implement backup strategies using RMAN and expdp/impdp; author backup scripts and perform restores as needed',
      'Participate in database/grid/RAC upgrades and patching processes',
      'Coordinate with Oracle Support through SRs and apply required fixes',
      'Use OEM (Oracle Enterprise Manager) to monitor databases and perform pro-active health checks',
      'Administer Oracle engineered systems (SuperCluster, PCA, and Exadata)',
      'Monitor ASM disk groups and perform ASM maintenance',
      'Install, troubleshoot, and monitor Oracle WebLogic middleware',
    ],
  },
  {
    company: 'ITD Company',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Front-End Developer',
        startDate: new Date(2023, 2),  // March 2023
        endDate: new Date(2023, 8),    // September 2023
      },
    ],
    tasks: [
      'Develop user interfaces using React',
      'Create reusable, modular React components',
      'Implement state management with Redux',
      'Ensure responsive design across devices and screen sizes',
      'Translate UI/UX designs into high-quality user experiences',
      'Style applications with CSS, SCSS, or styled-components',
      'Build and integrate interactive charts and data-visualization components',
    ],
  },
  {
    company: 'StatsBomb',
    location: 'Hybrid',
    positions: [
      {
        title: 'Data Collector – Team Live',
        startDate: new Date(2021, 7),  // August 2021
        endDate: new Date(2022, 9),    // October 2022
      },
    ],
    tasks: [
      'Collect player data from matches',
      'Work with the live-data team to capture and analyze in-game events',
    ],
  },
  {
    company: 'Bigo Live',
    location: 'Remote',
    positions: [
      {
        title: 'Content Reviewer',
        startDate: new Date(2020, 5),  // June 2020
        endDate: new Date(2020, 7),    // August 2020
      },
    ],
    tasks: [
      'Review user-generated content for community standards and quality',
    ],
  },
  {
    company: 'Saudi Technology',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Help Desk',
        startDate: new Date(2019, 7),  // August 2019
        endDate: new Date(2019, 9),    // October 2019
      },
    ],
    tasks: [
      'Troubleshoot and repair computers, networks, and printers',
      'Manage user accounts and permissions',
    ],
  },
];


export const educations = [
    {
        degree: 'Bachelor’s degree',
        school: 'Computers and Artificial Intelligence from Helwan University',
        startDate: new Date(2018, 8),
        endDate: new Date(2022, 5),
        location: 'Cairo, Egypt',
    },
    {
        degree: 'Certificate from ITI',
        school: 'Front End Cross mobile Platfotm',
        startDate: new Date(2022, 10),
        endDate: new Date(2023, 4),
        location: 'Cairo, Egypt',
    },
];

export const dessertImages = [
    {
        src: '/assets/images/desserts/iti.jpg',
        altText: 'iti certificate',
        value: 'iti certificate',
        label: 'iti certificate',
    },
    {
        src: '/assets/images/desserts/graduation.jpg',
        altText: 'graduation certificate',
        value: 'graduation certificate',
        label: 'graduation certificate',
    },
    {
        src: '/assets/images/desserts/linux.jpg',
        altText: 'Advanced Linux 2 certificate',
        value: 'Advanced Linux 2 certificate',
        label: 'Advanced Linux 2 certificate',
    },
    {
        src: '/assets/images/desserts/dg.jpg',
        altText: 'Oracle Dataguard certificate',
        value: 'Oracle Dataguard  certificate',
        label: 'Oracle Dataguard  certificate',
    },
  
];

export const generalServices = [
     {
    title: 'Database Installation & Configuration',
    description: 'Install and configure Oracle Database (12c/19c), ASM, Grid Infrastructure, and RAC nodes to meet your environment requirements.',
  },
  {
    title: 'Backup & Recovery Strategy',
    description: 'Design and implement RMAN‐based and Data Pump (expdp/impdp) backup strategies, author automated backup scripts, and perform efficient restores and point-in-time recoveries.',
  },
  {
    title: 'High Availability & Disaster Recovery',
    description: 'Configure and manage Data Guard, Active Data Guard, and Oracle RAC to ensure maximum uptime and rapid failover in critical environments.',
  },
  {
    title: 'Performance Tuning & Optimization',
    description: 'Analyze SQL execution plans, optimize instance parameters, and use AWR/ASH reports to boost database throughput and reduce response times.',
  },
  {
    title: 'Patching & Upgrades',
    description: 'Plan and apply Oracle Patch Set Updates (PSUs), Grid Infrastructure patches, and major upgrades while minimizing downtime.',
  },
  {
    title: 'Monitoring & Proactive Maintenance',
    description: 'Use OEM (Oracle Enterprise Manager) and custom scripts for continuous health checks, alert tuning, capacity planning, and proactive issue remediation.',
  },
  {
    title: 'ASM & Storage Management',
    description: 'Manage ASM disk groups, rebalance operations, and storage tiering to ensure optimal I/O performance and space utilization.',
  },
  {
    title: 'Security & Compliance',
    description: 'Implement database security best practices: user roles, privileges, encryption (TDE), audit policies, and regular security assessments.',
  },
  {
    title: 'Oracle Engineered Systems',
    description: 'Administer Exadata, SuperCluster, and Oracle Private Cloud Appliance environments, including cell server patching, smart scans, and storage management.',
  },
  {
    title: 'Middleware & Application Support',
    description: 'Install and troubleshoot Oracle WebLogic domains, JDBC data sources, and integrate with Ellucian Banner or other enterprise applications.',
  },
];

export const specialties = [
     {
    title: 'Database Installation & Configuration',
    description: 'Install and configure Oracle Database (12c/19c), ASM, Grid Infrastructure, and RAC nodes to meet your environment requirements.',
  },
  {
    title: 'Backup & Recovery Strategy',
    description: 'Design and implement RMAN‐based and Data Pump (expdp/impdp) backup strategies, author automated backup scripts, and perform efficient restores and point-in-time recoveries.',
  },
  {
    title: 'High Availability & Disaster Recovery',
    description: 'Configure and manage Data Guard, Active Data Guard, and Oracle RAC to ensure maximum uptime and rapid failover in critical environments.',
  },
  {
    title: 'Performance Tuning & Optimization',
    description: 'Analyze SQL execution plans, optimize instance parameters, and use AWR/ASH reports to boost database throughput and reduce response times.',
  },
  {
    title: 'Patching & Upgrades',
    description: 'Plan and apply Oracle Patch Set Updates (PSUs), Grid Infrastructure patches, and major upgrades while minimizing downtime.',
  },
  {
    title: 'Monitoring & Proactive Maintenance',
    description: 'Use OEM (Oracle Enterprise Manager) and custom scripts for continuous health checks, alert tuning, capacity planning, and proactive issue remediation.',
  },
  {
    title: 'ASM & Storage Management',
    description: 'Manage ASM disk groups, rebalance operations, and storage tiering to ensure optimal I/O performance and space utilization.',
  },
  {
    title: 'Security & Compliance',
    description: 'Implement database security best practices: user roles, privileges, encryption (TDE), audit policies, and regular security assessments.',
  },
  {
    title: 'Oracle Engineered Systems',
    description: 'Administer Exadata, SuperCluster, and Oracle Private Cloud Appliance environments, including cell server patching, smart scans, and storage management.',
  },
  {
    title: 'Middleware & Application Support',
    description: 'Install and troubleshoot Oracle WebLogic domains, JDBC data sources, and integrate with Ellucian Banner or other enterprise applications.',
  },
];
