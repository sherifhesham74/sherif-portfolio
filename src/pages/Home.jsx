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
                Motivated and detail-oriented Oracle Database Administrator with 2 years of experience in database
                management.
            </h1>
            <p className="text-justify">
                Hi, I’m Sherif — a database administrator.
                Motivated and detail-oriented Junior Oracle Database Administrator with 2 years of experience in database
                management, performance tuning,
                and troubleshooting. Proficient in Oracle Database12c/19c,SQL. Demonstrated ability to manage database
                environments, ensure data integrity, and optimize system performance.
                Familiar with Oracle WebLogic middleware for installing, daily troubleshooting and monitoring .
                create the backup scripts and so the needful restore in case of need.
                Responsible for DBA activities which increase the availability of oracle databases, RAC and data guard.
                Making the backup strategy desired for backing up the database using the RMAN or the impd/expd techniques .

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
