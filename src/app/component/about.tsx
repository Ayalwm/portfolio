'use client';
import React from "react";
import Image from "next/image";

const experience = [
  {
    role: "Co-founder & Software Developer",
    company: "Finot Technologies",
    place: "Bahir Dar, Ethiopia",
    period: "Aug 2026 – Present",
    logo: null,
    points: [
      "Co-founded with my two teammates from the cafeteria order-system project",
      "Build Tibeb, a bilingual shop-management app for tailors, published on Google Play as “Tailors”",
      "Offline-first sync with idempotent replay, so orders and payments are never duplicated or lost",
      "Security hardening: Keystore-backed PIN storage, bcrypt on the server, lockout and throttling",
      "Flutter, NestJS, PostgreSQL, Docker",
    ],
  },
  {
    role: "Junior Full-Stack Developer",
    company: "Bekur Technologies",
    place: "Bahir Dar, Ethiopia",
    period: "Jul 2025 – Oct 2025",
    logo: null,
    points: [
      "Built payment verification for CBE, BOA and Telebirr transactions",
      "Turned Figma designs into mobile UI with React Native and Flutter",
      "Testing, debugging and feature work",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Simtrak Solutions",
    link: "https://simtrak.in/",
    place: "Remote (India), part-time",
    period: "Oct 2024 – Nov 2025",
    logo: "/image/simtrak.png",
    points: [
      "Built structured error reporting from React/Next.js and FastAPI into the team's Mattermost channel",
      "Frontend and backend features, API integration, testing and debugging on the Storewise web app",
    ],
  },
];

const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "Dart", "C++"] },
  { group: "Frontend & mobile", items: ["React", "Next.js", "React Native", "Flutter", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "NestJS", "FastAPI", "Django"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL"] },
  { group: "Tools", items: ["Git", "Docker", "Linux", "REST APIs"] },
];

const training = [
  { name: "AI & Data Science Summer School", detail: "University of Hamburg, Bahir Dar University & AASTU", year: "2024" },
  { name: "Full-Stack & Mobile App Development", detail: "Minab IT / HaHuJobs & BDIT Career Center", year: "2024" },
  { name: "SheCodes / SheCodes Plus", detail: "Web development, JavaScript & APIs", year: "2024" },
  { name: "Mastercard Foundation Scholar (FAWE)", detail: "Tana Haik Secondary School, top of my cohort", year: "High school" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-light mb-4">
            About <span className="text-blue-400">Me</span>
          </h1>
          <div className="w-20 h-0.5 bg-gray-700 mx-auto"></div>
        </div>

        {/* Bio */}
        <div className="mb-16 space-y-4 text-gray-300 leading-relaxed">
          <p>
            I&apos;m a software engineer from Bahir Dar, Ethiopia, and co-founder of{' '}
            <span className="text-blue-400">Finot Technologies</span>. I finished my B.Sc. in Software
            Engineering at Bahir Dar University in June 2026 with a CGPA of 3.92.
          </p>
          <p>
            I like building software that people use every day. With two classmates I built an order
            system for our university staff cafeteria. It replaced paper orders, ran for two years, and was
            then bought by the library cafeteria, which still uses it. That project taught me that working
            software is not the same as software that fits how a place really works.
          </p>
          <p>
            I&apos;m strongest on business web apps, APIs and integrations, and I build Flutter apps when a
            product needs mobile. I&apos;m used to remote teams and open to remote, part-time or
            fixed-scope work.
          </p>
        </div>

        {/* Experience */}
        <div className="mb-16">
          <h2 className="text-2xl font-light text-blue-400 mb-6">Experience</h2>
          <div className="space-y-6">
            {experience.map((job) => (
              <div
                key={job.company}
                className="border border-gray-800 rounded-lg p-6 hover:border-blue-400 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 relative shrink-0 rounded-md bg-gray-800 flex items-center justify-center">
                    {job.logo ? (
                      <Image src={job.logo} alt={job.company} fill className="object-contain" />
                    ) : (
                      <span className="text-lg font-medium text-blue-300">{job.company[0]}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-medium">{job.role}</h3>
                    <p className="text-gray-400 text-sm mb-3">
                      {job.link ? (
                        <a href={job.link} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
                          {job.company}
                        </a>
                      ) : (
                        job.company
                      )}{' '}
                      • {job.place} • {job.period}
                    </p>
                    <ul className="text-gray-300 space-y-2 text-sm">
                      {job.points.map((point) => (
                        <li key={point}>• {point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="mb-16">
          <h2 className="text-2xl font-light text-blue-400 mb-6">Skills</h2>
          <div className="space-y-4">
            {skills.map((s) => (
              <div key={s.group} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <span className="text-gray-400 text-sm w-40 shrink-0">{s.group}</span>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span key={item} className="px-3 py-1 bg-gray-800 rounded-full text-sm text-blue-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h2 className="text-2xl font-light text-blue-400 mb-6">Education</h2>
          <div className="border border-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-medium">Bahir Dar University</h3>
            <p className="text-gray-400 text-sm mb-3">B.Sc. in Software Engineering • 2021 – June 2026 • CGPA 3.92 / 4.00</p>
            <p className="text-gray-300 text-sm">
              A+ in Data Structures & Algorithms, Operating Systems, Advanced Databases, Cloud Computing & IoT,
              Fundamentals of AI, and Final Year Project I & II.
            </p>
          </div>
        </div>

        {/* Training */}
        <div>
          <h2 className="text-2xl font-light text-blue-400 mb-6">Training & Achievements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {training.map((t) => (
              <div key={t.name} className="border border-gray-800 rounded-lg p-5">
                <h3 className="font-medium">{t.name}</h3>
                <p className="text-gray-400 text-sm mt-1">{t.detail}</p>
                <p className="text-gray-500 text-xs mt-2 font-mono">{t.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
