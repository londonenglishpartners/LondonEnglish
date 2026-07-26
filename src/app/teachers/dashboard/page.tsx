'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';

interface SessionInfo {
  id: string;
  courseName: string;
  studentName: string;
  level: string;
  date: string;
  time: string;
  link: string;
}

export default function TeacherDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await fetch('/api/bookings?role=teacher');
        const data = await res.json();
        if (data.success && data.data) {
          setSessions(data.data);
        }
      } catch {
        // Silently fail; show empty state
      } finally {
        setLoading(false);
      }
    };
    if (status === 'authenticated') {
      fetchSessions();
    }
  }, [status]);

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-lep-cream flex items-center justify-center">
        <div className="text-lep-navy text-lg">Chargement...</div>
      </div>
    );
  }

  const userName = (session?.user as any)?.firstName || 'Enseignant';
  const upcomingCount = sessions.length;
  const studentNames = sessions.map((s) => s.studentName);
  const activeStudents = studentNames.filter((name, i) => studentNames.indexOf(name) === i).length;

  return (
    <div className="min-h-screen bg-lep-cream">
      {/* Header */}
      <div className="bg-lep-navy text-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Mon Espace Enseignant</h1>
          <p className="text-gray-300 mt-2">
            Bienvenue, {userName} !
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 text-center">
            <div className="text-4xl font-bold text-lep-gold mb-1">{upcomingCount}</div>
            <div className="text-gray-600 text-sm">Prochaines sessions</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-4xl font-bold text-lep-gold mb-1">{activeStudents}</div>
            <div className="text-gray-600 text-sm">Étudiants actifs</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-4xl font-bold text-lep-gold mb-1">£{upcomingCount * 20}</div>
            <div className="text-gray-600 text-sm">Revenus estimés du mois</div>
          </Card>
        </div>

        {/* Upcoming Sessions */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-lep-navy">
              Sessions à venir
            </h2>
            <a href="/dashboard" className="text-lep-gold hover:underline text-sm">
              Voir le planning complet →
            </a>
          </div>

          {sessions.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <div className="text-5xl mb-4">📅</div>
              <p className="text-lg">Aucune session programmée pour le moment.</p>
              <p className="text-sm mt-2">
                Les nouvelles sessions apparaîtront ici une fois que des étudiants auront réservé vos cours.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left p-3 text-sm font-medium text-gray-600">Date</th>
                    <th className="text-left p-3 text-sm font-medium text-gray-600">Heure</th>
                    <th className="text-left p-3 text-sm font-medium text-gray-600">Cours</th>
                    <th className="text-left p-3 text-sm font-medium text-gray-600">Étudiant</th>
                    <th className="text-left p-3 text-sm font-medium text-gray-600">Niveau</th>
                    <th className="text-left p-3 text-sm font-medium text-gray-600">Réunion</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((s, i) => (
                    <tr key={s.id || i} className="border-b hover:bg-gray-50">
                      <td className="p-3 text-sm">{s.date}</td>
                      <td className="p-3 text-sm">{s.time}</td>
                      <td className="p-3 text-sm font-medium">{s.courseName}</td>
                      <td className="p-3 text-sm">{s.studentName}</td>
                      <td className="p-3 text-sm">{s.level}</td>
                      <td className="p-3 text-sm">
                        {s.link ? (
                          <a
                            href={s.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lep-gold hover:underline"
                          >
                            Rejoindre
                          </a>
                        ) : (
                          <span className="text-gray-400">À confirmer</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* Profile Section */}
        <Card className="p-6 mt-6">
          <h2 className="text-xl font-bold text-lep-navy mb-4">Mon Profil</h2>
          <p className="text-gray-600 mb-4">
            Taux horaire: <span className="font-semibold text-lep-navy">£20.00 / heure</span>
          </p>
          <p className="text-gray-600 mb-4">
            Fuseau horaire: <span className="font-semibold">Europe/London</span>
          </p>
          <p className="text-gray-500 text-sm">
            Pour mettre à jour votre biographie ou vos disponibilités, contactez l&apos;administrateur.
          </p>
        </Card>
      </div>
    </div>
  );
}
