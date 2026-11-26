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
      className="w-full px-[12%] py-10 scroll-mt-20"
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
        className={clsx(OvoFont.className, "text-center text-5xl")}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        Work Experience
      </motion.h2>

      <motion.p
        className={clsx(
          OvoFont.className,
          "text-center text-gray-700  max-w-2xl mx-auto mt-5 mb-12",
        )}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        A journey of continuous learning, building products, and growing through
        different roles and responsibilities.
      </motion.p>

      {/* Experience Timeline */}
      <div className="max-w-4xl mx-auto">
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
                      className={clsx(OvoFont.className, "text-xl text-black ")}
                    >
                      {experience.role}
                    </h3>

                    <p className="text-sm text-gray-500  mt-1">
                      {experience.company}
                    </p>
                  </div>

                  <span className="text-sm text-gray-600  sm:text-right">
                    {experience.duration}
                  </span>
                </div>

                <ul className="space-y-2">
                  {experience.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="flex items-start gap-3 text-sm text-gray-600  leading-6"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                      {point}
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
