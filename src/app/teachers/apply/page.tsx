'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const qualifications = [
  { value: 'CELTA', label: 'CELTA (Certificate in Teaching English to Speakers of Other Languages)' },
  { value: 'Trinity CertTESOL', label: 'Trinity CertTESOL' },
  { value: 'DELTA', label: 'DELTA (Diploma in Teaching English to Speakers of Other Languages)' },
  { value: 'OTHER', label: 'Autre' },
];

const specialtyOptions = [
  { value: 'GENERAL', label: 'Anglais Général' },
  { value: 'BUSINESS', label: 'Business English' },
  { value: 'EXAM_PREP', label: 'Préparation Examens' },
  { value: 'TEACHER_TRAINING', label: 'Formation d\'Enseignants' },
  { value: 'UK_UPSELL', label: 'Séjours Linguistiques UK' },
];

const availabilityOptions = [
  { value: 'full_time', label: 'Temps plein' },
  { value: 'part_time', label: 'Temps partiel' },
  { value: 'weekends', label: 'Soirées et week-ends' },
  { value: 'evenings', label: 'En soirée uniquement' },
];

export default function TeacherApplyPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'UK',
    qualification: '',
    certificateNumber: '',
    yearsExperience: '',
    specialties: [] as string[],
    availability: 'full_time',
    motivationMessage: '',
  });

  const toggleSpecialty = (value: string) => {
    setForm((prev) => ({
      ...prev,
      specialties: prev.specialties.includes(value)
        ? prev.specialties.filter((s) => s !== value)
        : [...prev.specialties, value],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/teachers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        router.push('/teachers/apply/success');
      } else {
        setError(data.error || 'Une erreur est survenue');
      }
    } catch {
      setError('Erreur de connexion. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-lep-cream">
      {/* Hero */}
      <section className="bg-lep-navy text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Rejoignez London English Partners
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Devenez enseignant d&apos;anglais basé au Royaume-Uni. Partagez votre expertise avec des étudiants d&apos;Afrique francophone.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Section 1: Personal Info */}
              <div>
                <h2 className="text-xl font-bold text-lep-navy mb-4">Informations personnelles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
                    <input
                      type="text"
                      required
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-lep-gold focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                    <input
                      type="text"
                      required
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-lep-gold focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-lep-gold focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-lep-gold focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pays</label>
                    <select
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-lep-gold focus:border-transparent"
                    >
                      <option value="UK">Royaume-Uni</option>
                      <option value="FR">France</option>
                      <option value="IE">Irlande</option>
                      <option value="US">États-Unis</option>
                      <option value="CA">Canada</option>
                      <option value="CI">Côte d&apos;Ivoire</option>
                      <option value="SN">Sénégal</option>
                      <option value="CM">Cameroun</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Qualifications */}
              <div>
                <h2 className="text-xl font-bold text-lep-navy mb-4">Qualifications</h2>
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Votre qualification principale *</label>
                  {qualifications.map((q) => (
                    <label key={q.value} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-lep-gold cursor-pointer">
                      <input
                        type="radio"
                        name="qualification"
                        value={q.value}
                        checked={form.qualification === q.value}
                        onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                        className="text-lep-gold focus:ring-lep-gold"
                      />
                      <span className="text-gray-700">{q.label}</span>
                    </label>
                  ))}
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Numéro de certificat <span className="text-gray-400">(optionnel)</span>
                  </label>
                  <input
                    type="text"
                    value={form.certificateNumber}
                    onChange={(e) => setForm({ ...form, certificateNumber: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-lep-gold focus:border-transparent"
                    placeholder="Ex: CELTA-2023-001234"
                  />
                </div>
              </div>

              {/* Section 3: Experience */}
              <div>
                <h2 className="text-xl font-bold text-lep-navy mb-4">Expérience</h2>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Années d&apos;expérience *</label>
                  <select
                    required
                    value={form.yearsExperience}
                    onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-lep-gold focus:border-transparent"
                  >
                    <option value="">Sélectionnez...</option>
                    {Array.from({ length: 20 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} {i === 0 ? 'an' : 'ans'}{i >= 19 ? '+' : ''}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Spécialités</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {specialtyOptions.map((s) => (
                      <label key={s.value} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-lep-gold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.specialties.includes(s.value)}
                          onChange={() => toggleSpecialty(s.value)}
                          className="text-lep-gold focus:ring-lep-gold rounded"
                        />
                        <span className="text-gray-700">{s.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 4: Availability */}
              <div>
                <h2 className="text-xl font-bold text-lep-navy mb-4">Disponibilité</h2>
                <select
                  value={form.availability}
                  onChange={(e) => setForm({ ...form, availability: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-lep-gold focus:border-transparent"
                >
                  {availabilityOptions.map((a) => (
                    <option key={a.value} value={a.value}>{a.label}</option>
                  ))}
                </select>
              </div>

              {/* Section 5: Motivation */}
              <div>
                <h2 className="text-xl font-bold text-lep-navy mb-4">Motivation</h2>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Dites-nous pourquoi vous souhaitez rejoindre LEP <span className="text-gray-400">(optionnel)</span>
                </label>
                <textarea
                  value={form.motivationMessage}
                  onChange={(e) => setForm({ ...form, motivationMessage: e.target.value })}
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-lep-gold focus:border-transparent"
                  placeholder="Partagez votre motivation..."
                />
              </div>

              {/* Submit */}
              <div className="pt-4 border-t">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-lep-gold hover:bg-lep-gold/90 text-white text-lg py-6"
                >
                  {loading ? 'Envoi en cours...' : 'Envoyer ma candidature'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
