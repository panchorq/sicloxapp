// src/components/layout/Footer.tsx
import { Facebook, Instagram, Linkedin, Settings } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xl font-bold text-primary">
            <Settings className="h-6 w-6" />
            <span>SICLOX</span>
          </div>
          
          <div className="text-center text-sm text-muted-foreground">
            &copy; {currentYear} Siclox Digital Services. Todos los derechos reservados.
          </div>

          <div className="flex justify-center md:justify-end gap-4">
            <Link href="https://www.facebook.com/sicloxtecno/?locale=es_ES" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="https://www.instagram.com/sicloxtecno/" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="https://www.linkedin.com/in/gustavolopezbialet/" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
