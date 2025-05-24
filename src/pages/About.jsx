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
          alt="Profile of sherif hesham"
        />
        <p className="text-justify">
          Hello! My name is Sherif, Enthusiastic and adaptable Junior Oracle-Database Administrator with a passion for creating efficient and user-friendly web
applications. Proficient in both front-end and back-end development, I bring a strong foundation in programming,
problem-solving, and a continuous thirst for learning and growth. Committed to delivering high-quality code and
collaborating effectively in agile development environments.
        </p>
        <p className="text-justify">
        I hold a Bachelor’s degree in Computers and Artificial Intelligence from Helwan University with a very good grade 
        </p>
        <p className="text-justify">
   I took an internship from ITI as a Front-End Developer  
        </p>
        
        <p className="text-justify">
          My journey in web development is driven by the desire to make a
          meaningful impact on businesses and individuals alike. Combining my
          technical expertise, creativity, and dedication to continuous
          improvement, I strive to create compelling digital experiences that
          exceed expectations.
        </p>
        <p className="text-center">Here are  my Certificates </p>
        <CubeCarousel name="desserts" carouselImages={dessertImages} />
      </section>
    );
}
