import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { BookOpen, Briefcase, GraduationCap, Clock, Users, Euro, ArrowRight, CheckCircle } from 'lucide-react';
import { getLevelDisplayName } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Nos Programmes - London English Partners',
  description: 'Découvrez nos programmes d\'anglais : Anglais Général (A1-C2), Anglais des Affaires et Perfectionnement des Enseignants.',
};

// Complete course data from curriculum
const courses = [
  // General English
  {
    id: 'general-a1-a2',
    type: 'GENERAL',
    level: 'A1-A2',
    titleFr: 'Anglais Débutant (A1-A2)',
    titleEn: 'Beginner English (A1-A2)',
    descriptionFr: 'Développez vos compétences en anglais pour la vie quotidienne. Comprenez et utilisez des expressions familières, présentez-vous et posez des questions simples.',
    descriptionEn: 'Develop your English skills for everyday life. Understand and use familiar expressions, introduce yourself and ask simple questions.',
    durationWeeks: 12,
    hours: 72,
    sessionsPerWeek: 2,
    sessionDuration: 90,
    priceEur: 300,
    maxParticipants: 8,
    includes: [
      '24 à 36 heures de cours en direct',
      'Accès à la plateforme LEP',
      'Supports pédagogiques complets',
      'Enregistrements des cours',
      'Certificat LEP Beginner'
    ],
    icon: BookOpen,
  },
  {
    id: 'general-b1-b2',
    type: 'GENERAL',
    level: 'B1-B2',
    titleFr: 'Anglais Intermédiaire (B1-B2)',
    titleEn: 'Intermediate English (B1-B2)',
    descriptionFr: 'Communiquez avec fluidité sur des sujets familiers. Comprenez les textes complexes et exprimez des opinions et arguments.',
    descriptionEn: 'Communicate with fluency on familiar topics. Understand complex texts and express opinions and arguments.',
    durationWeeks: 12,
    hours: 72,
    sessionsPerWeek: 2,
    sessionDuration: 90,
    priceEur: 450,
    maxParticipants: 6,
    includes: [
      '24 à 36 heures de cours en direct',
      'Accès à la plateforme LEP',
      'Préparation Cambridge B1/B2',
      'Enregistrements des cours',
      'Certificat LEP Intermediate'
    ],
    icon: BookOpen,
  },
  {
    id: 'general-c1-c2',
    type: 'GENERAL',
    level: 'C1-C2',
    titleFr: 'Anglais Avancé (C1-C2)',
    titleEn: 'Advanced English (C1-C2)',
    descriptionFr: 'Maîtrisez l\'anglais dans des contextes professionnels et académiques. Comprenez des textes exigeants et nuancés.',
    descriptionEn: 'Master English in professional and academic contexts. Understand demanding and nuanced texts.',
    durationWeeks: 8,
    hours: 64,
    sessionsPerWeek: 2,
    sessionDuration: 90,
    priceEur: 600,
    maxParticipants: 4,
    includes: [
      '16 à 24 heures de cours en direct',
      'Accès à la plateforme LEP',
      'Préparation Cambridge C1/C2',
      'Enregistrements des cours',
      'Certificat LEP Advanced'
    ],
    icon: BookOpen,
  },
  // Business English
  {
    id: 'business-communication',
    type: 'BUSINESS',
    level: 'B1-B2',
    titleFr: 'Communication Commerciale',
    titleEn: 'Business Communication',
    descriptionFr: 'Rédaction d\'emails professionnels, présentations efficaces, participation aux réunions internationales et vocabulaire sectoriel.',
    descriptionEn: 'Professional email writing, effective presentations, international meeting participation and sector vocabulary.',
    durationWeeks: 6,
    hours: 24,
    sessionsPerWeek: 2,
    sessionDuration: 90,
    priceEur: 1200,
    maxParticipants: 6,
    includes: [
      'Cours avec enseignants Business English',
      'Analyse des besoins préalable',
      'Contenu personnalisé',
      'Rapports de progrès',
      'Certificat LEP Business'
    ],
    icon: Briefcase,
  },
  {
    id: 'business-negotiation',
    type: 'BUSINESS',
    level: 'B2-C1',
    titleFr: 'Compétences de Négociation',
    titleEn: 'Negotiation Skills',
    descriptionFr: 'Techniques de négociation internationale, gestion des conflits en anglais, persuasion et clôture de contrats.',
    descriptionEn: 'International negotiation techniques, conflict management in English, persuasion and contract closing.',
    durationWeeks: 4,
    hours: 16,
    sessionsPerWeek: 2,
    sessionDuration: 90,
    priceEur: 900,
    maxParticipants: 4,
    includes: [
      'Cours avec experts en négociation',
      'Études de cas réels',
      'Mises en situation',
      'Rapports de progrès',
      'Certificat LEP Negotiation'
    ],
    icon: Briefcase,
  },
  // Teacher Upskilling
  {
    id: 'teacher-celta',
    type: 'TEACHER_UPSKILLING',
    level: 'C1',
    titleFr: 'Préparation CELTA',
    titleEn: 'CELTA Preparation',
    descriptionFr: 'Formation intensive pour la certification Cambridge CELTA. Méthodologie d\'enseignement communicative, pratique supervisée et observation de cours.',
    descriptionEn: 'Intensive training for Cambridge CELTA certification. Communicative teaching methodology, supervised practice and lesson observation.',
    durationWeeks: 8,
    hours: 52,
    sessionsPerWeek: 3,
    sessionDuration: 120,
    priceEur: 1800,
    maxParticipants: 12,
    includes: [
      'Formation avec formateurs DELTA',
      'Pratique d\'enseignement supervisée',
      'Bibliothèque pédagogique LEP',
      'Mentoring individuel',
      'Certificat LEP + Candidature CELTA'
    ],
    icon: GraduationCap,
  },
  {
    id: 'teacher-digital',
    type: 'TEACHER_UPSKILLING',
    level: 'B2',
    titleFr: 'Outils Numériques pour l\'Enseignement',
    titleEn: 'Digital Teaching Tools',
    descriptionFr: 'Plateformes d\'apprentissage, outils collaboratifs, création de contenu interactif et évaluation numérique.',
    descriptionEn: 'Learning platforms, collaborative tools, interactive content creation and digital assessment.',
    durationWeeks: 4,
    hours: 24,
    sessionsPerWeek: 2,
    sessionDuration: 90,
    priceEur: 500,
    maxParticipants: 8,
    includes: [
      'Formation hands-on',
      'Accès aux outils premium',
      'Modèles de ressources',
      'Support post-formation',
      'Badge Digital LEP'
    ],
    icon: GraduationCap,
  },
  {
    id: 'teacher-uk-immersion',
    type: 'TEACHER_UPSKILLING',
    level: 'B2-C1',
    titleFr: 'Séjour d\'Immersion UK',
    titleEn: 'UK Immersion Programme',
    descriptionFr: 'Formation intensive à Londres avec observations dans des écoles britanniques. Vols, hébergement et formation inclus.',
    descriptionEn: 'Intensive training in London with observations in British schools. Flights, accommodation and training included.',
    durationWeeks: 2,
    hours: 40,
    sessionsPerWeek: 5,
    sessionDuration: 240,
    priceEur: 4500,
    maxParticipants: 10,
    includes: [
      'Vol aller-retour Londres',
      'Hébergement 2 semaines',
      'Formation intensive',
      'Observations dans écoles UK',
      'Certificat LEP UK Immersion'
    ],
    icon: GraduationCap,
  },
];

