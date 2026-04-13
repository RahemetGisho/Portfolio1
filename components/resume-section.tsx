"use client"

import { motion } from "framer-motion"
import { GraduationCap, Briefcase, Award, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const education = [
  {
    degree: "B.Tech in Computer Science",
    institution: "University Name",
    period: "2022 - 2026",
    description:
      "Specializing in Artificial Intelligence and Machine Learning. CGPA: 8.5/10",
  },
  {
    degree: "Higher Secondary Education",
    institution: "School Name",
    period: "2020 - 2022",
    description: "Science stream with Computer Science. Percentage: 92%",
  },
]

const experience = [
  {
    role: "Software Development Intern",
    company: "Tech Company",
    period: "Summer 2025",
    description:
      "Developed full-stack features using React and Node.js. Implemented AI-powered recommendation system.",
  },
  {
    role: "Research Assistant",
    company: "University AI Lab",
    period: "2024 - Present",
    description:
      "Conducting research on Natural Language Processing and Computer Vision applications.",
  },
]

const certifications = [
  "AWS Certified Cloud Practitioner",
  "Google TensorFlow Developer",
  "Meta Frontend Developer",
  "MongoDB Associate Developer",
  "Docker Essentials",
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

export function ResumeSection() {
  return (
    <section id="resume" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-16"
        >
          {/* Header */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div className="space-y-4">
              <p className="text-primary font-medium uppercase tracking-wider text-sm">
                Resume
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Education & Experience
              </h2>
            </div>
            <Button asChild>
              <a href="/resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">
                  Education
                </h3>
              </div>
              <div className="space-y-4">
                {education.map((item, index) => (
                  <Card
                    key={index}
                    className="border-l-4 border-l-primary bg-card"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg">{item.degree}</CardTitle>
                        <span className="text-sm text-muted-foreground whitespace-nowrap">
                          {item.period}
                        </span>
                      </div>
                      <CardDescription className="text-primary font-medium">
                        {item.institution}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Experience */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">
                  Experience
                </h3>
              </div>
              <div className="space-y-4">
                {experience.map((item, index) => (
                  <Card
                    key={index}
                    className="border-l-4 border-l-primary bg-card"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg">{item.role}</CardTitle>
                        <span className="text-sm text-muted-foreground whitespace-nowrap">
                          {item.period}
                        </span>
                      </div>
                      <CardDescription className="text-primary font-medium">
                        {item.company}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Certifications */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground">
                Certifications
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {certifications.map((cert, index) => (
                <Card
                  key={index}
                  className="bg-card hover:bg-muted/50 transition-colors"
                >
                  <CardContent className="p-4 text-center">
                    <p className="text-sm font-medium text-foreground">
                      {cert}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
