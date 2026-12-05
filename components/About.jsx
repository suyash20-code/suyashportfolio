"use client";

import React from "react";
import clsx from "clsx";
import Image from "next/image";
import { Ovo } from "next/font/google";
import { assets, infoList, toolsData } from "@/assets/assets";
import { motion } from "motion/react";

const OvoFont = Ovo({ subsets: ["latin"], weight: ["400"] });

const About = () => {
  return (
    <motion.div
      id="about"
      className="w-full px-5 sm:px-8 md:px-[8%] lg:px-[12%] py-10 scroll-mt-20 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Section Heading */}
      <motion.h4
        className={clsx(OvoFont.className, "text-center mb-2 text-lg")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        Introduction
      </motion.h4>

      <motion.h2
        className={clsx(
          OvoFont.className,
          "text-center text-3xl sm:text-4xl lg:text-5xl",
        )}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        About me
      </motion.h2>

      {/* About Content */}
      <motion.div
        className="flex w-full flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-20 my-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Profile Image */}
        <motion.div
          className="w-48 sm:w-64 lg:w-80 shrink-0 rounded-3xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src={assets.suaysh_profile}
            className="w-full h-auto rounded-3xl"
            alt="Suyash Padwal"
            sizes="(max-width: 640px) 192px, (max-width: 1024px) 256px, 320px"
          />
        </motion.div>

        {/* About Details */}
        <motion.div
          className="flex-1 min-w-0 w-full mt-0 lg:-mt-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {/* Introduction */}
          <p
            className={clsx(
              OvoFont.className,
              "text-center mb-8 sm:mb-10 max-w-2xl mx-auto px-2 sm:px-0 text-sm sm:text-base leading-7",
            )}
          >
            I’m someone who enjoys taking ideas from rough sketches to finished
            products. I like exploring different approaches, figuring out how
            things work, and finding better ways to solve problems. I believe in
            taking ownership, learning continuously, sharing ideas, and helping
            the people around me grow. Beyond writing code, I enjoy the
            challenges and creativity that come with building something
            meaningful.
          </p>

          {/* Information Cards */}
          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 lg:gap-x-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, staggerChildren: 0.15 }}
          >
            {infoList.map(({ icon, title, description }, index) => (
              <motion.li
                key={index}
                className="flex items-start gap-3 sm:gap-5 p-4 sm:p-5 rounded-xl border border-gray-300 transition-all duration-300 hover:border-black hover:bg-gray-50 hover:shadow-md dark:hover:border-white dark:hover:bg-white/5"
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-purple-50 dark:bg-white/5">
                  <Image
                    src={icon}
                    alt={title}
                    className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-black mb-2">{title}</h3>

                  <p className="text-gray-600 dark:text-gray-500 text-sm leading-6">
                    {description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          {/* Tools Heading */}
          <motion.h4
            className={clsx(
              OvoFont.className,
              "my-6 mt-10 text-gray-700 text-center sm:text-left",
            )}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.5 }}
          >
            Tools I use
          </motion.h4>

          {/* Tools List */}
          <motion.ul
            className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-5 -mt-2 w-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            {toolsData.map((tool, index) => (
              <motion.li
                key={index}
                className="flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 shrink-0 border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500"
                whileHover={{ scale: 1.1 }}
              >
                <Image
                  src={tool}
                  alt={`Tool ${index + 1}`}
                  className="w-5 sm:w-7 h-auto object-contain"
                />
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default About;
