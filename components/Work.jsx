"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Ovo } from "next/font/google";
import clsx from "clsx";
import { assets, workData } from "@/assets/assets";
import { motion } from "motion/react";

const OvoFont = Ovo({ subsets: ["latin"], weight: ["400"] });

const Work = () => {
  const projectsRef = useRef(null);

  const scrollProjects = (direction) => {
    if (!projectsRef.current) return;

    const scrollAmount = projectsRef.current.clientWidth * 0.8;

    projectsRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <motion.div
      id="work"
      className="w-full px-[12%] py-10 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Heading */}
      <motion.h4
        className={clsx(OvoFont.className, "text-center mb-2 text-lg")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        My portfolio
      </motion.h4>

      <motion.h2
        className={clsx(OvoFont.className, "text-center text-5xl")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        My work
      </motion.h2>

      <motion.p
        className={clsx(
          OvoFont.className,
          "text-center max-w-2xl mx-auto mt-5 mb-12",
        )}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        Welcome to my web and app development portfolio! Explore a collection of
        projects showcasing my experience in front-end and mobile application
        development.
      </motion.p>

      {/* Projects */}
      <div className="relative my-10">
        {/* Project Cards */}
        <motion.div
          ref={projectsRef}
          className="
  flex gap-5
  overflow-x-auto overflow-y-hidden
  snap-x snap-mandatory
  scroll-smooth
  pb-4
 
  scrollbar-hide
  items-center
"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          {workData.map((project, index) => {
            const isLastSingleCard =
              workData.length % 4 === 1 && index === workData.length - 1;

            return (
              <motion.a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
  aspect-square
  w-[75vw] min-w-[75vw]
  sm:w-[280px] sm:min-w-[280px]
  lg:w-[300px] lg:min-w-[300px]
  bg-no-repeat bg-cover bg-center
  rounded-lg relative cursor-pointer group
  overflow-hidden snap-center shrink-0
"
                style={{
                  backgroundImage: `url(${project.bgImage})`,
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full"
                >
                  {/* Project Details */}
                  <div
                    className="
                      bg-white w-10/12 rounded-md
                      absolute bottom-3 sm:bottom-4
                      left-1/2 -translate-x-1/2
                      py-2.5 px-3 sm:px-4
                      flex items-center justify-between gap-2
                      duration-500 group-hover:bottom-6
                    "
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-sm">{project.title}</p>

                      <p className="text-gray-700 text-xs line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    {/* Arrow Icon */}
                    <div
                      className="
                        shrink-0 border rounded-full border-black
                        w-8 aspect-square
                        flex items-center justify-center
                        shadow-[2px_2px_0_#000]
                        group-hover:bg-lime-300 transition
                      "
                    >
                      <Image src={assets.send_icon} alt="" className="w-4" />
                    </div>
                  </div>
                </motion.div>
              </motion.a>
            );
          })}
        </motion.div>
        {/* Carousel Navigation - Center */}
        <div className="flex justify-center items-center gap-3 mt-3">
          {/* Previous Button */}
          <button
            type="button"
            onClick={() => scrollProjects("left")}
            aria-label="Previous projects"
            className="
      w-10 h-10 rounded-full
      bg-white shadow-md border border-gray-300
      flex items-center justify-center
      hover:bg-lime-300 hover:border-black
      active:scale-90 transition-all duration-300
    "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={() => scrollProjects("right")}
            aria-label="Next projects"
            className="
      w-10 h-10 rounded-full
      bg-white shadow-md border border-gray-300
      flex items-center justify-center
      hover:bg-lime-300 hover:border-black
      active:scale-90 transition-all duration-300
    "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Work;
