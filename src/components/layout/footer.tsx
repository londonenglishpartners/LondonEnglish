import Link from 'next/link';
import { 
  Facebook, 
  Linkedin, 
  Instagram, 
  Youtube,
  Twitter,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

const footerLinks = {
  courses: [
    { href: '/courses/general', label: 'Anglais Général' },
    { href: '/courses/business', label: 'Business English' },
    { href: '/courses/teacher', label: 'Formation Enseignant' },
    { href: '/assessment', label: 'Test de niveau' },
  ],
  company: [
    { href: '/about', label: 'Qui sommes-nous' },
    { href: '/teachers', label: 'Nos professeurs' },
    { href: '/careers', label: 'Carrières' },
    { href: '/blog', label: 'Blog' },
  ],
  support: [
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
    { href: '/help', label: 'Centre d\'aide' },
    { href: '/booking', label: 'Réserver un cours' },
  ],
  legal: [
    { href: '/privacy', label: 'Politique de confidentialité' },
    { href: '/terms', label: 'Conditions d\'utilisation' },
    { href: '/refund', label: 'Politique de remboursement' },
    { href: '/cookies', label: 'Cookies' },
  ],
};

const socialLinks = [
  { href: 'https://facebook.com/londonenglishpartners', icon: Facebook, label: 'Facebook' },
  { href: 'https://linkedin.com/company/londonenglishpartners', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://instagram.com/londonenglishpartners', icon: Instagram, label: 'Instagram' },
  { href: 'https://youtube.com/londonenglishpartners', icon: Youtube, label: 'YouTube' },
  { href: 'https://twitter.com/lep_english', icon: Twitter, label: 'Twitter' },
];

export function Footer() {
  return (
    <footer className="bg-lep-navy text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-lep-navy font-bold text-lg">LEP</span>
                </div>
                <div>
                  <span className="font-bold text-lg block leading-tight">London English</span>
                  <span className="text-lep-gold font-semibold text-sm block leading-tight">Partners</span>
                </div>
              </div>
            </Link>
            <p className="text-gray-300 mb-6 max-w-sm">
              Formation d'anglais sur mesure pour l'Afrique francophone. 
              Excellence britannique, accessibilité locale.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 text-lep-gold flex-shrink-0" />
                <span>123 Oxford Street, London W1D 2LG, United Kingdom</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-lep-gold" />
                <a href="tel:+442012345678" className="hover:text-lep-gold">
                  +44 20 1234 5678
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-lep-gold" />
                <a href="mailto:info@lep.com" className="hover:text-lep-gold">
                  info@lep.com
                </a>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Cours</h4>
            <ul className="space-y-2">
              {footerLinks.courses.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-lep-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Entreprise</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-lep-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-lep-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              {footerLinks.legal.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-lep-gold transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center mt-6 pt-6 border-t border-white/10 text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} London English Partners. Tous droits réservés.</p>
            <p className="mt-1">UK Company Registration: 12345678 | Accredited by the British Council</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
