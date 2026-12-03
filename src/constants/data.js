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
        altText: 'Screenshot of the OrangeBay website home page',
        ariaLabel: "Opens modal window with more information about the OrangeBay website project",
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
        altText: 'Screenshot of the OrangeBay dashboard',
        ariaLabel: "Opens modal window with more information about the OrangeBay dashboard project",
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
        ariaLabel: "Goes to Sherif Hesham's LinkedIn profile",
        title: 'LinkedIn Profile',
        Icon: Icons.LinkedInIcon,
    },
    {
        href: 'https://github.com/sherifhesham74',
        ariaLabel: "Goes to Sherif Hesham's GitHub profile",
        title: 'GitHub Profile',
        Icon: Icons.GitHubIcon,
    },
    {
        href: 'https://www.facebook.com/profile.php?id=100001121808434',
        ariaLabel: "Goes to Sherif Hesham's Facebook profile",
        title: 'Facebook Profile',
        Icon: Icons.TwitterIcon,
    },
];

export const techSkills = [
    {
        category: 'Databases',
        skills: [
            { title: 'Oracle 12c/19c/21c', Icon: Icons.DatabaseIcon },
            { title: 'PostgreSQL', Icon: Icons.DatabaseIcon },
            { title: 'MySQL', Icon: Icons.DatabaseIcon },
            { title: 'MongoDB', Icon: Icons.MongoDBIcon },
        ],
    },
    {
        category: 'Oracle Technologies',
        skills: [
            { title: 'RAC', Icon: Icons.ServerIcon },
            { title: 'Data Guard', Icon: Icons.ServerIcon },
            { title: 'ASM', Icon: Icons.ServerIcon },
            { title: 'RMAN', Icon: Icons.ToolsIcon },
            { title: 'Data Pump', Icon: Icons.ToolsIcon },
            { title: 'OEM', Icon: Icons.ToolsIcon },
            { title: 'Grid Infrastructure', Icon: Icons.ServerIcon },
            { title: 'WebLogic', Icon: Icons.ServerIcon },
            { title: 'Exadata', Icon: Icons.ServerIcon },
            { title: 'PCA', Icon: Icons.ServerIcon },
            { title: 'SuperCluster', Icon: Icons.ServerIcon },
            { title: 'Oracle Wallet', Icon: Icons.ToolsIcon },
        ],
    },
    {
        category: 'Operating Systems',
        skills: [
            { title: 'AIX', Icon: Icons.ServerIcon },
            { title: 'Oracle Linux', Icon: Icons.ServerIcon },
        ],
    },
    {
        category: 'Languages',
        skills: [
            { title: 'SQL', Icon: Icons.DatabaseIcon },
            { title: 'JavaScript', Icon: Icons.JavascriptIcon },
            { title: 'C#', Icon: Icons.CsharpIcon },
        ],
    },
    {
        category: 'Tools',
        skills: [
            { title: 'Git', Icon: Icons.GitIcon },
            { title: 'GitHub', Icon: Icons.GitHubIcon },
            { title: 'Postman', Icon: Icons.APIIcon },
        ],
    },
];

export const softSkills = [
    {
        title: 'Communication',
        Icon: Icons.PublicSpeakingIcon,
    },
    {
        title: 'Creativity',
        Icon: Icons.BrightIdeaIcon,
    },
    {
        title: 'Organization',
        Icon: Icons.ScheduleIcon,
    },
];

