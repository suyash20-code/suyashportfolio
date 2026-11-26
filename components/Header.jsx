import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import clsx from "clsx";
import { Ovo } from "next/font/google";
import { motion } from "motion/react";

const OvoFont = Ovo({ subsets: ["latin"], weight: ["400"] });

const Header = () => {
  return (
    <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4">
      <motion.div
        className="mt-20"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        <Image
          src={assets.suaysh_profile}
          alt="Suyash Padwal"
          className="rounded-full w-32"
        />
      </motion.div>

      <motion.h3
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={clsx(
          OvoFont.className,
          "flex items-end gap-2 text-xl md:text-2xl mb-3",
        )}
      >
        Hi! I'm Suyash Padwal
        <Image src={assets.hand_icon} alt="" className="w-6" />
      </motion.h3>

      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className={clsx(
          OvoFont.className,
          "text-3xl sm:text-6xl lg:text-[66px]",
        )}
      >
        Technical Lead
      </motion.h1>

      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className={clsx(OvoFont.className, "text-xl sm:text-2xl")}
      >
        Leading Ideas, Building Products, Creating Impact
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className={clsx(OvoFont.className, "max-w-2xl mx-auto")}
      >
        I’m passionate about turning ideas into meaningful digital products. I
        enjoy working closely with clients to understand their requirements,
        collaborating with our founder to plan and shape projects, and guiding
        the development process from idea to launch. I love solving real-world
        problems, exploring new technologies, and building scalable web and
        mobile applications that deliver great user experiences.
      </motion.p>

      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          href="/Suyash_Padwal_Resume.pdf"
          download
          className="px-10 py-3 border border-gray-500 rounded-full flex items-center gap-2"
        >
          My Resume
          <Image src={assets.download_icon} alt="" className="w-4" />
        </motion.a>
      </div>
    </div>
  );
};

export default Header;
