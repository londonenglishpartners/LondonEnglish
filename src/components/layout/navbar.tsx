'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Mail } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/courses', label: 'Nos Cours' },
  { href: '/booking', label: 'Réserver' },
  { href: '/teachers/apply', label: 'Devenir enseignant' },
  { href: '/about', label: 'Qui sommes-nous' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-lep-navy text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="tel:+442012345678" className="flex items-center hover:text-lep-gold">
              <Phone className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">+44 20 1234 5678</span>
            </a>
            <a href="mailto:info@lep.com" className="flex items-center hover:text-lep-gold">
              <Mail className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">info@lep.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="hover:text-lep-gold">
              Connexion
            </Link>
            <span className="hidden sm:inline">|</span>
            <Link href="/auth/register" className="hover:text-lep-gold hidden sm:inline">
              Créer un compte
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-lep-navy rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">LEP</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-lep-navy font-bold text-lg block leading-tight">London English</span>
              <span className="text-lep-gold font-semibold text-sm block leading-tight">Partners</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-lep-navy font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/booking">
              <Button className="bg-lep-gold hover:bg-lep-gold/90 text-white">
                Commencer maintenant
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-lep-navy" />
            ) : (
              <Menu className="w-6 h-6 text-lep-navy" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-700 hover:text-lep-navy font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/booking" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-lep-gold hover:bg-lep-gold/90 text-white mt-2">
                  Commencer maintenant
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