export const workExp = [
  {
    company: 'AMAN Holding',
    location: 'Maadi, Cairo, Egypt',
    positions: [
      {
        title: 'Database Administrator',
        startDate: new Date(2026, 4),
        endDate: 'Present',
      },
    ],
    tasks: [
      'Administer and support Oracle, PostgreSQL, MySQL, and MongoDB database environments',
      'Perform daily monitoring, health checks, and performance analysis (CPU, memory, storage, sessions, locks)',
      'Troubleshoot database, SQL, connectivity, and application-related issues',
      'Manage database users, roles, privileges, and access controls',
      'Perform database installation, configuration, patching, and upgrades',
      'Support database migration, provisioning, and environment setup activities',
      'Write and execute SQL queries and administrative scripts for troubleshooting and operational tasks',
      'Apply security and operational best practices; work with infrastructure and application teams to ensure availability and reliability',
      'Support application and development teams with database requirements and incidents',
    ],
  },
  {
    company: 'FAB Misr (via Raya Data Center)',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Oracle Database Administrator',
        startDate: new Date(2025, 6),
        endDate: new Date(2026, 4),
      },
    ],
    tasks: [
      'Managed and supported Oracle Database environments critical to banking operations',
      'Worked with the integrations between banking systems and their underlying databases',
      'Installed AIX and set up Oracle Database on AIX platforms',
      'Installed and configured Oracle RAC, Grid Infrastructure, and ASM',
      'Ensured high availability, performance, and data integrity across production systems',
    ],
  },
  {
    company: 'MUST University',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Oracle Database Administrator',
        startDate: new Date(2024, 11),
        endDate: new Date(2025, 6),
      },
    ],
    tasks: [
      'Responsible for DBA activities which increase the availability of Oracle databases, RAC, and Data Guard',
      'Defined backup strategies using RMAN and Data Pump (expdp/impdp); write backup scripts and perform restores as needed',
      'Took part in database, Grid, and RAC upgrades and patching',
      'Handled Oracle Support SRs and apply the recommended actions',
      'Used OEM (Oracle Enterprise Manager) for DBA tasks and proactive actions to maximize availability',
      'Worked with Oracle engineered systems (SuperCluster, PCA, and Exadata)',
      'Monitored ASM status and manage ASM disk groups',
      'Installed, monitor, and troubleshoot Oracle WebLogic middleware',
      'Familiar with Ellucian Banner',
    ],
  },
  {
    company: 'Misr Life Insurance',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Database Administrator',
        startDate: new Date(2023, 9),
        endDate: new Date(2024, 11),
      },
    ],
    tasks: [
      'Responsible for DBA activities which increase the availability of Oracle databases, RAC, and Data Guard',
      'Defined backup strategies using RMAN and Data Pump (expdp/impdp); write backup scripts and perform restores as needed',
      'Took part in database, Grid, and RAC upgrades and patching',
      'Handled Oracle Support SRs and apply the recommended actions',
      'Used OEM (Oracle Enterprise Manager) for DBA tasks and proactive actions to maximize availability',
      'Worked with Oracle engineered systems (SuperCluster, PCA, and Exadata)',
      'Monitored ASM status and manage ASM disk groups',
      'Installed, monitor, and troubleshoot Oracle WebLogic middleware',
    ],
  },
  {
    company: 'ITD Company',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Front-End Developer',
        startDate: new Date(2023, 2),
        endDate: new Date(2023, 8),
      },
    ],
    tasks: [
      'Developed user interfaces with reusable, modular React components',
      'Implemented state management with Redux',
      'Built responsive layouts across devices and screen sizes',
      'Implemented UI/UX designs following design standards',
      'Styled applications with CSS, SCSS, and styled-components',
      'Built a dashboard application',
    ],
  },
  {
    company: 'StatsBomb',
    location: 'Hybrid',
    positions: [
      {
        title: 'Data Collector – Team Live',
        startDate: new Date(2021, 7),
        endDate: new Date(2022, 9),
      },
    ],
    tasks: [
      'Collected player data from matches',
      'Worked with the live-data team to capture in-game events',
    ],
  },
  {
    company: 'Bigo Live',
    location: 'Remote',
    positions: [
      {
        title: 'Content Reviewer',
        startDate: new Date(2020, 5),
        endDate: new Date(2020, 7),
      },
    ],
    tasks: [
      'Reviewed user-generated content for community standards and quality',
    ],
  },
  {
    company: 'Saudi Technology',
    location: 'Cairo, Egypt',
    positions: [
      {
        title: 'Help Desk',
        startDate: new Date(2019, 7),
        endDate: new Date(2019, 9),
      },
    ],
    tasks: [
      'Troubleshot and repaired computers, networks, and printers',
      'Managed user accounts and permissions',
    ],
  },
  {
    company: 'CAF',
    location: 'Egypt',
    positions: [
      {
        title: 'Event Organizer',
        startDate: new Date(2019, 5),
        endDate: new Date(2019, 6),
      },
    ],
    tasks: [
      'Supported event organization and coordination',
    ],
  },
];


export const educations = [
    {
        degree: 'Bachelor’s degree – Very Good',
        school: 'Faculty of Computer Science and Artificial Intelligence, Helwan University (Major: Information Systems, Minor: Computer Science)',
        startDate: new Date(2018, 8),
        endDate: new Date(2022, 5),
        location: 'Cairo, Egypt',
    },
    {
        degree: 'Information Technology Institute (ITI)',
        school: 'Front-End Cross Mobile Platform',
        startDate: new Date(2022, 10),
        endDate: new Date(2023, 2),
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
        altText: 'Oracle Linux 8: System Administration II certificate',
        value: 'Oracle Linux 8: System Administration II certificate',
        label: 'Oracle Linux 8: System Administration II certificate',
    },
    {
        src: '/assets/images/desserts/dg.jpg',
        altText: 'Oracle Dataguard certificate',
        value: 'Oracle Data Guard certificate',
        label: 'Oracle Data Guard certificate',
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
