'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Calendar, 
  BookOpen, 
  CreditCard, 
  Award,
  Clock,
  ChevronRight,
  User,
  Bell
} from 'lucide-react';
import { formatDate, formatCurrency, getCourseTypeDisplayName } from '@/lib/utils';

// Sample data - would come from API
const upcomingSessions = [
  {
    id: '1',
    courseTitle: 'Anglais Intermédiaire (B1)',
    scheduledAt: '2024-05-15T10:00:00Z',
    duration: 60,
    meetingLink: 'https://zoom.us/j/123456789',
    teacher: 'Sarah Johnson',
  },
  {
    id: '2',
    courseTitle: 'Anglais Intermédiaire (B1)',
    scheduledAt: '2024-05-17T10:00:00Z',
    duration: 60,
    meetingLink: 'https://zoom.us/j/123456790',
    teacher: 'Sarah Johnson',
  },
];

const bookings = [
  {
    id: 'booking-1',
    courseTitle: 'Anglais Intermédiaire (B1)',
    courseType: 'GENERAL',
    status: 'CONFIRMED',
    startDate: '2024-05-01',
    endDate: '2024-07-24',
    progress: 35,
    totalSessions: 24,
    completedSessions: 8,
  },
];

const certificates = [
  {
    id: 'cert-1',
    title: 'Anglais Débutant (A1)',
    issuedAt: '2024-03-15',
    grade: 'A',
  },
];

const stats = {
  totalHours: 48,
  sessionsCompleted: 32,
  certificatesEarned: 1,
  currentStreak: 5,
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-lep-navy text-white py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Mon Espace LEP</h1>
          <div className="flex items-center gap-4">
            <button className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-lep-gold rounded-full text-xs flex items-center justify-center">
                2
              </span>
            </button>
            <div className="w-8 h-8 bg-lep-gold rounded-full flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-lep-gold">{stats.totalHours}</div>
              <div className="text-sm text-gray-600">Heures d'apprentissage</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-lep-gold">{stats.sessionsCompleted}</div>
              <div className="text-sm text-gray-600">Sessions terminées</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-lep-gold">{stats.certificatesEarned}</div>
              <div className="text-sm text-gray-600">Certifications</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-lep-gold">{stats.currentStreak}</div>
              <div className="text-sm text-gray-600">Jours consécutifs</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Sessions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Clock className="w-5 h-5 mr-2 text-lep-gold" />
                  Prochaines sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingSessions.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingSessions.map((session) => (
                      <div 
                        key={session.id} 
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div>
                          <h4 className="font-semibold text-lep-navy">{session.courseTitle}</h4>
                          <p className="text-sm text-gray-600">
                            {formatDate(session.scheduledAt)} à {new Date(session.scheduledAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                          <p className="text-sm text-gray-500">Prof. {session.teacher}</p>
                        </div>
                        <a 
                          href={session.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button size="sm" className="bg-lep-gold hover:bg-lep-gold/90">
                            Rejoindre
                          </Button>
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">Aucune session prévue</p>
                )}
              </CardContent>
            </Card>

            {/* My Courses */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center text-lg">
                  <BookOpen className="w-5 h-5 mr-2 text-lep-gold" />
                  Mes cours en cours
                </CardTitle>
                <Link href="/courses">
                  <Button variant="ghost" size="sm">
                    Voir tout
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {bookings.map((booking) => (
                  <div key={booking.id} className="border rounded-lg p-4 mb-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-lep-navy">{booking.courseTitle}</h4>
                        <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full mt-1">
                          {getCourseTypeDisplayName(booking.courseType, 'fr')}
                        </span>
                      </div>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        En cours
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progression</span>
                        <span>{booking.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-lep-gold h-2 rounded-full transition-all"
                          style={{ width: `${booking.progress}%` }}
                        />
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600">
                      {booking.completedSessions} / {booking.totalSessions} sessions complétées
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/booking">
                  <Button className="w-full bg-lep-gold hover:bg-lep-gold/90">
                    <Calendar className="w-4 h-4 mr-2" />
                    Réserver un cours
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Mes paiements
                </Button>
              </CardContent>
            </Card>

            {/* Certificates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Award className="w-5 h-5 mr-2 text-lep-gold" />
                  Mes certifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                {certificates.length > 0 ? (
                  <div className="space-y-3">
                    {certificates.map((cert) => (
                      <div 
                        key={cert.id}
                        className="flex items-center justify-between p-3 bg-lep-gold/10 rounded-lg"
                      >
                        <div>
                          <h4 className="font-medium text-sm">{cert.title}</h4>
                          <p className="text-xs text-gray-600">{formatDate(cert.issuedAt)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-lep-gold">{cert.grade}</span>
                          <Button variant="ghost" size="sm">
                            Télécharger
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4 text-sm">
                    Terminez un cours pour obtenir votre certification
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
