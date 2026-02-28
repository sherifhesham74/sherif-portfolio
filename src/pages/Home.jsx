/*
    File: Home.jsx
    Author: Ed Park
    Copyright: 2023 - Ed Park https://edpark.space
    Version: 1.0
*/

import { useOutletContext } from "react-router-dom";
import Socials from "../components/Socials";
import Projects from "../components/Projects";
// import Testimonials from "../components/Testimonials";
import SplashSection from "../components/SplashSection";
// import ContactForm from "../components/ContactForm";

export default function Home() {
    const [isDarkMode] = useOutletContext();

   return (
    <>
        <SplashSection
            splashMessage={'Sherif Hesham Oracle Database Adminstrator'}
            isDarkMode={isDarkMode}
            isErrorMode={false}
        />
        <section className="w-[100%] flex flex-col flex-nowrap items-center justify-center gap-7 px-mobileBound sm:px-8 sm:gap-8 md:gap-9 lg:gap-10">
            <h1 className="text-center max-w-[22em]">
                Motivated and detail-oriented Oracle Database Administrator with 3 years of experience in database
                management.
            </h1>
            <p className="text-justify">
                Hi, I’m Sherif — a Database Administrator.
                Motivated and detail-oriented Mid-Senior Oracle Database Administrator with 3 years of hands-on
                experience in database management, performance tuning, and troubleshooting. Proficient in Oracle Database
                12c/19c, SQL, and Oracle WebLogic middleware, with a strong ability to manage mission-critical database
                environments, ensure data integrity, and optimize system performance.
                Currently working at FAB Misr (via Raya Data Center), responsible for maintaining and supporting banking databases
                and ensuring seamless integration between banking systems and Oracle databases. Experienced in AIX installation
                with Oracle Database, as well as Oracle Grid Infrastructure (19c and 21c), RAC, and ASM installation and
                configuration.
                Hands-on experience in Database Wallet Security implementation for securing credentials and sensitive data, and
                familiar with the basics of Oracle E-Business Suite (EBS) architecture and administration. Skilled in designing and
                implementing backup and recovery strategies using RMAN and Data Pump (expdp/impdp), along with performing
                database restores and recovery when required. Dedicated to enhancing database availability, reliability, and
                performance through proactive monitoring, tuning, and automation.

            </p>
        </section>
        <section className="w-[100%] flex flex-col flex-nowrap items-center justify-center gap-7 px-mobileBound sm:px-8 sm:gap-8 md:gap-9 lg:gap-10">
            <h2>My Projects</h2>
            <Projects />
        </section>
        {/* 
        <section className="w-[100%] flex flex-col flex-nowrap items-center justify-center gap-7 px-mobileBound sm:px-8 sm:gap-8 md:gap-9 lg:gap-10">
            <h2>Testimonials</h2>
            <Testimonials />
        </section> 
        */}
        <section className="w-[100%] flex flex-col flex-nowrap items-center justify-center gap-7 px-mobileBound sm:px-8 sm:gap-8 md:gap-9 lg:gap-10">
            <h2>Contact</h2>
            <Socials />
            <p className="text-center">
                Looking for a reliable DBA Let’s connect!
            </p>
            {/* <ContactForm /> */}
        </section>
    </>
);

}
