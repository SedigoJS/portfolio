"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, ArrowRight } from "lucide-react";

/**
 * ───────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO — single-file, dark, instrument-panel aesthetic
 * ───────────────────────────────────────────────────────────────────────────
 *  Customize me:
 *  - PROFILE: name, role, location, bio, links
 *  - WORK: your projects
 *  - CAPABILITIES: your skills
 *  Fonts (Fraunces / Inter / JetBrains Mono) load from Google Fonts below —
 *  swap the <style> @import block if you'd rather self-host them.
 * ───────────────────────────────────────────────────────────────────────────
 */

// ---------------------------------------------------------------------------
// CONTENT — edit this block, the layout below just renders it
// ---------------------------------------------------------------------------

const PROFILE = {
  name: "Joshua Sedigo",
  role: "Fullstack Web Developer | React, Next.js, TypeScript, PostgreSQL",
  location: "Rizal, Philippines",
  lat: 14.6030,
  lon: 121.3080,
  tagline:
    "I build full-stack web applications and practical automation tools, working across responsive interfaces, APIs, databases, Python scripts, and cloud deployment.",
  bio: "I work across web development, data management, and legal administration, creating user-friendly websites, maintaining accurate records, and assisting with legal documentation and administrative tasks. My focus is on delivering reliable, detail-oriented solutions that improve productivity and support business success.",
  email: "sedigojs@gmail.com",
  social: [
    { label: "GitHub", href: "https://github.com/SedigoJS" },
    { label: "CV Resume", href: "/Joshua_Sedigo_Resume.pdf", download: true },
    { label: "LinkedIn", href: "https://linkedin.com/in/joshua-sedigo-463bb2341" },
  ],
};

const WORK = [
  {
    index: "01",
    year: "2026",
    title: "Lume E-Commerce",
    description:
      "Full-stack e-commerce store with product discovery, cart management, and Stripe Checkout, backed by Prisma and PostgreSQL.",
    tags: ["Online Store", "E-commerce", "Neon PostgreSQL", "Stripe"],
    href: "https://lume-ecommerce.vercel.app/",
  },
  {
    index: "02",
    year: "2024",
    title: "LMS x AAI",
    description:
      "Learning management system for courses, assignments, and quizzes, with REST APIs and role-based access for admins, teachers, and students.",
    tags: ["Role-Based Access", "Education Platform", "Full Stack"],
    href: "https://cwd-lms.vercel.app/",
  },
  {
    index: "03",
    year: "2024",
    title: "SurfxBini",
    description:
      "Promo platform where users submit entries and staff validate them in an admin CMS, with AWS cloud storage for media and file uploads.",
    tags: ["CMS", "Admin Panel", "User Submissions", "Full Stack"],
    href: "https://bini-con.vercel.app/",
  },
  {
    index: "04",
    year: "2026",
    title: "ALAW Projects",
    description:
      "Web apps and automation tools for document processing, PDF renaming, and Excel reporting, deployed on Vercel and Cloudflare.",
    tags: ["Web Apps", "Automation", "PDF Tools", "Excel"],
    links: [
      { label: "ALAW Compile", href: "https://alawcompile.vercel.app/" },
      { label: "ALAW iMail", href: "https://alawimail.vercel.app/" },
      { label: "ALAW FDL", href: "https://alaw-fdl.vercel.app/" },
      { label: "FDL Calc", href: "https://fdlcalc.vercel.app/" },
      { label: "ALAW Campaign", href: "https://alawcampaign.vercel.app/" },
      { label: "ALAW USDA", href: "https://alawusda.vercel.app/" },
    ],
  },
  {
    index: "05",
    year: "2024",
    title: "Randomizer",
    description:
      "A spin-wheel web app for random selection used in giveaways, decisions, and interactive activities.",
    tags: ["Animations", "Dynamic UI", "Web App", "Full Stack"],
    href: "https://randomizer-cwd.vercel.app/",
  },
  {
    index: "06",
    year: "2024",
    title: "CloudCast",
