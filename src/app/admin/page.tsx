'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  Users, 
  BookOpen, 
  CreditCard,
  AlertCircle,
  CheckCircle,
  Clock,
  RefreshCw,
  Download,
  Filter
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

// Real-time dashboard stats
interface DashboardStats {
  todayBookings: number;
  todayRevenue: number;
  pendingPayments: number;
  activeStudents: number;
  weeklyBookings: number;
  monthlyRevenue: number;
  conversionRate: number;
  avgOrderValue: number;
}

// Recent activity
interface Activity {
  id: string;
  type: 'booking' | 'payment' | 'cancellation' | 'completion';
  message: string;
  timestamp: string;
  user: string;
  amount?: number;
}

// Alert types
interface Alert {
  id: string;
  type: 'error' | 'warning' | 'info';
  message: string;
  timestamp: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    todayBookings: 12,
    todayRevenue: 5800,
    pendingPayments: 3,
    activeStudents: 247,
    weeklyBookings: 84,
    monthlyRevenue: 125000,
    conversionRate: 8.5,
    avgOrderValue: 485,
  });

  const [activities] = useState<Activity[]>([
    { id: '1', type: 'payment', message: 'Nouveau paiement reçu - Business English', user: 'Jean K.', amount: 1200, timestamp: '2024-04-29T14:30:00Z' },
    { id: '2', type: 'booking', message: 'Nouvelle réservation - CELTA Prep', user: 'Marie D.', timestamp: '2024-04-29T14:15:00Z' },
    { id: '3', type: 'completion', message: 'Cours terminé - Général English B1', user: 'Amadou S.', timestamp: '2024-04-29T13:45:00Z' },
    { id: '4', type: 'cancellation', message: 'Annulation - remboursement automatique', user: 'Fatou B.', timestamp: '2024-04-29T13:20:00Z' },
    { id: '5', type: 'payment', message: 'Paiement mobile confirmé', user: 'Koffi M.', amount: 450, timestamp: '2024-04-29T12:55:00Z' },
  ]);

  const [alerts] = useState<Alert[]>([
    { id: '1', type: 'warning', message: '3 paiements en attente depuis >24h', timestamp: '2024-04-29T10:00:00Z' },
    { id: '2', type: 'info', message: 'Nouvel inscrit newsletter: +47 aujourd\'hui', timestamp: '2024-04-29T09:00:00Z' },
  ]);

  const [timeRange, setTimeRange] = useState('today');

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      // In production, this would fetch real data
      console.log('Refreshing dashboard data...');
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'payment':
        return <CreditCard className="w-4 h-4 text-green-500" />;
      case 'booking':
        return <BookOpen className="w-4 h-4 text-blue-500" />;
      case 'completion':
        return <CheckCircle className="w-4 h-4 text-lep-gold" />;
      case 'cancellation':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-lep-navy text-white py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">LEP Admin Dashboard</h1>
            <p className="text-sm text-gray-400">Supervision automatisée - Version 1.0</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center text-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
              Système opérationnel
            </span>
            <Button variant="outline" size="sm" className="text-white border-white/30">
              <RefreshCw className="w-4 h-4 mr-2" />
              Actualiser
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Time Range Selector */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-2">
            {['today', 'week', 'month', 'year'].map((range) => (
              <Button
                key={range}
                variant={timeRange === range ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTimeRange(range)}
                className={timeRange === range ? 'bg-lep-gold' : ''}
              >
                {range === 'today' && "Aujourd'hui"}
                {range === 'week' && 'Cette semaine'}
                {range === 'month' && 'Ce mois'}
                {range === 'year' && 'Cette année'}
              </Button>
            ))}
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Exporter rapport
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Réservations aujourd'hui</p>
                  <p className="text-2xl font-bold text-lep-navy">{stats.todayBookings}</p>
                </div>
                <BookOpen className="w-8 h-8 text-lep-gold" />
              </div>
              <p className="text-xs text-green-600 mt-2">+23% vs hier</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Revenus aujourd'hui</p>
                  <p className="text-2xl font-bold text-lep-navy">{formatCurrency(stats.todayRevenue, 'EUR')}</p>
                </div>
                <CreditCard className="w-8 h-8 text-green-500" />
              </div>
              <p className="text-xs text-green-600 mt-2">+18% vs hier</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Élèves actifs</p>
                  <p className="text-2xl font-bold text-lep-navy">{stats.activeStudents}</p>
                </div>
                <Users className="w-8 h-8 text-blue-500" />
              </div>
              <p className="text-xs text-gray-500 mt-2">+5 cette semaine</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Taux de conversion</p>
                  <p className="text-2xl font-bold text-lep-navy">{stats.conversionRate}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-lep-gold" />
              </div>
              <p className="text-xs text-green-600 mt-2">Objectif: 5% ✓</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Stats Chart Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Revenue Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-lep-gold" />
                  Revenus (EUR)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-50 rounded-lg flex items-end justify-around p-4">
                  {[65, 45, 80, 55, 70, 90, 75, 85, 60, 95, 70, 88].map((height, i) => (
                    <div
                      key={i}
                      className="w-8 bg-lep-gold rounded-t transition-all hover:bg-lep-navy"
                      style={{ height: `${height}%` }}
                      title={`${formatCurrency(height * 100, 'EUR')}`}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-sm text-gray-500">
                  <span>Jan</span>
                  <span>Fév</span>
                  <span>Mar</span>
                  <span>Avr</span>
                  <span>Mai</span>
                  <span>Juin</span>
                  <span>Juil</span>
                  <span>Août</span>
                  <span>Sep</span>
                  <span>Oct</span>
                  <span>Nov</span>
                  <span>Déc</span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-lep-gold" />
                  Activité récente
                </CardTitle>
                <Button variant="ghost" size="sm">
                  <Filter className="w-4 h-4 mr-1" />
                  Filtrer
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      {getActivityIcon(activity.type)}
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.message}</p>
                        <p className="text-xs text-gray-500">
                          {activity.user} • {new Date(activity.timestamp).toLocaleTimeString('fr-FR')}
                        </p>
                      </div>
                      {activity.amount && (
                        <span className="text-sm font-semibold text-green-600">
                          +{formatCurrency(activity.amount, 'EUR')}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2 text-lep-gold" />
                  Alertes système
                </CardTitle>
              </CardHeader>
              <CardContent>
                {alerts.length > 0 ? (
                  <div className="space-y-3">
                    {alerts.map((alert) => (
                      <div 
                        key={alert.id} 
                        className={`p-3 rounded-lg border-l-4 ${
                          alert.type === 'error' ? 'bg-red-50 border-red-500' :
                          alert.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                          'bg-blue-50 border-blue-500'
                        }`}
                      >
                        <p className="text-sm">{alert.message}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(alert.timestamp).toLocaleTimeString('fr-FR')}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">Aucune alerte</p>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Gérer les utilisateurs
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Gérer les cours
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Voir les paiements
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Rapport mensuel
                </Button>
              </CardContent>
            </Card>

            {/* System Health */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Santé du système</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: 'API', status: 'operational', uptime: '99.9%' },
                  { name: 'Base de données', status: 'operational', uptime: '100%' },
                  { name: 'Paiements', status: 'operational', uptime: '99.8%' },
                  { name: 'Emails', status: 'operational', uptime: '99.5%' },
                ].map((service) => (
                  <div key={service.name} className="flex items-center justify-between">
                    <span className="text-sm">{service.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{service.uptime}</span>
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
