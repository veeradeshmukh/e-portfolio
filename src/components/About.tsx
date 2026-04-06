"use client";
import { SectionHeading } from "./SectionHeading";
import { motion } from "framer-motion";

const experiences = [
  { year: "2023 - Present", title: "Software Engineer", company: "Company Name", description: "Built scalable frontend architectures resulting in a 40% performance boost." },
  { year: "2021 - 2023", title: "Frontend Developer", company: "Startup Inc", description: "Led the migration from Vue to React, writing responsive UI components." },
  { year: "2025 - 2029", title: "B.Tech in Biomedical Engineering", company: "Vidyalankar Institute of Technology", description: "Biomedical Engineering, building tools to sustain life" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <SectionHeading title="About Me" subtitle="My journey so far." />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border rounded-3xl p-8 md:p-12 mb-20 shadow-sm"
        >
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-center">
            I am a Biomedical Engineer with a passion for creating tools that feel as natural as the systems they support. I believe that medical technology shouldn't just be functional, it should be intuitive. By combining my technical background in physiological systems with a deep interest in user-centered design, I strive to develop healthcare solutions that empower both patients and providers. When I am not analyzing data or prototyping, I am exploring how form and function can better serve the human body.
          </p>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10" />
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card p-6 md:p-8 rounded-3xl border shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col mb-3">
                  <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2">{exp.year}</span>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">{exp.title}</h3>
                  <span className="text-muted-foreground font-medium text-lg mt-1">{exp.company}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 blur-[100px] rounded-full z-0 pointer-events-none" />
    </section>
  );
}
