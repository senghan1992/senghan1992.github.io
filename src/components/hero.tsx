"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";

interface HeroProps {
  name: string;
  title: string;
  bio: string;
  profileImage: string;
  email: string;
  github: string;
  linkedin: string;
}

export function Hero({
  name,
  title,
  bio,
  profileImage,
  email,
  github,
  linkedin,
}: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="order-2 lg:order-1 flex flex-col items-start gap-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for opportunities
          </motion.div>

          <div className="space-y-4">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground">
              Hello, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                {name}
              </span>
            </h1>
            <h2 className="text-2xl lg:text-3xl font-medium text-muted-foreground">
              {title}
            </h2>
          </div>

          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            {bio}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium transition-all hover:bg-primary/90 hover:scale-105"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
            <div className="flex gap-2">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border bg-background hover:bg-accent transition-all hover:scale-105"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border bg-background hover:bg-accent transition-all hover:scale-105"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
        >
          <div className="relative w-72 h-72 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-[2rem] rotate-6 opacity-20 blur-2xl" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-[2rem] rotate-6" />
            <div className="absolute inset-0 bg-background rounded-[2rem] rotate-0 transition-transform hover:-rotate-2 duration-300 overflow-hidden border-2 border-border/50">
              <Image
                src={profileImage}
                alt={name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
