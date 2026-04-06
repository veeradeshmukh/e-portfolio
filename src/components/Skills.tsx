"use client";
import { SectionHeading } from "./SectionHeading";
import { Badge } from "./ui/badge";
import { motion } from "framer-motion";

const skills = {
  "Languages": ["JavaScript", "TypeScript", "Python", "Java", "C++", "SQL"],
  "Frameworks": ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Framer Motion"],
  "Tools": ["Git", "Docker", "AWS", "Vercel", "Figma", "MongoDB", "PostgreSQL"]
};

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-5xl">
        <SectionHeading title="Skills & Technologies" subtitle="The tools I use to bring ideas to life." />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {Object.entries(skills).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-2xl font-bold mb-6 text-foreground relative z-10">{category}</h3>
              <div className="flex flex-wrap gap-2 relative z-10">
                {items.map((skill) => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="px-4 py-2 text-sm rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
