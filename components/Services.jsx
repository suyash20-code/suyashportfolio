"use client";
import React from "react";
import { Ovo } from "next/font/google";
const OvoFont = Ovo({ subsets: ["latin"], weight: ["400"] });
import clsx from "clsx";
import { assets, serviceData } from "@/assets/assets";
import Image from "next/image";
import { motion } from "motion/react";

const Services = () => {
  return (
    <motion.div
      id="services"
      className="w-full px-[12%] py-10 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.h4
        className={clsx(OvoFont.className, "text-center mb-2 text-lg ")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        What I offer
      </motion.h4>
      <motion.h2
        className={clsx(OvoFont.className, "text-center text-5xl ")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        My Services
      </motion.h2>
      <motion.p
        className={clsx(
          OvoFont.className,
          "text-center max-w-2xl mx-auto mt-5 mb-12 ",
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
      <motion.div
        className="
  flex gap-4 overflow-x-auto snap-x snap-mandatory
  pb-4 my-10
  -mx-5 px-5
  sm:mx-0 sm:px-0
  sm:grid sm:grid-cols-2
  lg:grid-cols-3
  sm:overflow-visible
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
    </motion.div>
  );
};

export default Services;
