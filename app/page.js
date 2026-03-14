"use client";

import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Social from "@/components/Social";

const stats = [
  { num: 0, text: "Years of Experience" },
  { num: 3, text: "Projects Completed" },
  { num: 15, text: "Technologies Mastered" },
  { num: 200, text: "Code Commits" },
];

export default function Home() {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          {/* Text side */}
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl">Software Developer</span>
            <h1 className="h1 mb-6">
              Hello I am<br />
              <span className="text-accent">Aneesh Srinivas</span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80">
              I build innovative systems that drive real impact for communities and organizations.
            </p>

            {/* Buttons + social */}
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <a href="/cv.pdf" download>
                <Button
                  variant="outline"
                  size="lg"
                  className="uppercase flex items-center gap-2"
                >
                  <span>Download CV</span>
                  <FiDownload className="text-xl" />
                </Button>
              </a>
              <div className="mb-8 xl:mb-0">
                <Social
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { delay: 2, duration: 0.4, ease: "easeIn" },
              }}
            >
              <div className="relative w-[298px] h-[298px] xl:w-[498px] xl:h-[498px]">
                <div className="absolute inset-0 rounded-full bg-accent/10 border border-accent/20" />
                <Image
                  src="/photo.jpeg"
                  priority
                  quality={100}
                  fill
                  alt="Aneesh Srinivas"
                  className="object-contain rounded-full mix-blend-lighten"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-6 xl:gap-0 max-w-[80vw] mx-auto xl:max-w-none xl:mx-0 pb-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="flex-1 flex gap-4 items-center justify-center xl:justify-start"
            >
              <CountUp
                end={item.num}
                duration={5}
                delay={2}
                className="text-4xl xl:text-6xl font-extrabold text-white"
              />
              <p
                className={`${
                  item.text.length < 15 ? "max-w-[100px]" : "max-w-[150px]"
                } leading-snug text-white/80`}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
