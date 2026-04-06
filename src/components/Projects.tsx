"use client";
import { SectionHeading } from "./SectionHeading";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { motion } from "framer-motion";

const projects = [
  {
    title: "PrepAI Interview Simulator",
    description: "An AI-powered interview prep platform simulating real FAANG interviews with real-time feedback.",
    tags: ["Next.js", "Tailwind CSS", "Groq", "ShadCN"],
    github: "https://github.com/...",
    demo: "https://demo.com"
  },
  {
    title: "E-Commerce Microservices",
    description: "A robust backend system handling millions of requests with Go and distributed tracing.",
    tags: ["Go", "Kubernetes", "gRPC", "PostgreSQL"],
    github: "https://github.com/...",
    demo: "https://demo.com"
  },
  {
    title: "Real-Time Collaboration Tool",
    description: "A web app allowing multiple users to draw, brainstorm, and chat in real-time.",
    tags: ["React", "WebSockets", "Node.js", "Redis"],
    github: "https://github.com/...",
    demo: "https://demo.com"
  }
];

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.12-.34 6.2-1.4 6.2-6.28a4.6 4.6 0 0 0-1.3-3.2 4.6 4.6 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.6 4.6 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.88 3.08 5.94 6.2 6.28A4.8 4.8 0 0 0 9 19v3"></path></svg>
);

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <SectionHeading title="Featured Projects" subtitle="Some of the work I'm most proud of." />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="h-full group"
            >
              <Card className="h-full flex flex-col hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm border-border overflow-hidden shadow-sm hover:shadow-md">
                <div className="h-48 bg-muted w-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background/5 transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground font-medium text-lg">
                    [Project Image]
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-base line-clamp-3">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs bg-background/50">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex gap-4 pt-4 border-t border-border/50">
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium">
                    <GithubIcon /> Code
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium">
                    <ExternalLinkIcon /> Live Demo
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
