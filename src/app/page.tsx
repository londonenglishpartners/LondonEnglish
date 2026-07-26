import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Briefcase, 
  GraduationCap, 
  Globe, 
  Users, 
  Award,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'London English Partners - Formation Anglais Professionnelle',
  description: 'Formation d\'anglais sur mesure pour l\'Afrique francophone. Cours d\'anglais général, Business English et certification UK pour enseignants.',
};

const features = [
  {
    icon: Globe,
    title: 'Enseignants Britanniques Certifiés',
    description: 'Tous nos enseignants sont des locuteurs natifs britanniques avec des certifications CELTA, DELTA ou équivalentes',
  },
  {
    icon: Users,
    title: 'Formations 100% Flexibles',
    description: 'Cours en ligne en direct avec accès à des supports pédagogiques interactifs. Apprenez à votre rythme',
  },
  {
    icon: Award,
    title: 'Certification Reconnue',
    description: 'Recevez des certificats LEP et préparez des certifications britanniques reconnues internationalement',
  },
  {
    icon: CheckCircle,
    title: 'Paiement Mobile Facile',
    description: 'Payez facilement avec Orange Money, MTN Mobile Money ou par carte bancaire. Paiements sécurisés',
  },
];

const courseTypes = [
  {
    icon: BookOpen,
    title: 'Anglais Général',
    description: 'Niveaux A1 à C2 pour tous les objectifs personnels et professionnels',
    price: 'À partir de 300€',
    href: '/courses/general',
  },
  {
    icon: Briefcase,
    title: 'Anglais des Affaires',
    description: 'Communication professionnelle, négociation et présentations',
    price: 'À partir de 1 000€',
    href: '/courses/business',
  },
  {
    icon: GraduationCap,
    title: 'Perfectionnement Enseignant',
    description: 'Préparation CELTA et certification UK pour enseignants',
    price: 'À partir de 500€',
    href: '/courses/teacher',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-lep-navy text-white py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Maîtrisez l'Anglais avec des Experts Britanniques
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              Formation d'anglais sur mesure pour l'Afrique francophone. 
              Cours particuliers, en groupe ou en entreprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/courses">
                <Button size="lg" className="bg-lep-gold hover:bg-lep-gold/90 text-white">
                  Découvrir nos cours
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/booking">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Réserver un cours
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-lep-gold/10 -skew-x-12 transform origin-top-right hidden lg:block" />
      </section>

      {/* Features Section */}
      <section className="py-16 bg-lep-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-lep-navy mb-4">
              Pourquoi Choisir London English Partners?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nous combinons l'excellence pédagogique britannique avec une compréhension 
              profonde des besoins des apprenants francophones africains.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="w-16 h-16 bg-lep-navy rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-lep-navy">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Types Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-lep-navy mb-4">
              Nos Programmes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des formations adaptées à vos besoins, que vous soyez étudiant, 
              professionnel ou enseignant.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {courseTypes.map((course) => (
              <div 
                key={course.title}
                className="bg-white rounded-lg shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-lep-gold/10 rounded-lg flex items-center justify-center mb-6">
                  <course.icon className="w-7 h-7 text-lep-gold" />
                </div>
                <h3 className="text-xl font-bold text-lep-navy mb-3">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <p className="text-lep-gold font-semibold mb-6">{course.price}</p>
                <Link href={course.href}>
                  <Button variant="outline" className="w-full border-lep-navy text-lep-navy hover:bg-lep-navy hover:text-white">
                    En savoir plus
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-lep-navy text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-lep-gold mb-2">500+</div>
              <div className="text-gray-300">Étudiants Formés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-lep-gold mb-2">50+</div>
              <div className="text-gray-300">Entreprises Clientes</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-lep-gold mb-2">95%</div>
              <div className="text-gray-300">Taux de Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-lep-gold mb-2">5</div>
              <div className="text-gray-300">Pays Africains</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-lep-navy mb-4">
              Ce Que Disent Nos Apprenants
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez les expériences de nos étudiants et professionnels formés
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Aïcha Koné',
                role: 'Responsable RH, Abidjan',
                text: 'London English Partners a transformé la communication internationale de notre équipe. Nos collaborateurs sont maintenant à l\'aise dans leurs réunions avec nos partenaires londoniens.',
                rating: 5,
              },
              {
                name: 'Jean-Paul Mensah',
                role: 'Étudiant en Master, Dakar',
                text: 'En 3 mois, je suis passé du niveau intermédiaire à l\'avancé. Grâce à ma certification LEP, j\'ai obtenu une bourse pour poursuivre mes études au Canada.',
                rating: 5,
              },
              {
                name: 'Fatima Ndiaye',
                role: 'Professeure d\'Anglais, Bamako',
                text: 'La préparation CELTA m\'a permis d\'obtenir mon certification Cambridge. Je recommande vivement le séjour au Royaume-Uni, une expérience transformative!',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-lep-cream rounded-lg p-8">
                <div className="flex text-lep-gold mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">&ldquo;{testimonial.text}&rdquo;</p>
                <div>
                  <p className="font-semibold text-lep-navy">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-lep-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-lep-navy mb-4">
              Comment Ça Marche?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Quatre étapes simples pour commencer votre parcours d'apprentissage
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Évaluation Gratuite', desc: 'Faites notre test de niveau en ligne gratuit et recevez une consultation personnalisée' },
              { step: '2', title: 'Choisissez Votre Programme', desc: 'Sélectionnez le cours qui correspond à vos objectifs et votre niveau' },
              { step: '3', title: 'Réservez et Payez', desc: 'Réservez vos cours en quelques clics et payez par mobile money ou carte' },
              { step: '4', title: 'Commencez à Apprendre', desc: 'Rejoignez vos cours en ligne et progressez avec vos enseignants britanniques' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-lep-navy rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-lep-navy mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-lep-navy text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à Maîtriser l'Anglais?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Réservez votre consultation gratuite dès aujourd'hui et découvrez comment 
            London English Partners peut vous aider à atteindre vos objectifs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="bg-lep-gold hover:bg-lep-gold/90 text-white">
                Réserver une consultation gratuite
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/courses">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Découvrir nos programmes
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
