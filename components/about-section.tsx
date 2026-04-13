"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const skills = [
  { name: "React", category: "frontend", level: 95 },
  { name: "Next.js", category: "frontend", level: 90 },
  { name: "TypeScript", category: "frontend", level: 88 },
  { name: "Tailwind CSS", category: "frontend", level: 92 },
  { name: "Node.js", category: "backend", level: 85 },
  { name: "Express.js", category: "backend", level: 82 },
  { name: "Python", category: "backend", level: 88 },
  { name: "MongoDB", category: "database", level: 80 },
  { name: "PostgreSQL", category: "database", level: 78 },
  { name: "TensorFlow", category: "ai", level: 75 },
  { name: "PyTorch", category: "ai", level: 72 },
  { name: "Machine Learning", category: "ai", level: 80 },
  { name: "Git", category: "tools", level: 90 },
  { name: "Docker", category: "tools", level: 75 },
  { name: "AWS", category: "tools", level: 70 },
]

const categoryColors: Record<string, string> = {
  frontend: "from-cyan-500 to-blue-500",
  backend: "from-green-500 to-emerald-500",
  database: "from-orange-500 to-amber-500",
  ai: "from-purple-500 to-pink-500",
  tools: "from-gray-500 to-slate-500",
}

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { damping: 50, stiffness: 100 })
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, value, motionValue])

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(Math.round(latest))
    })
    return unsubscribe
  }, [springValue])

  return (
    <span ref={ref}>
      {displayValue}{suffix}
    </span>
  )
}

function SkillBadge({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <Badge
        variant="secondary"
        className="px-4 py-2.5 text-sm font-medium cursor-default relative overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-all duration-300"
      >
        <span className="relative z-10 flex items-center gap-2">
          {skill.name}
          <motion.span
            initial={{ width: 0, opacity: 0 }}
            animate={{ 
              width: isHovered ? 40 : 0, 
              opacity: isHovered ? 1 : 0 
            }}
            className="h-1.5 rounded-full overflow-hidden bg-muted"
          >
            <motion.div
              className={`h-full bg-gradient-to-r ${categoryColors[skill.category]}`}
              initial={{ width: 0 }}
              animate={{ width: isHovered ? `${skill.level}%` : 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            />
          </motion.span>
        </span>
      </Badge>
      
      {/* Glow effect on hover */}
      <motion.div
        className={`absolute -inset-1 rounded-lg bg-gradient-to-r ${categoryColors[skill.category]} opacity-0 blur-md group-hover:opacity-20 transition-opacity -z-10`}
      />
    </motion.div>
  )
}

function StatCard({ value, label, suffix = "+" }: { value: number; label: string; suffix?: string }) {
  return (
    <motion.div
      className="relative group"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <div className="text-center p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-all">
        <p className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          <AnimatedCounter value={value} suffix={suffix} />
        </p>
        <p className="text-sm text-muted-foreground mt-2">{label}</p>
      </div>
      
      {/* Subtle glow */}
      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 blur transition-opacity -z-10" />
    </motion.div>
  )
}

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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 relative">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative">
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
              <motion.span 
                className="inline-block text-primary font-medium uppercase tracking-wider text-sm px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20"
                whileHover={{ scale: 1.05 }}
              >
                About Me
              </motion.span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Crafting digital
                <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  experiences
                </span>
              </h2>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a <span className="text-foreground font-medium">4th-year Computer Science student</span> passionate 
                about building accessible, pixel-perfect digital experiences that blend thoughtful design with robust engineering.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My journey in tech started with curiosity about how things work on the web. Today, I specialize in 
                <span className="text-foreground font-medium"> full-stack development</span> while actively exploring the 
                fascinating world of <span className="text-foreground font-medium">Artificial Intelligence</span> and Machine Learning.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open-source projects, 
                or diving deep into research papers on AI advancements.
              </p>
            </motion.div>
            
            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-4"
            >
              <StatCard value={15} label="Projects" />
              <StatCard value={3} label="Years Coding" />
              <StatCard value={5} label="Certifications" />
            </motion.div>
          </div>

          {/* Right Content - Skills */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">
                Technologies I work with
              </h3>
              <p className="text-muted-foreground">
                Hover over skills to see proficiency levels
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="flex flex-wrap gap-3"
            >
              {skills.map((skill, index) => (
                <SkillBadge key={skill.name} skill={skill} index={index} />
              ))}
            </motion.div>
            
            {/* Skill categories legend */}
            <motion.div variants={itemVariants} className="pt-8">
              <p className="text-sm text-muted-foreground mb-4">Skill Categories</p>
              <div className="flex flex-wrap gap-4">
                {Object.entries(categoryColors).map(([category, gradient]) => (
                  <div key={category} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${gradient}`} />
                    <span className="text-sm text-muted-foreground capitalize">{category}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
