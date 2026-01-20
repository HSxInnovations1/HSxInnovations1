import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { useContact } from "@/hooks/use-contact";
import { 
  Laptop, Smartphone, Globe, BookOpen, Bug, Code2, 
  MessageCircle, Mail, Instagram, ArrowRight, Quote, CheckCircle2 
} from "lucide-react";

export default function Portfolio() {
  const contactMutation = useContact();
  
  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertContactMessage) => {
    contactMutation.mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 container mx-auto px-4">
        <div className="absolute top-0 right-0 -z-10 w-full h-full opacity-30 overflow-hidden">
          <div className="absolute -top-[10%] -right-[10%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-3xl"></div>
          <div className="absolute top-[20%] -left-[10%] w-[400px] h-[400px] rounded-full bg-accent/20 blur-3xl"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-block px-3 py-1 mb-4 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide">
            AVAILABLE FOR HIRE
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 tracking-tight leading-tight">
            HSx<span className="text-primary">Innovations</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-muted-foreground font-medium mb-8">
            Web & App Development Studio
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            We build fast, modern and reliable websites and mobile apps with clean code and smart logic.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                className="text-lg px-8 h-14 rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 w-full sm:w-auto"
                onClick={() => scrollToSection("contact")}
              >
                Hire Me
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 h-14 rounded-full border-2 w-full sm:w-auto"
                onClick={() => scrollToSection("projects")}
              >
                View My Work
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 relative"
            >
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-background max-w-2xl mx-auto relative group bg-muted">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                <img 
                  src="/images/founder.jpg" 
                  alt="Himanshu Sahu" 
                  className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-background p-4 rounded-xl shadow-xl border border-border hidden md:block max-w-[200px]">
                <p className="font-display font-bold text-lg text-primary">Himanshu Sahu</p>
                <p className="text-xs text-muted-foreground mb-2">Founder & Developer</p>
                <p className="text-[10px] leading-tight text-muted-foreground italic">
                  "A 15-year-old developer with a passion for building the future of the web."
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold font-display">Who We Are</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  HSxInnovations is a one-man digital studio founded by Himanshu Sahu. 
                  At just 15 years old, I represent the next generation of digital creators, 
                  bringing fresh perspectives and a relentless drive for innovation.
                </p>
                <p>
                  As a self-taught developer and a "fresher" in the industry, my approach is 
                  built on pure passion, curiosity, and a deep commitment to learning. I don't 
                  just write code; I craft digital experiences for students, creators, and 
                  startups who want to stand out.
                </p>
              </div>
              
              <div className="space-y-3">
                {[
                  "Single Owner",
                  "One-Man Army",
                  "100% Focus on Quality"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">What We Do</h2>
          <p className="text-muted-foreground">Comprehensive digital solutions tailored to your needs</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <ServiceCard 
            icon={<Globe className="w-6 h-6" />} 
            title="Website Development" 
            delay={0.1} 
          />
          <ServiceCard 
            icon={<Smartphone className="w-6 h-6" />} 
            title="PWA & Web Apps" 
            delay={0.2} 
          />
          <ServiceCard 
            icon={<Laptop className="w-6 h-6" />} 
            title="Portfolio Websites" 
            delay={0.3} 
          />
          <ServiceCard 
            icon={<BookOpen className="w-6 h-6" />} 
            title="Education Websites" 
            delay={0.4} 
          />
          <ServiceCard 
            icon={<Code2 className="w-6 h-6" />} 
            title="App UI + Logic" 
            delay={0.5} 
          />
          <ServiceCard 
            icon={<Bug className="w-6 h-6" />} 
            title="Bug Fixing" 
            delay={0.6} 
          />
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto divide-y md:divide-y-0 md:divide-x divide-primary/10">
            <StatCard value="15+" label="Websites Built" delay={0.1} />
            <StatCard value="5+" label="Apps Created" delay={0.2} />
            <StatCard value="10+" label="Happy Clients" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Our Work</h2>
          <p className="text-muted-foreground">Recent projects and success stories</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Example Projects - Duplicated for layout */}
          <ProjectCard 
            title="E-Commerce Dashboard" 
            type="Web App" 
            tech="React, Tailwind, Node.js" 
            link="#" 
            delay={0.1} 
          />
          <ProjectCard 
            title="Student Learning Portal" 
            type="Education Website" 
            tech="HTML, CSS, JavaScript" 
            link="#" 
            delay={0.2} 
          />
          <ProjectCard 
            title="Creative Portfolio" 
            type="Portfolio Website" 
            tech="React, Framer Motion" 
            link="#" 
            delay={0.3} 
          />
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Reviews</h2>
            <p className="text-muted-foreground">What our clients say about us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-2xl shadow-sm border border-border relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />
              <p className="text-lg mb-6 italic text-muted-foreground">"HSxInnovations delivered my website exactly as I wanted. Fast and clean work!"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">C</div>
                <div className="font-semibold">Client Name</div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card p-8 rounded-2xl shadow-sm border border-border relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />
              <p className="text-lg mb-6 italic text-muted-foreground">"Very supportive and skilled developer. Highly recommended!"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">J</div>
                <div className="font-semibold">Client Name</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Let's talk business</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Want to build a website or app? We are ready to bring your ideas to life.
            </p>

            <div className="space-y-6">
              <a 
                href="https://wa.me/917480878717" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-lg">WhatsApp</div>
                  <div className="text-muted-foreground text-sm">+91 7480878717</div>
                </div>
                <ArrowRight className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <a 
                href="https://www.instagram.com/hsxinnovations1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-[#E1306C]/10 flex items-center justify-center text-[#E1306C] group-hover:scale-110 transition-transform">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-lg">Instagram</div>
                  <div className="text-muted-foreground text-sm">@hsxinnovations1</div>
                </div>
                <ArrowRight className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <a 
                href="mailto:hsxinnovations@gmail.com" 
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-lg">Email</div>
                  <div className="text-muted-foreground text-sm">hsxinnovations@gmail.com</div>
                </div>
                <ArrowRight className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card p-8 rounded-3xl shadow-lg border border-border">
            <h3 className="text-2xl font-bold font-display mb-6">Send a Message</h3>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <Input 
                  id="name" 
                  placeholder="Your Name" 
                  {...form.register("name")}
                  className="bg-background"
                />
                {form.formState.errors.name && (
                  <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="your@email.com" 
                  {...form.register("email")}
                  className="bg-background"
                />
                {form.formState.errors.email && (
                  <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your project..." 
                  rows={4} 
                  {...form.register("message")}
                  className="bg-background"
                />
                {form.formState.errors.message && (
                  <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                disabled={contactMutation.isPending}
              >
                {contactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Code2 className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold font-display">HSxInnovations</span>
          </div>
          
          <div className="flex justify-center gap-6 mb-8 text-sm opacity-70">
            <button onClick={() => scrollToSection("about")} className="hover:text-primary transition-colors">About</button>
            <button onClick={() => scrollToSection("services")} className="hover:text-primary transition-colors">Services</button>
            <button onClick={() => scrollToSection("projects")} className="hover:text-primary transition-colors">Work</button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-primary transition-colors">Contact</button>
          </div>

          <div className="w-full h-px bg-white/10 max-w-xs mx-auto mb-8"></div>

          <p className="text-sm opacity-50 mb-2">© 2026 HSxInnovations. All rights reserved.</p>
          <p className="text-sm font-medium">Built & Managed by <span className="text-primary">Himanshu Sahu</span></p>
          <p className="text-xs opacity-40 mt-2">Single Owner | One-Man Army</p>
        </div>
      </footer>
    </div>
  );
}
