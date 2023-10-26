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
    {
        id: 'Services',
        href: '/services',
    },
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
    {
        title: 'Kalaks Website',
        src: '/assets/images/projects/kalaks.jpg',
        altText: 'Screenshot of Blended Concoctions home page',
        ariaLabel: "Opens modal window with more information about the Blended Concoctions web project",
        details: {
            description:"Kalaks is your destination for everything about cars. Our app is designed toprovide a comprehensive platform for car enthusiasts, drivers, and car shoppers to explore and discover all the information they need about cars,from browsing new and used cars, to finding nearby driving schools, maintenance centers, and cool car accessories",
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
                    title: 'jQuery',
                    Icon: Icons.JQueryIcon,
                },
            ],
            url: "https://blended-concoctions.netlify.app/",
            githubUrl: "https://github.com/edwardpark1/coffee-shop",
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
    }
]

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
                Icon: Icons.HtmlIcon,
            },
            {
                title: 'CSS',
                Icon: Icons.CSSIcon,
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
        company: 'ITD',
        location: 'cairo, Egypt',
        positions: [
            {
                title: 'Freelancing Full-Stack Software Engineer',
                startDate: "March ",
                endDate: 'Septemper  2023',
            },
        ],
        tasks: [
            "Collaborate directly with clients to gather project requirements, provide regular updates, and deliver solutions that tailored to their specific needs",
            "Conduct competitor analysis to identify clients' opportunities for differentiation and growth",
            "Leverage strong problem-solving skills to troubleshoot and resolve technical challenges, resulting in seamless and functional websites",
            "Demonstrate expertise in designing custom WordPress themes and plugins, enhancing website functionality and user interactivity",
        ],
    },
    {
        company: 'Stats Bomb',
        location: 'Hybrid',
        positions: [
            {
                title: 'Data Collector - Analysis',
                startDate: new Date(2021, 10),
                endDate: new Date(2022, 10),
            },
        ],
        tasks: [
            "Collecting Players Data From Matches they played ",
            "Work with Team Live that Collect and analyze the data from live match ",
        ],
    },
    {
        company: 'Saudi Technology ',
        location: 'Cairo, Egypt',
        positions: [
            {
                title: 'Help Desk ',
                startDate: new Date(2019, 7),
                endDate: new Date(2019, 10),
            },
        ],
        tasks: [
            "Fix Computers , Network , Printers , Accounts ",
         
        ],
    },
];

export const extracurriculars = [
    {
        company: 'CAF International Organization',
        location: 'Cairo',
        positions: [
            {
                title: 'Cermonies Performer',
                startDate: new Date(2019, 5),
                endDate: new Date(2019, 6),
            },
           
        ],
        tasks: [
            "Organizing the entry of teams and fans",
      
        ],
    },
    {
        company: 'Minders',
        location: 'Cairo',
        positions: [
            {
                title: 'Digital Volunteer',
                startDate: new Date(2020, 3),
                endDate:  new Date(2020, 8),
            },
        ],
        tasks: [
            "Making photo designs, editing videos, and performing some acting roles",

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
  
];

export const generalServices = [
    {
        title: 'Consulting and Strategy',
        description: "I work closely alongside you to understand your goals, target audience, and business objectives. Using this insight, I develop a strategic plan designed to seamlessly transform your goals into a captivating digital presence.",
        Icon: Icons.HandshakeIcon,
    },
    {
        title: 'Branding',
        description: "Let's craft a distinctive visual identity that resonates with your brand. An identity that not only establishes a strong visual presence, but also forges a profound connection with your audience, fostering a sense of trust and authenticity.",
        Icon: Icons.BrightIdeaIcon,
    },
    {
        title: 'Competitor Analysis',
        description: "Through my competitor analysis service, I delve deep into the strategies employed within your industry or niche. Armed with this insight, you gain a distinct advantage, positioning yourself uniquely from others.",
        Icon: Icons.TargetIcon,
    },
    {
        title: 'Front-End Development',
        description: "Infusing artistry into functionality, my web design prowess creates visually stunning and intuitive interfaces that captivate your audience. Aesthetics and usability should go hand in hand.",
        Icon: Icons.WebDesignIcon,
    },
    {
        title: 'Back-End Development',
        description: "Fueling your website's functionality behind the scenes, I create dynamic processes that bridge your business requirements and your website. Expect nothing less than efficient, user-friendly functionality that adds value to their experience.",
        Icon: Icons.ServerIcon,
    },
    {
        title: 'Responsive Design',
        description: "Your website will be flawlessly showcased across all screens for optimal viewing experience. Responsive design ensures your online presence adapts seamlessly to devices of all sizes.",
        Icon: Icons.DesktopMobileIcon,
    },
];

export const specialties = [
    {
        title: 'Web Hosting and Deployment',
        Icon: Icons.DatabaseIcon,
    },
    {
        title: 'API Development and Integration',
        Icon: Icons.APIIcon,
    },
    {
        title: 'Custom Web Applications',
        Icon: Icons.ProgrammingIcon,
    },
    {
        title: 'Portfolio Websites',
        Icon: Icons.PortfolioIcon,
    },
    {
        title: 'CMS Development and Customization',
        Icon: Icons.WebContentIcon,
    },
    {
        title: 'Web Performance Optimization',
        Icon: Icons.RocketIcon,
    },
    {
        title: 'Website Maintenance',
        Icon: Icons.ToolsIcon,
    },
    {
        title: 'Website Migration',
        Icon: Icons.LeftRightArrowsIcon,
    },
];
