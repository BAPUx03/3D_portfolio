import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <a href="#" className="font-display text-xl font-bold tracking-tight">
              <span className="gradient-text">PRUTHVI</span>RAJ
            </a>
            <p className="text-sm text-muted-foreground">
              Designing Motion. Defining Impact.
            </p>
          </div>

          <p className="text-sm text-muted-foreground text-center">
            © 2026 PRUTHVIRAJ. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
