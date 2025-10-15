import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Film, Layout } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";

export const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: FileText,
      title: "Article Writing",
      description: "SEO-friendly, engaging articles tailored for businesses and creators. Our expert writers craft compelling content that drives traffic and converts readers.",
      features: [
        "SEO Optimized Content",
        "Industry Research",
        "Engaging Storytelling",
        "Quick Turnaround",
      ],
      cta: "Order Now",
      color: "primary",
    },
    {
      icon: Film,
      title: "Script Writing",
      description: "High-quality scripts for ads, YouTube, short films, and brand videos. Transform your vision into captivating narratives that resonate with audiences.",
      features: [
        "Creative Concepts",
        "Professional Format",
        "Character Development",
        "Multiple Revisions",
      ],
      cta: "View Samples",
      color: "accent",
    },
    {
      icon: Layout,
      title: "Template Design",
      description: "Beautiful, functional templates for branding, business, and content. Stand out with designs that are both stunning and strategically crafted.",
      features: [
        "Custom Branding",
        "Responsive Design",
        "Easy to Use",
        "Full Support",
      ],
      cta: "Get Yours",
      color: "secondary",
    },
  ];

  return (
    <section id="services" className="relative py-24 lg:py-32 bg-gradient-to-b from-background to-card/30" ref={ref}>
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/30 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-accent/30 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Elevate your brand with our comprehensive suite of creative services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="flex flex-col h-full"
            >
              <Card className="glass-strong hover-glow group cursor-default transition-all h-full flex flex-col">
                <CardHeader className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:shadow-glow-lg transition-all group-hover:scale-110 transform">
                    <service.icon className="w-8 h-8 text-background" />
                  </div>
                  <CardTitle className="text-2xl font-orbitron text-foreground">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base text-muted-foreground mt-2">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-foreground/90">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter className="flex-shrink-0 mt-auto">
                  <Button variant="outline" className="w-full group-hover:bg-primary/10" size="lg">
                    {service.cta}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};