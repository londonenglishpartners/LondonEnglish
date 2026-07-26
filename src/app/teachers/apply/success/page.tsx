import Link from 'next/link';

export default function TeacherApplySuccess() {
  return (
    <div className="min-h-screen bg-lep-cream flex items-center justify-center">
      <div className="text-center max-w-lg mx-auto px-4">
        {/* Checkmark */}
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg
            className="w-12 h-12 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-lep-navy mb-4">
          Merci pour votre candidature !
        </h1>

        <p className="text-lg text-gray-600 mb-4">
          Nous examinons votre profil et vous contacterons sous 48h.
        </p>

        <p className="text-gray-500 mb-8">
          Un email de confirmation a été envoyé à l&apos;adresse que vous avez fournie.
        </p>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block bg-lep-gold hover:bg-lep-gold/90 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Retour à l&apos;accueil
          </Link>
        </div>

        <div className="mt-8 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
          <h2 className="font-semibold text-lep-navy mb-3">Prochaines étapes</h2>
          <ul className="text-left text-gray-600 space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">✓</span>
              <span>Nous vérifions vos qualifications</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-1">○</span>
              <span>Entretien vidéo (si nécessaire)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-1">○</span>
              <span>Création de votre compte enseignant</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-1">○</span>
              <span>Formation sur la plateforme LEP</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
