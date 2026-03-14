"use client";

import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import Link from "next/link";

const socials = [
  { icon: <FiGithub />, path: "https://github.com/aneeshsrinivas" },
  { icon: <FiLinkedin />, path: "https://www.linkedin.com/in/aneesh-srinivas/" },
  { icon: <SiLeetcode />, path: "https://leetcode.com/u/AneeshSrinivas_45/" },
  { icon: <FiMail />, path: "mailto:aneeshsrinivas2006@gmail.com" },
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => (
        <Link
          key={index}
          href={item.path}
          target="_blank"
          className={iconStyles}
        >
          {item.icon}
        </Link>
      ))}
    </div>
  );
};

export default Social;
