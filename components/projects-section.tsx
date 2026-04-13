"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github, Bot, Hotel, Code2, Brain } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const projects = [
  {
    title: "Intelligent Guest Journey",
    description:
      "AI-powered hotel management system featuring a smart concierge chatbot, real-time sentiment analysis for guest feedback, and IoT-based room automation for personalized experiences.",
    tech: ["Python", "TensorFlow", "React", "Node.js", "MongoDB", "IoT"],
    icon: Hotel,
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true,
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
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-16"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <p className="text-primary font-medium uppercase tracking-wider text-sm">
              Portfolio
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Selected Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my skills in
              full-stack development and AI/ML.
            </p>
          </motion.div>

          {/* Featured Projects */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects
              .filter((p) => p.featured)
              .map((project) => (
                <motion.div key={project.title} variants={itemVariants}>
                  <Card className="h-full group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30 bg-card">
                    <CardHeader className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary">
                          <project.icon className="h-6 w-6" />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            asChild
                            className="h-9 w-9"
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
                              className="h-9 w-9"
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
                      <div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="mt-2 text-muted-foreground leading-relaxed">
                          {project.description}
                        </CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
          </div>

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects
              .filter((p) => !p.featured)
              .map((project) => (
                <motion.div key={project.title} variants={itemVariants}>
                  <Card className="h-full group hover:shadow-md transition-all duration-300 border-border/50 hover:border-primary/30 bg-card">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-md bg-primary/10 text-primary">
                            <project.icon className="h-5 w-5" />
                          </div>
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {project.title}
                          </CardTitle>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            asChild
                            className="h-8 w-8"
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
                              className="h-8 w-8"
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
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, 4).map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                        {project.tech.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.tech.length - 4}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
