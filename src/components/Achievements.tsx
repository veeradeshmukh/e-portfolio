"use client";
import { SectionHeading } from "./SectionHeading";
import { motion } from "framer-motion";

const achievements = [
  { title: "AWS Certified Solutions Architect", date: "2023", issuer: "Amazon Web Services" },
  { title: "First Place - HackTheFuture", date: "2022", issuer: "TechCorp" },
  { title: "Google Cloud Professional Developer", date: "2021", issuer: "Google Cloud" }
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading title="Achievements" subtitle="Milestones and certifications." />
        
        <div className="grid gap-6 mt-12">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-card border rounded-3xl hover:border-primary/50 transition-colors group shadow-sm"
            >
              <div>
                <h3 className="text-xl md:text-2xl font-bold group-hover:text-primary transition-colors mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-lg">{item.issuer}</p>
              </div>
              <div className="mt-4 sm:mt-0 px-5 py-2 bg-muted rounded-full text-sm font-medium text-muted-foreground">
                {item.date}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
