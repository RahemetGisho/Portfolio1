"use client"

import { motion } from "framer-motion"
import { GraduationCap, Briefcase, Award, Download, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const education = [
  {
    degree: "B.Tech in Computer Science",
    institution: "University Name",
    location: "City, Country",
    period: "2022 - 2026",
    description: "Specializing in Artificial Intelligence and Machine Learning. CGPA: 8.5/10",
    highlights: ["Dean's List", "AI Research Club Lead", "Hackathon Winner"],
  },
  {
    degree: "Higher Secondary Education",
    institution: "School Name",
    location: "City, Country",
    period: "2020 - 2022",
    description: "Science stream with Computer Science. Percentage: 92%",
    highlights: ["School Topper in CS", "Science Club President"],
  },
]

const experience = [
  {
    role: "Software Development Intern",
    company: "Tech Company",
    location: "Remote",
    period: "Summer 2025",
    description: "Developed full-stack features using React and Node.js. Implemented AI-powered recommendation system.",
    highlights: ["Built 5+ production features", "Improved API performance by 40%"],
  },
  {
    role: "Research Assistant",
    company: "University AI Lab",
    location: "On-site",
    period: "2024 - Present",
    description: "Conducting research on Natural Language Processing and Computer Vision applications.",
    highlights: ["Co-authored 2 research papers", "Built ML pipeline"],
  },
]

const certifications = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon", color: "from-orange-500 to-amber-500" },
  { name: "Google TensorFlow Developer", issuer: "Google", color: "from-blue-500 to-cyan-500" },
  { name: "Meta Frontend Developer", issuer: "Meta", color: "from-indigo-500 to-purple-500" },
  { name: "MongoDB Associate Developer", issuer: "MongoDB", color: "from-green-500 to-emerald-500" },
  { name: "Docker Essentials", issuer: "Docker", color: "from-sky-500 to-blue-500" },
]

function TimelineItem({ 
  item, 
  index, 
  type 
}: { 
  item: typeof education[0] | typeof experience[0]
  index: number
  type: "education" | "experience"
}) {
  const isEducation = type === "education"
  const iconColor = isEducation ? "from-blue-500 to-cyan-500" : "from-purple-500 to-pink-500"
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      className="relative pl-8 pb-12 last:pb-0 group"
    >
      {/* Timeline line */}
      <div className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary/20 to-transparent group-last:hidden" />
      
      {/* Timeline dot */}
      <motion.div
        className={`absolute left-0 top-0 w-6 h-6 rounded-full bg-gradient-to-br ${iconColor} flex items-center justify-center shadow-lg`}
        whileHover={{ scale: 1.2 }}
      >
        <div className="w-2 h-2 rounded-full bg-white" />
      </motion.div>
      
      {/* Content card */}
      <motion.div
        className="bg-card rounded-xl border border-border/50 p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-lg group"
        whileHover={{ y: -4 }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h4 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
              {isEducation ? (item as typeof education[0]).degree : (item as typeof experience[0]).role}
            </h4>
            <p className="text-primary font-medium mt-1">
              {isEducation ? (item as typeof education[0]).institution : (item as typeof experience[0]).company}
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {item.period}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {item.location}
            </span>
          </div>
        </div>
        
        <p className="text-muted-foreground mb-4">
          {item.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {item.highlights.map((highlight) => (
            <span
              key={highlight}
              className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
            >
              {highlight}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

function CertificationCard({ cert, index }: { cert: typeof certifications[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative"
    >
      <div className="bg-card rounded-xl border border-border/50 p-5 hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
        {/* Gradient accent */}
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color}`} />
        
        <div className="flex items-start gap-4">
          <div className={`p-2.5 rounded-lg bg-gradient-to-br ${cert.color} text-white flex-shrink-0`}>
            <Award className="h-5 w-5" />
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm">
              {cert.name}
            </h4>
            <p className="text-xs text-muted-foreground mt-1">
              {cert.issuer}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ResumeSection() {
  return (
    <section id="resume" className="py-32 px-6 relative">
      {/* Background decorations */}
      <div className="absolute top-20 right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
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
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="space-y-4">
              <motion.span 
                className="inline-block text-primary font-medium uppercase tracking-wider text-sm px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20"
                whileHover={{ scale: 1.05 }}
              >
                Resume
              </motion.span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Education &{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Experience
                </span>
              </h2>
            </div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild size="lg" className="group">
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                  Download CV
                </a>
              </Button>
            </motion.div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Education */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <div className="p-2.5 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">Education</h3>
              </motion.div>
              
              <div>
                {education.map((item, index) => (
                  <TimelineItem key={item.degree} item={item} index={index} type="education" />
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <div className="p-2.5 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">Experience</h3>
              </motion.div>
              
              <div>
                {experience.map((item, index) => (
                  <TimelineItem key={item.role} item={item} index={index} type="experience" />
                ))}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
            >
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-white">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground">Certifications</h3>
            </motion.div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {certifications.map((cert, index) => (
                <CertificationCard key={cert.name} cert={cert} index={index} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
