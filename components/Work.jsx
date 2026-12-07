"use client";
import React from "react";
import Image from "next/image";
import { Ovo } from "next/font/google";
const OvoFont = Ovo({ subsets: ["latin"], weight: ["400"] });
import clsx from "clsx";
import { assets, workData } from "@/assets/assets";
import { motion } from "motion/react";

const Work = () => {
  return (
    <motion.div
      id="work"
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
        My portfolio
      </motion.h4>
      <motion.h2
        className={clsx(OvoFont.className, "text-center text-5xl ")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        My work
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
        Welcome to my web and app development portfolio! Explore a collection of
        projects showcasing my experience in front-end and mobile application
        development.
      </motion.p>

      {/* Projects */}
      <motion.div
        className="
    grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
    gap-4 lg:gap-5
    my-10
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
              className={`
          aspect-square
          w-full
          max-w-[280px]
          mx-auto
          bg-no-repeat bg-cover bg-center
          rounded-lg relative cursor-pointer group
          overflow-hidden
          ${isLastSingleCard ? "lg:col-span-4 lg:col-start-1" : ""}
        `}
              style={{ backgroundImage: `url(${project.bgImage})` }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full"
              >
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
                    <p className="font-semibold  text-sm">{project.title}</p>
                    <p className="text-gray-700 text-xs line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div
                    className="
                shrink-0 border rounded-full border-black
                w-8 aspect-square flex items-center justify-center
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
      {/* <motion.a
        href=""
        className="w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto my-20 hover:bg-[#fcf4ff] duration-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.1 }}
      >
        Show more
        <Image
          src={assets.right_arrow_bold}
          alt=""
          className="w-4 mt-1"
        ></Image>
      </motion.a> */}
    </motion.div>
  );
};

export default Work;
