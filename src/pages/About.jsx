/*
    File: About.jsx
    Author: Ed Park
    Copyright: 2023 - Ed Park https://edpark.space
    Version: 1.0
*/

import CubeCarousel from "../components/CubeCarousel";
import { dessertImages } from "../constants/data";

export default function About() {
return (
  <section className="w-[100%] mt-9 sm:mt-10 md:mt-11 flex flex-col flex-nowrap items-center justify-center gap-7 px-mobileBound sm:px-8 sm:gap-8 md:gap-9 lg:gap-10">
    <h1 className="text-center max-w-[18em]">About Sherif</h1>
    <img
      className="w-[300px] profile-border"
      src="/assets/images/projects/sherif.jpg"
      alt="Profile of Sherif Hesham"
    />
    <p className="text-justify">
      Hello! I'm Sherif, a Database Administrator with 3.5 years of hands-on experience maintaining, tuning, and securing Oracle databases, plus PostgreSQL, MySQL, and MongoDB. I specialize in Oracle 12c/19c, RAC, Data Guard, RMAN, and performance optimization.
    </p>
    <p className="text-justify">
      I hold a Bachelor’s degree in Computer Science and Artificial Intelligence from Helwan University (Information Systems major, Computer Science minor) with a Very Good grade.
    </p>
    <p className="text-justify">
      I also completed the Front-End Cross Mobile Platform program at the Information Technology Institute (ITI), and earned Oracle certificates in Data Guard and Oracle Linux 8: System Administration II.
    </p>
    <p className="text-justify">
      My journey into database administration is driven by a strong passion for data integrity, performance, and availability. I continuously work to expand my expertise in backup and recovery strategies, high availability setups, and database security.
    </p>
    <p className="text-center">Here are my Certificates</p>
    <CubeCarousel name="desserts" carouselImages={dessertImages} />
  </section>
);
}
