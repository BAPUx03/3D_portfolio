import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Navigation = () => {
  const navItems = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between glass-card rounded-full px-6 py-3">
        <a href="#" className="font-display text-xl font-bold tracking-tight">
          <span className="gradient-text">PRUTHVI</span>RAJ
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors hover-underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="px-5 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-full transition-all hover:shadow-[0_0_20px_hsla(185,100%,50%,0.3)] hover:scale-105"
        >
          Start a Project
        </a>
      </nav>
    </motion.header>
  );
};

export default Navigation;
