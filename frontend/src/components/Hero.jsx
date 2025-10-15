import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Sparkles, Zap, Layers } from "lucide-react";
import { ParticleBackground } from "./ParticleBackground";

export const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const floatingKeywords = [
    { text: "Articles", icon: Sparkles, delay: 0 },
    { text: "Scripts", icon: Zap, delay: 0.2 },
    { text: "Templates", icon: Layers, delay: 0.4 },
    { text: "Design", icon: Sparkles, delay: 0.6 },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background z-0"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full filter blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl animate-pulse-glow animation-delay-2000"></div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-8 inline-block"
          >
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow-lg mx-auto animate-float">
                <span className="text-6xl font-orbitron font-black text-background">N</span>
              </div>
              <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-xl opacity-50"></div>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-orbitron font-black mb-6 leading-tight"
          >
            <span className="text-foreground">Welcome to </span>
            <span className="gradient-text text-glow">NEXORA</span>
          </motion.h1>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <h2 className="text-3xl sm:text-4xl font-orbitron font-bold text-primary text-glow">
              Words. Ideas. Innovation.
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            We craft articles, scripts, and templates that inspire and empower creativity.
            Transform your ideas into powerful content with cutting-edge innovation.
          </motion.p>

          {/* Floating Keywords */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {floatingKeywords.map((keyword, index) => (
              <motion.div
                key={keyword.text}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + keyword.delay, type: "spring" }}
                className="glass-strong px-6 py-3 rounded-full flex items-center gap-2 hover-glow cursor-default group"
              >
                <keyword.icon className="w-5 h-5 text-primary group-hover:text-primary-glow transition-colors" />
                <span className="font-medium text-foreground">{keyword.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              variant="neon"
              size="xl"
              onClick={() => scrollToSection("services")}
              className="group"
            >
              Explore Services
              <Sparkles className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
            </Button>
            <Button
              variant="glass"
              size="xl"
              onClick={() => scrollToSection("contact")}
            >
              Contact Us
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, repeat: Infinity, duration: 1.5 }}
            className="mt-20"
          >
            <div className="w-6 h-10 border-2 border-primary/50 rounded-full mx-auto flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1.5 h-1.5 bg-primary rounded-full"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};