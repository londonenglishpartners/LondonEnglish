'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  Loader2,
  MessageSquare,
  Users
} from 'lucide-react';

const contactMethods = [
  {
    icon: Mail,
    title: 'Email',
    value: 'contact@lep-training.com',
    description: 'Réponse sous 24h',
  },
  {
    icon: Phone,
    title: 'Téléphone',
    value: '+44 20 XXXX XXXX',
    description: 'Lun-Ven, 9h-18h GMT',
  },
  {
    icon: MapPin,
    title: 'Adresse',
    value: 'London, United Kingdom',
    description: 'Siège social',
  },
  {
    icon: Clock,
    title: 'Disponibilité',
    value: 'Lun-Sam',
    description: '8h-20h (fuseau horaire local)',
  },
];

export default function ContactPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    userType: 'individual',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: 'Message envoyé !',
        description: 'Nous vous répondrons dans les plus brefs délais.',
      });
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        userType: 'individual',
      });
    } catch (error) {
      toast({
        title: 'Erreur',
        description: 'Impossible d\'envoyer le message. Veuillez réessayer.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-lep-navy text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contactez-nous</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Une question ? Besoin d'informations ? Notre équipe est là pour vous aider.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method) => (
              <Card key={method.title} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-lep-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <method.icon className="w-6 h-6 text-lep-gold" />
                  </div>
                  <h3 className="font-semibold text-lep-navy mb-1">{method.title}</h3>
                  <p className="text-lep-navy font-medium">{method.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{method.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <MessageSquare className="w-5 h-5 mr-2 text-lep-gold" />
                  Envoyez-nous un message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Prénom *</label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lep-gold focus:border-lep-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Nom *</label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lep-gold focus:border-lep-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lep-gold focus:border-lep-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Téléphone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lep-gold focus:border-lep-gold"
                      placeholder="+225 XX XX XX XX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Vous êtes</label>
                    <div className="flex gap-2">
                      {['individual', 'corporate', 'teacher'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, userType: type })}
                          className={`flex-1 py-2 px-3 rounded-lg border text-sm ${
                            formData.userType === type
                              ? 'bg-lep-gold text-white border-lep-gold'
                              : 'bg-white text-gray-700 border-gray-200'
                          }`}
                        >
                          {type === 'individual' && 'Particulier'}
                          {type === 'corporate' && 'Entreprise'}
                          {type === 'teacher' && 'Enseignant'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Sujet *</label>
                    <select
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lep-gold focus:border-lep-gold"
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="general">Renseignement général</option>
                      <option value="courses">Informations sur les cours</option>
                      <option value="corporate">Formation entreprise</option>
                      <option value="partnership">Partenariat</option>
                      <option value="technical">Problème technique</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-lep-gold focus:border-lep-gold"
                      placeholder="Décrivez votre demande..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-lep-gold hover:bg-lep-gold/90 text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Envoyer le message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Info Cards */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-xl">
                    <Users className="w-5 h-5 mr-2 text-lep-gold" />
                    Pour les entreprises
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Vous souhaitez former vos équipes en anglais ? Nous proposons des programmes 
                    sur mesure adaptés à vos besoins spécifiques.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-lep-gold rounded-full mr-2" />
                      Devis personnalisé sous 24h
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-lep-gold rounded-full mr-2" />
                      Formations intra-entreprise
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-lep-gold rounded-full mr-2" />
                      Reporting de progression
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-xl">
                    <MessageSquare className="w-5 h-5 mr-2 text-lep-gold" />
                    FAQ rapide
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-lep-navy">Comment débuter ?</h4>
                    <p className="text-sm text-gray-600">
                      Réservez un cours en ligne ou contactez-nous pour une évaluation de niveau gratuite.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-lep-navy">Quels sont les modes de paiement ?</h4>
                    <p className="text-sm text-gray-600">
                      Mobile Money (Orange, MTN, Wave), carte bancaire ou virement pour les entreprises.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-lep-navy">Puis-je annuler une réservation ?</h4>
                    <p className="text-sm text-gray-600">
                      Oui, avec remboursement complet jusqu'à 48h avant le début du cours.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
