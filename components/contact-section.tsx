"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  Twitter,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com",
    color:
      "hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com",
    color: "hover:bg-blue-600 hover:text-white",
  },
  {
    name: "Twitter",
    icon: Twitter,
    href: "https://twitter.com",
    color: "hover:bg-sky-500 hover:text-white",
  },
];

function FloatingLabel({
  children,
  htmlFor,
}: {
  children: React.ReactNode;
  htmlFor: string;
}) {
  return (
    <FieldLabel
      htmlFor={htmlFor}
      className="text-sm font-medium text-muted-foreground group-focus-within:text-primary transition-colors"
    >
      {children}
    </FieldLabel>
  );
}

function ContactCard({
  icon: Icon,
  title,
  content,
  href,
}: {
  icon: typeof Mail;
  title: string;
  content: string;
  href?: string;
}) {
  const Wrapper = href ? motion.a : motion.div;
  const props = href
    ? {
        href,
        target: href.startsWith("http") ? "_blank" : undefined,
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <Wrapper
      {...props}
      className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer"
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg group-hover:shadow-primary/25 transition-shadow">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h4>
          <p className="text-muted-foreground mt-1">{content}</p>
        </div>
      </div>
    </Wrapper>
  );
}

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-16"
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
              Contact
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Let&apos;s Work{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Together
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have a project in mind or want to discuss opportunities? I&apos;d
              love to hear from you.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info - 2 columns */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              <ContactCard
                icon={Mail}
                title="Email"
                content="gishorahemeth@gmail.com"
                href="mailto:hello@example.com"
              />

              <ContactCard
                icon={MapPin}
                title="Location"
                content="Adama, ETH"
              />

              {/* Social Links */}
              <div className="pt-6">
                <h4 className="font-semibold text-foreground mb-4">
                  Connect with me
                </h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-4 rounded-xl bg-card border border-border/50 transition-all duration-300 ${social.color}`}
                      whileHover={{ y: -4, scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <social.icon className="h-5 w-5" />
                      <span className="sr-only">{social.name}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form - 3 columns */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="relative">
                {/* Form card with glassmorphism */}
                <div className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 p-8 relative overflow-hidden">
                  {/* Decorative gradient */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="py-16 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", delay: 0.2 }}
                          className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center"
                        >
                          <CheckCircle2 className="h-10 w-10 text-white" />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">
                          Message Sent!
                        </h3>
                        <p className="text-muted-foreground">
                          Thanks for reaching out. I&apos;ll get back to you
                          soon.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        onSubmit={handleSubmit}
                        className="relative space-y-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <FieldGroup>
                          <Field className="group">
                            <FloatingLabel htmlFor="name">
                              Your Name
                            </FloatingLabel>
                            <Input
                              id="name"
                              placeholder="name"
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  name: e.target.value,
                                })
                              }
                              onFocus={() => setFocusedField("name")}
                              onBlur={() => setFocusedField(null)}
                              required
                              className="bg-background/50 border-border/50 focus:border-primary transition-colors"
                            />
                            <motion.div
                              className="h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                              initial={{ scaleX: 0 }}
                              animate={{
                                scaleX: focusedField === "name" ? 1 : 0,
                              }}
                              transition={{ duration: 0.3 }}
                              style={{ originX: 0 }}
                            />
                          </Field>

                          <Field className="group">
                            <FloatingLabel htmlFor="email">
                              Email Address
                            </FloatingLabel>
                            <Input
                              id="email"
                              type="email"
                              placeholder="email"
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  email: e.target.value,
                                })
                              }
                              onFocus={() => setFocusedField("email")}
                              onBlur={() => setFocusedField(null)}
                              required
                              className="bg-background/50 border-border/50 focus:border-primary transition-colors"
                            />
                            <motion.div
                              className="h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                              initial={{ scaleX: 0 }}
                              animate={{
                                scaleX: focusedField === "email" ? 1 : 0,
                              }}
                              transition={{ duration: 0.3 }}
                              style={{ originX: 0 }}
                            />
                          </Field>

                          <Field className="group">
                            <FloatingLabel htmlFor="message">
                              Your Message
                            </FloatingLabel>
                            <Textarea
                              id="message"
                              placeholder="Tell me about your project or idea..."
                              rows={5}
                              value={formData.message}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  message: e.target.value,
                                })
                              }
                              onFocus={() => setFocusedField("message")}
                              onBlur={() => setFocusedField(null)}
                              required
                              className="bg-background/50 border-border/50 focus:border-primary transition-colors resize-none"
                            />
                            <motion.div
                              className="h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                              initial={{ scaleX: 0 }}
                              animate={{
                                scaleX: focusedField === "message" ? 1 : 0,
                              }}
                              transition={{ duration: 0.3 }}
                              style={{ originX: 0 }}
                            />
                          </Field>
                        </FieldGroup>

                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button
                            type="submit"
                            className="w-full group relative overflow-hidden"
                            size="lg"
                            disabled={isSubmitting}
                          >
                            <span className="relative z-10 flex items-center justify-center">
                              {isSubmitting ? (
                                <>
                                  <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{
                                      duration: 1,
                                      repeat: Infinity,
                                      ease: "linear",
                                    }}
                                    className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full mr-2"
                                  />
                                  Sending...
                                </>
                              ) : (
                                <>
                                  <Sparkles className="mr-2 h-4 w-4" />
                                  Send Message
                                  <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </>
                              )}
                            </span>
                          </Button>
                        </motion.div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
