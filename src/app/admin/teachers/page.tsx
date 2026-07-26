'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface TeacherApplication {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  country: string;
  qualification: string;
  certificateNumber: string | null;
  yearsExperience: number;
  specialties: string[];
  availability: string;
  motivationMessage: string | null;
  status: string;
  reviewedBy: string | null;
  reviewedAt: string | null;
  rejectionReason: string | null;
  createdAt: string;
}

const specialtyLabels: Record<string, string> = {
  GENERAL: 'Anglais Général',
  BUSINESS: 'Business English',
  EXAM_PREP: 'Préparation Examens',
  TEACHER_TRAINING: 'Formation d\'Enseignants',
  UK_UPSELL: 'Séjours Linguistiques UK',
};

const availabilityLabels: Record<string, string> = {
  full_time: 'Temps plein',
  part_time: 'Temps partiel',
  weekends: 'Soirées et week-ends',
  evenings: 'En soirée',
};

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  APPROVED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
};

const statusLabels: Record<string, string> = {
  PENDING: 'En attente',
  APPROVED: 'Approuvé',
  REJECTED: 'Refusé',
};

export default function AdminTeachersPage() {
  const [applications, setApplications] = useState<TeacherApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/teachers');
      const data = await res.json();
      if (data.success) {
        setApplications(data.data);
      } else {
        setError(data.error || 'Erreur de chargement');
      }
    } catch {
      setError('Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleApprove = async (id: string) => {
    if (!confirm('Confirmer l\'approbation de cette candidature ?')) return;
    setActionLoading(id);
    setSuccessMsg('');
    try {
      const res = await fetch(`/api/admin/teachers/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'APPROVED' }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg(`Candidature approuvée ! Mot de passe temporaire: ${data.tempPassword}`);
        fetchApplications();
      } else {
        setError(data.error || 'Erreur');
      }
    } catch {
      setError('Erreur de connexion');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async () => {
    if (!rejectId) return;
    setActionLoading(rejectId);
    setSuccessMsg('');
    try {
      const res = await fetch(`/api/admin/teachers/${rejectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'REJECTED', rejectionReason }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg('Candidature refusée.');
        setRejectId(null);
        setRejectionReason('');
        fetchApplications();
      } else {
        setError(data.error || 'Erreur');
      }
    } catch {
      setError('Erreur de connexion');
    } finally {
      setActionLoading(null);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-lep-navy text-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Gestion des enseignants</h1>
          <p className="text-gray-300 mt-2">Candidatures reçues</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Alerts */}
        {successMsg && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
            {successMsg}
          </div>
        )}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
            <button onClick={() => setError('')} className="ml-2 underline">Fermer</button>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-gray-500">
            {applications.length} candidature{applications.length !== 1 ? 's' : ''}
          </div>
          <Button
            onClick={fetchApplications}
            className="bg-lep-navy hover:bg-lep-navy/90 text-white"
          >
            Actualiser
          </Button>
        </div>

        {/* Applications Table */}
        {loading ? (
          <Card className="p-8 text-center text-gray-500">Chargement...</Card>
        ) : applications.length === 0 ? (
          <Card className="p-8 text-center text-gray-500">
            Aucune candidature pour le moment.
          </Card>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Nom</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Email</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Qualification</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Certificat</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Exp.</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Spécialités</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Statut</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">
                      {app.firstName} {app.lastName}
                    </td>
                    <td className="p-3 text-sm text-gray-600">{app.email}</td>
                    <td className="p-3 text-sm">{app.qualification}</td>
                    <td className="p-3 text-sm text-gray-500">
                      {app.certificateNumber || '-'}
                    </td>
                    <td className="p-3 text-sm">
                      {app.yearsExperience} an{app.yearsExperience > 1 ? 's' : ''}
                    </td>
                    <td className="p-3 text-sm">
                      <div className="flex flex-wrap gap-1">
                        {app.specialties.map((s) => (
                          <span
                            key={s}
                            className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs"
                          >
                            {specialtyLabels[s] || s}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3">
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${statusColors[app.status] || ''}`}
                      >
                        {statusLabels[app.status] || app.status}
                      </span>
                    </td>
                    <td className="p-3 text-sm text-gray-500">
                      {formatDate(app.createdAt)}
                    </td>
                    <td className="p-3">
                      {app.status === 'PENDING' && (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleApprove(app.id)}
                            disabled={actionLoading === app.id}
                            className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1"
                          >
                            {actionLoading === app.id ? '...' : 'Accepter'}
                          </Button>
                          <Button
                            onClick={() => {
                              setRejectId(app.id);
                              setRejectionReason('');
                            }}
                            className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1"
                          >
                            Refuser
                          </Button>
                        </div>
                      )}
                      {app.status === 'REJECTED' && app.rejectionReason && (
                        <span className="text-xs text-red-600" title={app.rejectionReason}>
                          Motif: {app.rejectionReason.slice(0, 30)}...
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Rejection Modal */}
        {rejectId && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-bold text-lep-navy mb-4">
                Raison du refus
              </h3>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
                placeholder="Expliquez la raison du refus..."
              />
              <div className="flex gap-3 justify-end">
                <Button
                  onClick={() => setRejectId(null)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700"
                >
                  Annuler
                </Button>
                <Button
                  onClick={handleReject}
                  disabled={actionLoading === rejectId}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  {actionLoading === rejectId ? '...' : 'Confirmer le refus'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
