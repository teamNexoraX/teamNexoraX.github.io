import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Lightbulb, Rocket } from "lucide-react";

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Brain,
      title: "Creative Intelligence",
      description: "Leveraging cutting-edge thinking to deliver content that resonates",
    },
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "Pushing boundaries with fresh ideas and unique perspectives",
    },
    {
      icon: Rocket,
      title: "Results Driven",
      description: "Focused on delivering measurable impact for your projects",
    },
  ];

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden" ref={ref}>
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold mb-6">
            About <span className="gradient-text">NEXORA</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-strong rounded-2xl p-8 lg:p-12 mb-12 border-glow"
          >
            <p className="text-lg sm:text-xl text-foreground leading-relaxed mb-6">
              At <span className="text-primary font-semibold">NEXORA</span>, we blend{" "}
              <span className="text-primary-glow font-semibold">creativity</span> and{" "}
              <span className="text-primary-glow font-semibold">technology</span> to deliver words that speak,
              scripts that move, and templates that transform.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Founded with a passion for innovation, NEXORA is your go-to creative hub for content,
              design, and storytelling. We don't just create—we inspire, empower, and elevate your
              vision to new heights.
            </p>
          </motion.div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="glass rounded-xl p-6 hover-glow group cursor-default"
              >
                <div className="w-14 h-14 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:shadow-glow-lg transition-all">
                  <feature.icon className="w-7 h-7 text-background" />
                </div>
                <h3 className="text-xl font-orbitron font-semibold mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};