const courseTypeLabels: Record<string, { label: string; color: string; bgColor: string }> = {
  GENERAL: { label: 'Anglais Général', color: 'text-blue-700', bgColor: 'bg-blue-50' },
  BUSINESS: { label: 'Business English', color: 'text-purple-700', bgColor: 'bg-purple-50' },
  TEACHER_UPSKILLING: { label: 'Formation Enseignant', color: 'text-green-700', bgColor: 'bg-green-50' },
};

export default function CoursesPage() {
  const generalCourses = courses.filter(c => c.type === 'GENERAL');
  const businessCourses = courses.filter(c => c.type === 'BUSINESS');
  const teacherCourses = courses.filter(c => c.type === 'TEACHER_UPSKILLING');

  const CourseCard = ({ course }: { course: typeof courses[0] }) => {
    const typeInfo = courseTypeLabels[course.type];
    const Icon = course.icon;
    
    return (
      <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-lep-navy/10 rounded-lg flex items-center justify-center">
              <Icon className="w-6 h-6 text-lep-navy" />
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${typeInfo.bgColor} ${typeInfo.color}`}>
              {typeInfo.label}
            </span>
          </div>
          <CardTitle className="text-xl text-lep-navy">{course.titleFr}</CardTitle>
          <CardDescription className="text-sm text-gray-500">
            Niveau: {course.level}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="flex-grow">
          <p className="text-gray-600 mb-6">{course.descriptionFr}</p>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2 text-lep-gold" />
              <span>{course.durationWeeks} semaines • {course.hours}h</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Users className="w-4 h-4 mr-2 text-lep-gold" />
              <span>Max {course.maxParticipants} participants</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Euro className="w-4 h-4 mr-2 text-lep-gold" />
              <span className="font-semibold">{course.priceEur}€</span>
              {course.priceEur >= 1000 && (
                <span className="text-xs text-gray-400 ml-2">/ paiement échelonné disponible</span>
              )}
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Ce qui est inclus:</p>
            <ul className="space-y-1">
              {course.includes.slice(0, 3).map((item, i) => (
                <li key={i} className="flex items-start text-sm text-gray-600">
                  <CheckCircle className="w-3 h-3 text-lep-gold mr-2 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
        
        <CardFooter>
          <Link href={`/booking?course=${course.id}`} className="w-full">
            <Button className="w-full bg-lep-gold hover:bg-lep-gold/90 text-white">
              Réserver ce cours
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </CardFooter>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-lep-navy text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos Programmes de Formation</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Trois parcours spécialisés conçus pour répondre à vos objectifs spécifiques. 
            Que vous soyez étudiant, professionnel ou enseignant, nous avons le programme qu'il vous faut.
          </p>
        </div>
      </section>

      {/* General English */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-blue-700" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-lep-navy">Anglais Général</h2>
              <p className="text-gray-600">Développez votre fluidité et votre confiance en anglais</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {generalCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Business English */}
      <section className="py-16 bg-lep-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-purple-700" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-lep-navy">Anglais des Affaires</h2>
              <p className="text-gray-600">Maîtrisez l'anglais professionnel pour exceller dans le monde des affaires</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {businessCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="mt-12 bg-white rounded-lg p-8 border border-gray-200">
            <h3 className="text-xl font-bold text-lep-navy mb-4">Formules Entreprise</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: 'Formule Starter', employees: 'Jusqu\'à 5 employés', discount: '10% de réduction' },
                { name: 'Formule Growth', employees: '6-20 employés', discount: '15% de réduction' },
                { name: 'Formule Enterprise', employees: '20+ employés', discount: '20% de réduction + LMS dédié' },
              ].map((plan) => (
                <div key={plan.name} className="border rounded-lg p-4">
                  <h4 className="font-semibold text-lep-navy">{plan.name}</h4>
                  <p className="text-sm text-gray-600">{plan.employees}</p>
                  <p className="text-sm text-lep-gold font-medium mt-2">{plan.discount}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Teacher Upskilling */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-green-700" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-lep-navy">Perfectionnement des Enseignants</h2>
              <p className="text-gray-600">Élevez votre enseignement avec des certifications britanniques reconnues</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teacherCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-lep-navy text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Pas Sûr du Programme Qui Vous Convient?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Réservez une consultation gratuite avec l'un de nos conseillers pédagogiques. 
            Nous évaluerons votre niveau et vous recommanderons le parcours optimal.
          </p>
          <Link href="/booking">
            <Button size="lg" className="bg-lep-gold hover:bg-lep-gold/90 text-white">
              Réserver Ma Consultation Gratuite
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
