import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Play, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";

export const Portfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const projects = [
    {
      title: "Brand Video Concept",
      category: "Video Production",
      description: "Cinematic brand video with futuristic aesthetics and dynamic transitions",
      color: "from-primary/20 to-accent/20",
    },
    {
      title: "AI Script Sample",
      category: "Script Writing",
      description: "Engaging narrative for AI-powered technology showcase",
      color: "from-accent/20 to-primary/20",
    },
    {
      title: "Tech Article Series",
      category: "Content Writing",
      description: "Comprehensive articles on emerging technologies and innovation",
      color: "from-primary-dark/20 to-primary/20",
    },
    {
      title: "Corporate Template",
      category: "Design",
      description: "Professional template suite for modern businesses",
      color: "from-secondary/30 to-primary/20",
    },
    {
      title: "YouTube Series",
      category: "Script Writing",
      description: "Educational content scripts with engaging storytelling",
      color: "from-accent/20 to-secondary/30",
    },
    {
      title: "Marketing Campaign",
      category: "Mixed Media",
      description: "Integrated content strategy with articles, scripts, and visuals",
      color: "from-primary/20 to-accent/30",
    },
  ];

  return (
    <section id="portfolio" className="relative py-24 lg:py-32 overflow-hidden" ref={ref}>
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-accent/30 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold mb-6">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our showcase of creative excellence and innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="glass-strong rounded-xl overflow-hidden hover-glow h-full flex flex-col">
                {/* Project Visual */}
                <div className={`relative h-48 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}>
                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-br from-background/40 to-transparent"
                  ></motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm"
                  >
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-glow">
                        <Play className="w-6 h-6 text-background" />
                      </div>
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-glow">
                        <ExternalLink className="w-6 h-6 text-background" />
                      </div>
                    </div>
                  </motion.div>
                  <div className="relative z-10">
                    <div className="text-6xl font-orbitron font-bold text-foreground/20">
                      {index + 1}
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6 flex-grow flex flex-col">
                  <div className="mb-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-orbitron font-semibold text-foreground mb-3">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
                    {project.description}
                  </p>
                  <Button variant="ghost" size="sm" className="w-full mt-auto">
                    View Project
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};