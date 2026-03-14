"use client";

import { motion } from "framer-motion";
import { FiMail } from "react-icons/fi";
import Social from "@/components/Social";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const info = [
  {
    icon: <FiMail />,
    title: "Email",
    description: "aneeshsrinivas2006@gmail.com",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:aneeshsrinivas2006@gmail.com?subject=Portfolio Contact from ${form.firstName} ${form.lastName}&body=${encodeURIComponent(
      form.message + "\n\nFrom: " + form.email
    )}`;
    setSent(true);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 1.4, duration: 0.4, ease: "easeIn" },
      }}
      className="py-6"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-[30px]">
          {/* Form */}
          <div className="xl:w-[54%] order-2 xl:order-none">
            <form
              className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl"
              onSubmit={handleSubmit}
            >
              <h3 className="text-4xl text-accent">Lets work together!</h3>
              <p className="text-white/60">
                Have a project in mind or just want to say hi? Fill out the
                form and I&apos;ll get back to you.
              </p>
              {/* Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  className="bg-primary text-white border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-all placeholder:text-white/40"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={handleChange}
                  className="bg-primary text-white border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-all placeholder:text-white/40"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="bg-primary text-white border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-all placeholder:text-white/40"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={handleChange}
                  className="bg-primary text-white border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-all placeholder:text-white/40"
                />
              </div>
              <textarea
                name="message"
                placeholder="Type your message here."
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
                className="bg-primary text-white border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-all resize-none placeholder:text-white/40"
              />
              <Button type="submit" size="md" className="max-w-40">
                {sent ? "Sent! ✓" : "Send message"}
              </Button>
            </form>
          </div>

          {/* Info — email only */}
          <div className="flex flex-1 items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
            <ul className="flex flex-col gap-10">
              {info.map((item, index) => (
                <li key={index} className="flex items-center gap-6">
                  <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center">
                    <div className="text-[28px]">{item.icon}</div>
                  </div>
                  <div className="flex-1">
                    <p className="text-white/60">{item.title}</p>
                    <h3 className="text-xl">{item.description}</h3>
                  </div>
                </li>
              ))}
              <li className="pt-2">
                <Social
                  containerStyles="flex gap-4"
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary transition-all duration-500"
                />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
