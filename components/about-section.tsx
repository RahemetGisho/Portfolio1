"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const skills = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "MongoDB", category: "database" },
  { name: "PostgreSQL", category: "database" },
  { name: "TensorFlow", category: "ai" },
  { name: "PyTorch", category: "ai" },
  { name: "Machine Learning", category: "ai" },
  { name: "Git", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "AWS", category: "tools" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid lg:grid-cols-2 gap-16"
        >
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <p className="text-primary font-medium uppercase tracking-wider text-sm">
                About
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                A bit about me
              </h2>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a 4th-year Computer Science student passionate about building
                accessible, pixel-perfect digital experiences that blend thoughtful
                design with robust engineering.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My journey in tech started with curiosity about how things work on the
                web. Today, I specialize in full-stack development while actively
                exploring the fascinating world of Artificial Intelligence and Machine
                Learning.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I&apos;m not coding, you&apos;ll find me exploring new technologies,
                contributing to open-source projects, or diving deep into research
                papers on AI advancements.
              </p>
            </motion.div>
          </div>

          {/* Right Content - Skills */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">
                Technologies I work with
              </h3>
              <p className="text-muted-foreground">
                Here are some of the technologies and tools I&apos;ve been working with
                recently:
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="flex flex-wrap gap-3"
            >
              {skills.map((skill) => (
                <motion.div key={skill.name} variants={itemVariants}>
                  <Badge
                    variant="secondary"
                    className="px-4 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill.name}
                  </Badge>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="pt-8 grid grid-cols-3 gap-8"
            >
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground mt-1">Projects</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">3+</p>
                <p className="text-sm text-muted-foreground mt-1">Years Coding</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">5+</p>
                <p className="text-sm text-muted-foreground mt-1">Certifications</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
