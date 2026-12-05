"use client";

import React from "react";
import clsx from "clsx";
import { Ovo } from "next/font/google";
import { motion } from "motion/react";

const OvoFont = Ovo({ subsets: ["latin"], weight: ["400"] });

const experienceData = [
  {
    company: "BlitzCode Systems",
    role: "Technical Lead",
    duration: "Sep 2026 – Present",
    points: [
      "Lead end-to-end development and delivery of complex, scalable, and maintainable software projects.",
      "Drive technical decisions and system architecture while overseeing planning, implementation, testing, and maintenance.",
      "Identify and resolve production issues, technical challenges, and performance bottlenecks while improving code quality and development workflows.",
    ],
  },
  {
    company: "BlitzCode Systems",
    role: "Full Stack Developer",
    duration: "Oct 2023 – Aug 2026",
    points: [
      "Developed responsive web and mobile applications with seamless API integrations.",
      "Improved application performance, usability, and overall code quality.",
      "Collaborated with teams to deliver reliable, business-focused solutions.",
    ],
  },
  {
    company: "BlitzCode Systems",
    role: "Full Stack Developer Intern",
    duration: "Jan 2023 – Oct 2023",
    points: [
      "Built a dynamic application using the MERN stack.",
      "Gained practical experience in full-stack development and problem-solving.",
    ],
  },
  {
    company: "Recruit NXT",
    role: "Python Developer Intern",
    duration: "Sep 2022 – Jan 2023",
    points: [
      "Worked on an exam-proctoring project using Python, OpenCV, and YOLO.",
      "Contributed to detecting mobile phone and headphone usage during online exams.",
    ],
  },
  {
    company: "Neeyamo Enterprise Solutions",
    role: "Verification Specialist",
    duration: "Apr 2021 – Oct 2021",
    points: [
      "Handled employee verification and maintained accurate HR records.",
    ],
  },
  {
    company: "VibrantMinds Technologies Pvt. Ltd.",
    role: "Web Developer Intern",
    duration: "Jul 2020 – Sep 2020",
    points: [
      "Assisted with website development and maintenance using HTML, CSS, and JavaScript.",
    ],
  },
];

const WorkExperience = () => {
  return (
    <motion.section
      id="experience"
      className="w-full px-5 sm:px-8 md:px-[8%] lg:px-[12%] py-10 scroll-mt-20"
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
        Career Journey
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
        Work Experience
      </motion.h2>

      <motion.p
        className={clsx(
          OvoFont.className,
          "text-center text-gray-700 max-w-2xl mx-auto mt-5 mb-10 sm:mb-12 text-sm sm:text-base leading-7",
        )}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        A journey of continuous learning, building products, and growing through
        different roles and responsibilities.
      </motion.p>

      {/* Mobile Premium Cards */}
      <div className="md:hidden max-w-xl mx-auto flex flex-col gap-5">
        {experienceData.map((experience, index) => (
          <motion.div
            key={`${experience.company}-${experience.role}`}
            className="border border-gray-300 rounded-2xl p-5 sm:p-6"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            {/* Card Top */}
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs tracking-widest text-gray-500 font-medium">
                EXPERIENCE {String(index + 1).padStart(2, "0")}
              </span>

              {index === 0 && (
                <span className="text-xs text-gray-600 border border-gray-300 rounded-full px-3 py-1">
                  Current
                </span>
              )}
            </div>

            {/* Role */}
            <h3
              className={clsx(
                OvoFont.className,
                "text-2xl sm:text-3xl text-black leading-tight",
              )}
            >
              {experience.role}
            </h3>

            {/* Company */}
            <p className="text-sm text-gray-500 mt-2">{experience.company}</p>

            {/* Divider */}
            <div className="border-t border-gray-200 my-5" />

            {/* Duration */}
            <div className="flex items-center gap-2 mb-5">
              <span className="text-sm text-gray-600">
                {experience.duration}
              </span>
            </div>

            {/* Responsibilities */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-black">
                Key responsibilities
              </h4>

              {experience.points.map((point, pointIndex) => (
                <div key={pointIndex} className="flex items-start gap-3">
                  <span className="text-xs text-gray-500 font-medium mt-1 shrink-0 tabular-nums">
                    {String(pointIndex + 1).padStart(2, "0")}
                  </span>

                  <p className="text-sm text-gray-600 leading-6">{point}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Desktop Timeline */}
      <div className="hidden md:block max-w-4xl mx-auto">
        <div className="relative border-l border-gray-300 dark:border-gray-700 ml-2 sm:ml-4">
          {experienceData.map((experience, index) => (
            <motion.div
              key={`${experience.company}-${experience.role}`}
              className="relative pl-7 sm:pl-10 pb-9 last:pb-0"
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[6px] top-6 w-3 h-3 rounded-full bg-black dark:bg-white ring-4 ring-white dark:ring-[#11001F]" />

              {/* Experience Card */}
              <div className="border border-gray-300 dark:border-white/10 rounded-xl p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3
                      className={clsx(OvoFont.className, "text-xl text-black")}
                    >
                      {experience.role}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {experience.company}
                    </p>
                  </div>

                  <span className="text-sm text-gray-600 sm:text-right">
                    {experience.duration}
                  </span>
                </div>

                <ul className="space-y-2">
                  {experience.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="flex items-start gap-3 text-sm text-gray-600 leading-6"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default WorkExperience;
