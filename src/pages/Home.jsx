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
            splashMessage={'Sherif Hesham – Oracle Database & Full-Stack Developer'}
            isDarkMode={isDarkMode}
            isErrorMode={false}
        />
        <section className="w-[100%] flex flex-col flex-nowrap items-center justify-center gap-7 px-mobileBound sm:px-8 sm:gap-8 md:gap-9 lg:gap-10">
            <h1 className="text-center max-w-[22em]">
                Bridging Performance with Seamless Digital Solutions
            </h1>
            <p className="text-justify">
                Hi, I’m Sherif — a database administrator and full-stack developer with a passion
                for creating resilient, high-performance systems and elegant web applications.
                Whether architecting a backup strategy for an Oracle database or building a modern
                React dashboard, I bring precision, clarity, and a user-first mindset to every
                project. Let’s build solutions that not only work — but endure.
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
