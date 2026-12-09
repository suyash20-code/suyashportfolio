"use client";

import React, { useRef } from "react";
import { Ovo } from "next/font/google";
import clsx from "clsx";
import { serviceData } from "@/assets/assets";
import Image from "next/image";
import { motion } from "motion/react";

const OvoFont = Ovo({ subsets: ["latin"], weight: ["400"] });

const Services = () => {
  const servicesRef = useRef(null);

  const scrollServices = (direction) => {
    if (!servicesRef.current) return;

    const scrollAmount = servicesRef.current.clientWidth * 0.8;

    servicesRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <motion.div
      id="services"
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
        What I offer
      </motion.h4>

      <motion.h2
        className={clsx(OvoFont.className, "text-center text-5xl")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        My Services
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
        I’m a Full-Stack Developer from Pune, currently working at BlitzCode
        Systems, specializing in building high-performance, user-friendly web
        and mobile applications.
      </motion.p>

      {/* Services Cards */}
      <div className="my-10">
        <motion.div
          ref={servicesRef}
          className="
            flex gap-4
            overflow-x-auto overflow-y-hidden
            snap-x snap-mandatory
            pb-4
            -mx-5 px-5
            scrollbar-hide

            sm:mx-0 sm:px-0
            sm:grid sm:grid-cols-2
            lg:grid-cols-3
            sm:overflow-visible
            sm:snap-none
          "
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          {serviceData.map(({ icon, title, description, link }, index) => (
            <motion.div
              key={index}
              className="
                border border-gray-400 rounded-lg
                px-6 py-8 sm:py-10
                cursor-pointer
                hover:bg-[#fcf4ff]
                hover:-translate-y-1
                duration-500
                hover:shadow-md shadow-black
                min-w-[85%] sm:min-w-0
                snap-center
              "
              whileHover={{ scale: 1.02 }}
            >
              <Image src={icon} alt={title} className="w-10" />

              <h3 className="text-lg my-4 text-gray-700">{title}</h3>

              <p className="text-gray-600 text-sm leading-5">{description}</p>

              <a href={link} className="flex items-center gap-2 text-sm mt-5">
                Read more
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile Navigation Buttons */}
        <div className="flex sm:hidden justify-center items-center gap-3 mt-5">
          {/* Previous */}
          <button
            type="button"
            onClick={() => scrollServices("left")}
            aria-label="Previous services"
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

          {/* Next */}
          <button
            type="button"
            onClick={() => scrollServices("right")}
            aria-label="Next services"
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

export default Services;
