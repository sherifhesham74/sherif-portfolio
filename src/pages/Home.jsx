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
            splashMessage={'Sherif Hesham Database Administrator'}
            isDarkMode={isDarkMode}
            isErrorMode={false}
        />
        <section className="w-[100%] flex flex-col flex-nowrap items-center justify-center gap-7 px-mobileBound sm:px-8 sm:gap-8 md:gap-9 lg:gap-10">
            <h1 className="text-center max-w-[22em]">
                Motivated Database Administrator with 3.5 years of experience in Oracle database administration and production support.
            </h1>
            <p className="text-justify">
                Hi, I’m Sherif — a Database Administrator with 3.5 years of hands-on experience in Oracle database
                administration, performance tuning, troubleshooting, and production support. I work with Oracle 12c/19c/21c,
                RAC, ASM, Grid Infrastructure, RMAN, Data Guard, and WebLogic, with additional hands-on experience in
                PostgreSQL, MySQL, and MongoDB.
                I currently work at AMAN Holding, administering and supporting Oracle, PostgreSQL, MySQL, and MongoDB
                environments. Previously, at FAB Misr (via Raya Data Center), I supported Oracle databases critical to banking
                operations, including AIX installation with Oracle Database and Oracle RAC, Grid Infrastructure, and ASM
                installation and configuration.
                I design backup and recovery strategies using RMAN and Data Pump (expdp/impdp), handle patching and upgrades,
                and use Oracle Enterprise Manager and Oracle Wallet to keep mission-critical environments available, secure,
                and reliable, with a strong focus on data integrity.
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
