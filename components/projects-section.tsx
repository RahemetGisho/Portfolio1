"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ExternalLink,
  Github,
  Bot,
  Hotel,
  Code2,
  Brain,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Intelligent Guest Journey",
    description:
      "AI-powered hotel management system featuring a smart concierge chatbot, real-time sentiment analysis for guest feedback, and IoT-based room automation for personalized experiences.",
    tech: ["Python", "TensorFlow", "React", "Node.js", "PostgreSQL", "IoT"],
    icon: Hotel,
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "AI Code Assistant",
    description:
      "An intelligent coding assistant that helps developers write better code through real-time suggestions, code reviews, and automated documentation generation.",
    tech: ["Python", "GPT-4", "Next.js", "TypeScript", "PostgreSQL"],
    icon: Bot,
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Full-Stack E-Commerce",
    description:
      "Modern e-commerce platform with advanced features like real-time inventory management, payment processing, and personalized product recommendations.",
    tech: ["Next.js", "Stripe", "Prisma", "PostgreSQL", "Redis"],
    icon: Code2,
    github: "https://github.com",
    demo: "https://demo.com",
    featured: false,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "ML Image Classifier",
    description:
      "Deep learning model for image classification with a web interface for easy interaction. Trained on custom datasets with high accuracy rates.",
    tech: ["PyTorch", "FastAPI", "React", "Docker", "AWS"],
    icon: Brain,
    github: "https://github.com",
    demo: null,
    featured: false,
    color: "from-orange-500 to-amber-500",
  },
];

function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    ["17.5deg", "-17.5deg"],
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ["-17.5deg", "17.5deg"],
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FeaturedProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
    >
      <TiltCard className="h-full perspective-1000">
        <div className="h-full group relative rounded-2xl bg-card border border-border/50 overflow-hidden transition-all duration-500 hover:border-primary/30">
          {/* Gradient overlay on hover */}
          <div
            className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity bg-gradient-to-br ${project.color}`}
          />

          {/* Content */}
          <div
            className="relative p-8"
            style={{ transform: "translateZ(75px)" }}
          >
            <div className="flex items-start justify-between mb-6">
              <motion.div
                className={`p-4 rounded-xl bg-gradient-to-br ${project.color} text-white shadow-lg`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <project.icon className="h-6 w-6" />
              </motion.div>

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  className="h-10 w-10 rounded-full hover:bg-primary/10"
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                  </a>
                </Button>
                {project.demo && (
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    className="h-10 w-10 rounded-full hover:bg-primary/10"
                  >
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-5 w-5" />
                      <span className="sr-only">Live Demo</span>
                    </a>
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                {project.title}
                <ArrowUpRight className="h-5 w-5 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-4">
                {project.tech.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="text-xs bg-background/50 backdrop-blur-sm hover:bg-primary/10 transition-colors"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom gradient line */}
          <motion.div
            className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
          />
        </div>
      </TiltCard>
    </motion.div>
  );
}

function SmallProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <div className="h-full rounded-xl bg-card border border-border/50 p-6 hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
        {/* Subtle gradient on hover */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity bg-gradient-to-br ${project.color}`}
        />

        <div className="relative space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`p-2.5 rounded-lg bg-gradient-to-br ${project.color} text-white`}
              >
                <project.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
            </div>

            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="h-8 w-8 rounded-full"
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-4 w-4" />
                  <span className="sr-only">GitHub</span>
                </a>
              </Button>
              {project.demo && (
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  className="h-8 w-8 rounded-full"
                >
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">Live Demo</span>
                  </a>
                </Button>
              )}
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.tech.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{project.tech.length - 4}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-32 px-6 relative">
      {/* Background decorations */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-20"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-4"
          >
            <motion.span
              className="inline-block text-primary font-medium uppercase tracking-wider text-sm px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20"
              whileHover={{ scale: 1.05 }}
            >
              Portfolio
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Featured{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A collection of projects showcasing my expertise in full-stack
              development, AI/ML integration, and modern web technologies.
            </p>
          </motion.div>

          {/* Featured Projects */}
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <FeaturedProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>

          {/* Other Projects */}
          <div className="space-y-8">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-semibold text-foreground text-center"
            >
              More Projects
            </motion.h3>

            <div className="grid md:grid-cols-2 gap-6">
              {otherProjects.map((project, index) => (
                <SmallProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* View more button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <Button
              variant="outline"
              size="lg"
              asChild
              className="group border-border/50 hover:border-primary/50"
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                View All on GitHub
                <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
