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
      className="w-full px-[12%] py-0 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.h4
        className={clsx(OvoFont.className, "text-center mb-2 text-lg")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        Introduction
      </motion.h4>

      <motion.h2
        className={clsx(OvoFont.className, "text-center text-5xl")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        About me
      </motion.h2>

      <motion.div
        className="flex w-full flex-col lg:flex-row items-center gap-20 my-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="w-60 sm:w-80 rounded-3xl max-w-none"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src={assets.suaysh_profile}
            className="w-full rounded-3xl"
            alt="Suyash Padwal"
          />
        </motion.div>

        <motion.div
          className="flex-1 -mt-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className={clsx(OvoFont.className, "text-center mb-10 max-w-2xl")}>
            I’m someone who enjoys taking ideas from rough sketches to finished
            products. I like exploring different approaches, figuring out how
            things work, and finding better ways to solve problems. I believe in
            taking ownership, learning continuously, sharing ideas, and helping
            the people around me grow. Beyond writing code, I enjoy the
            challenges and creativity that come with building something
            meaningful.
          </p>

          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, staggerChildren: 0.15 }}
          >
            {infoList.map(({ icon, iconDark, title, description }, index) => (
              <motion.li
                key={index}
                className="flex items-start gap-5 p-5 my-2 rounded-xl border border-gray-300 transition-all duration-300 hover:border-black hover:bg-gray-50 hover:shadow-md dark:hover:border-white dark:hover:bg-white/5"
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-purple-50 dark:bg-white/5">
                  <Image
                    src={icon}
                    alt={title}
                    className="w-7 h-7 object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-black mb-2 group-hover:text-purple-600">
                    {title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-500 text-sm leading-6">
                    {description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <motion.h4
            className={clsx(OvoFont.className, "my-6 mt-10 text-gray-700")}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.5 }}
          >
            Tools I use
          </motion.h4>

          <motion.ul
            className="flex items-center gap-3 sm:gap-5 -mt-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            {toolsData.map((tool, index) => (
              <motion.li
                key={index}
                className="flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500"
                whileHover={{ scale: 1.1 }}
              >
                <Image src={tool} alt="Tool" className="w-5 sm:w-7" />
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default About;
