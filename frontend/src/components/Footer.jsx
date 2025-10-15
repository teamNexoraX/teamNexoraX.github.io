import { Instagram, Linkedin, Youtube, Twitter } from "lucide-react";

export const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const footerLinks = [
    { name: "Home", id: "hero" },
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="relative bg-gradient-to-t from-card/50 to-background border-t border-primary/20 overflow-hidden">
      {/* Subtle glow effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow">
                <span className="text-background font-orbitron font-bold text-xl">N</span>
              </div>
              <span className="text-2xl font-orbitron font-bold text-glow">NEXORA</span>
            </div>
            <p className="text-lg font-orbitron font-semibold text-primary mb-4">
              Future of Creativity
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Where creativity meets technology. We craft words, scripts, and designs that inspire
              innovation and empower your vision.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-orbitron font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-muted-foreground hover:text-primary transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-orbitron font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-card/60 border border-primary/20 rounded-lg flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 hover:shadow-glow transition-all group"
                >
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <a
                href="mailto:contact@nexora.com"
                className="hover:text-primary transition-colors"
              >
                contact@nexora.com
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              Copyright © {new Date().getFullYear()} NEXORA. All rights reserved.
            </p>
            <p className="text-sm text-primary font-orbitron">
              NEXORA — Words. Ideas. Innovation.
            </p>
          </div>
        </div>
      </div>

      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
    </footer>
  );
};