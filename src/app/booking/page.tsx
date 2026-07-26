'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { 
  ChevronRight, 
  ChevronLeft, 
  Calendar, 
  Clock, 
  Users, 
  CreditCard,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { formatCurrency, formatDate, getMobileMoneyProviders, convertPrice } from '@/lib/utils';

const steps = [
  { id: 1, label: 'Cours', icon: ChevronRight },
  { id: 2, label: 'Date & Heure', icon: Calendar },
  { id: 3, label: 'Participants', icon: Users },
  { id: 4, label: 'Paiement', icon: CreditCard },
  { id: 5, label: 'Confirmation', icon: CheckCircle },
];

const timeSlots = [
  '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
];

interface Course {
  id: string;
  titleFr: string;
  titleEn: string;
  priceEur: number;
  durationWeeks: number;
  type: string;
}

export default function BookingPage() {
  const { data: session, status } = useSession();
  const searchParams = useSearchParams();
  const preselectedCourse = searchParams.get('course');
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(true);
  const [bookingData, setBookingData] = useState({
    courseId: preselectedCourse || '',
    date: '',
    time: '',
    bookingType: 'individual' as 'individual' | 'group',
    groupSize: 1,
    paymentMethod: '',
    phoneNumber: '',
  });

  // Fetch courses from API
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('/api/courses');
        const data = await response.json();
        if (data.success) {
          setCourses(data.data);
        } else {
          toast({
            title: 'Erreur',
            description: 'Impossible de charger les cours',
            variant: 'destructive',
          });
        }
      } catch (error) {
        console.error('Error fetching courses:', error);
        toast({
          title: 'Erreur',
          description: 'Impossible de charger les cours',
          variant: 'destructive',
        });
      } finally {
        setIsLoadingCourses(false);
      }
    };

    fetchCourses();
  }, []);

  const selectedCourse = courses.find(c => c.id === bookingData.courseId);
  
  // Get country from user session/profile
  const userCountry = (session?.user as any)?.country || 'CI';
  
  const calculatePrice = () => {
    if (!selectedCourse) return 0;
    const basePrice = selectedCourse.priceEur;
    if (bookingData.bookingType === 'group') {
      return Math.round(basePrice * bookingData.groupSize * 0.85); // 15% group discount
    }
    return basePrice;
  };

  const price = calculatePrice();
  const localPrice = convertPrice(price, userCountry);

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    if (!session?.user) {
      toast({
        title: 'Connexion requise',
        description: 'Veuillez vous connecter pour effectuer une réservation.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // API call to create booking with authenticated user
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: (session.user as any).id,
          courseId: bookingData.courseId,
          startDate: bookingData.date,
          bookingType: bookingData.bookingType,
          groupSize: bookingData.groupSize,
          paymentMethod: bookingData.paymentMethod,
          phoneNumber: bookingData.phoneNumber,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Route to Flutterwave for mobile money & Wave payments
        const flutterwaveResponse = await fetch('/api/payments/flutterwave', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bookingId: data.data.id,
            email: session.user.email,
            phone: bookingData.phoneNumber,
            name: `${(session.user as any).firstName} ${(session.user as any).lastName}`,
            amount: localPrice.amount,
            currency: localPrice.currency,
            provider: bookingData.paymentMethod,
          }),
        });
        const flutterwaveData = await flutterwaveResponse.json();
        if (flutterwaveData.success && flutterwaveData.data.checkoutUrl) {
          window.location.href = flutterwaveData.data.checkoutUrl;
          return;
        }

        toast({
          title: 'Réservation créée !',
          description: 'Votre demande a été enregistrée.',
        });
        setCurrentStep(5);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      toast({
        title: 'Erreur',
        description: 'Impossible de créer la réservation. Veuillez réessayer.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Generate available dates (next 30 days)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      // Skip weekends for business English
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push(date.toISOString().split('T')[0]);
      }
    }
    return dates;
  };

  // Show loading state
  if (status === 'loading' || isLoadingCourses) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-lep-gold" />
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  // Show login prompt if not authenticated
  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-16 h-16 bg-lep-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-lep-navy" />
              </div>
              <h2 className="text-2xl font-bold text-lep-navy mb-4">Connexion Requise</h2>
              <p className="text-gray-600 mb-6">
                Veuillez vous connecter ou créer un compte pour réserver un cours.
              </p>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => window.location.href = '/auth/login'} className="bg-lep-gold hover:bg-lep-gold/90">
                  Se connecter
                </Button>
                <Button variant="outline" onClick={() => window.location.href = '/auth/register'}>
                  Créer un compte
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-lep-navy mb-2">Réserver votre cours</h1>
          <p className="text-gray-600">En quelques clics, commencez votre parcours d&apos;apprentissage</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  currentStep >= step.id 
                    ? 'bg-lep-gold text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  <step.icon className="w-5 h-5" />
                </div>
                <span className={`ml-2 text-sm font-medium hidden sm:block ${
                  currentStep >= step.id ? 'text-lep-navy' : 'text-gray-400'
                }`}>
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-8 sm:w-16 h-1 mx-2 sm:mx-4 ${
                    currentStep > step.id ? 'bg-lep-gold' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle>
              {currentStep === 1 && 'Choisissez votre cours'}
              {currentStep === 2 && 'Sélectionnez une date'}
              {currentStep === 3 && 'Nombre de participants'}
              {currentStep === 4 && 'Mode de paiement'}
              {currentStep === 5 && 'Confirmation'}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && 'Sélectionnez le programme qui correspond à vos objectifs'}
              {currentStep === 2 && 'Choisissez votre date et horaire préférés'}
              {currentStep === 3 && 'Individuel ou en groupe ?'}
              {currentStep === 4 && 'Sécurisé et rapide'}
              {currentStep === 5 && 'Votre réservation est confirmée !'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {/* Step 1: Course Selection */}
            {currentStep === 1 && (
              <div className="space-y-4">
                {courses.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">Aucun cours disponible</p>
                ) : (
                  courses.map((course) => (
                    <button
                      key={course.id}
                      onClick={() => setBookingData({ ...bookingData, courseId: course.id })}
                      className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                        bookingData.courseId === course.id
                          ? 'border-lep-gold bg-lep-gold/5'
                          : 'border-gray-200 hover:border-lep-navy'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-lep-navy">{course.titleFr}</h3>
                          <p className="text-sm text-gray-500">{course.durationWeeks} semaines</p>
                        </div>
                        <span className="text-lep-gold font-bold">{formatCurrency(course.priceEur, 'EUR')}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}

            {/* Step 2: Date & Time */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Date de début</label>
                  <select
                    value={bookingData.date}
                    onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                    className="w-full p-3 border rounded-lg"
                  >
                    <option value="">Choisir une date</option>
                    {getAvailableDates().map((date) => (
                      <option key={date} value={date}>
                        {formatDate(date)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Horaire préféré</label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setBookingData({ ...bookingData, time })}
                        className={`p-2 border rounded text-sm ${
                          bookingData.time === time
                            ? 'bg-lep-gold text-white border-lep-gold'
                            : 'border-gray-200 hover:border-lep-navy'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Participants */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="flex gap-4">
                  <button
                    onClick={() => setBookingData({ ...bookingData, bookingType: 'individual', groupSize: 1 })}
                    className={`flex-1 p-6 border-2 rounded-lg text-center ${
                      bookingData.bookingType === 'individual'
                        ? 'border-lep-gold bg-lep-gold/5'
                        : 'border-gray-200'
                    }`}
                  >
                    <Users className="w-8 h-8 mx-auto mb-2 text-lep-navy" />
                    <h3 className="font-semibold">Individuel</h3>
                    <p className="text-sm text-gray-500">1 participant</p>
                  </button>
                  <button
                    onClick={() => setBookingData({ ...bookingData, bookingType: 'group', groupSize: 5 })}
                    className={`flex-1 p-6 border-2 rounded-lg text-center ${
                      bookingData.bookingType === 'group'
                        ? 'border-lep-gold bg-lep-gold/5'
                        : 'border-gray-200'
                    }`}
                  >
                    <Users className="w-8 h-8 mx-auto mb-2 text-lep-navy" />
                    <h3 className="font-semibold">Groupe</h3>
                    <p className="text-sm text-gray-500">2-15 participants (-15%)</p>
                  </button>
                </div>
                
                {bookingData.bookingType === 'group' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Nombre de participants</label>
                    <input
                      type="number"
                      min={2}
                      max={15}
                      value={bookingData.groupSize}
                      onChange={(e) => setBookingData({ ...bookingData, groupSize: parseInt(e.target.value) || 2 })}
                      className="w-full p-3 border rounded-lg"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Payment */}
            {currentStep === 4 && (
              <div className="space-y-6">
                {/* Price Summary */}
                <div className="bg-lep-cream p-4 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span>Cours:</span>
                    <span className="font-medium">{selectedCourse?.titleFr}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span>Type:</span>
                    <span className="font-medium">
                      {bookingData.bookingType === 'group' ? `Groupe (${bookingData.groupSize} pers.)` : 'Individuel'}
                    </span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">Total:</span>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-lep-gold">
                          {formatCurrency(price, 'EUR')}
                        </span>
                        <p className="text-sm text-gray-600">
                          ({localPrice.amount.toLocaleString()} {localPrice.currency})
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div>
                  <label className="block text-sm font-medium mb-3">Choisir un mode de paiement</label>
                  <div className="space-y-3">
                    {getMobileMoneyProviders(userCountry).map((provider) => (
                      <button
                        key={provider.id}
                        onClick={() => setBookingData({ ...bookingData, paymentMethod: provider.id })}
                        className={`w-full p-4 border-2 rounded-lg flex items-center ${
                          bookingData.paymentMethod === provider.id
                            ? 'border-lep-gold bg-lep-gold/5'
                            : 'border-gray-200 hover:border-lep-navy'
                        }`}
                      >
                        <div className="w-10 h-10 bg-lep-navy rounded flex items-center justify-center mr-4">
                          <CreditCard className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-left">
                          <h4 className="font-semibold">{provider.nameFr}</h4>
                          <p className="text-sm text-gray-500">Paiement mobile instantané</p>
                        </div>
                      </button>
                    ))}
                    
                    <button
                      onClick={() => setBookingData({ ...bookingData, paymentMethod: 'wave' })}
                      className={`w-full p-4 border-2 rounded-lg flex items-center ${
                        bookingData.paymentMethod === 'wave'
                          ? 'border-lep-gold bg-lep-gold/5'
                          : 'border-gray-200 hover:border-lep-navy'
                      }`}
                    >
                      <div className="w-10 h-10 bg-green-600 rounded flex items-center justify-center mr-4">
                        <span className="text-white font-bold text-lg">W</span>
                      </div>
                      <div className="text-left">
                        <h4 className="font-semibold">Wave (Côte d'Ivoire)</h4>
                        <p className="text-sm text-gray-500">Paiement par mobile money</p>
                      </div>
                    </button>

                    <button
                      onClick={() => setBookingData({ ...bookingData, paymentMethod: 'paypal' })}
                      className={`w-full p-4 border-2 rounded-lg flex items-center ${
                        bookingData.paymentMethod === 'paypal'
                          ? 'border-lep-gold bg-lep-gold/5'
                          : 'border-gray-200 hover:border-lep-navy'
                      }`}
                    >
                      <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center mr-4">
                        <span className="text-white font-bold text-lg">P</span>
                      </div>
                      <div className="text-left">
                        <h4 className="font-semibold">PayPal</h4>
                        <p className="text-sm text-gray-500">Paiement international sécurisé</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Phone Input for Mobile Money */}
                {bookingData.paymentMethod && bookingData.paymentMethod !== 'paypal' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Numéro de téléphone
                    </label>
                    <input
                      type="tel"
                      placeholder="+225 XX XX XX XX XX"
                      value={bookingData.phoneNumber}
                      onChange={(e) => setBookingData({ ...bookingData, phoneNumber: e.target.value })}
                      className="w-full p-3 border rounded-lg"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Vous recevrez une demande de confirmation sur ce numéro
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 5: Confirmation */}
            {currentStep === 5 && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-lep-navy mb-4">
                  Réservation Enregistrée !
                </h3>
                <p className="text-gray-600 mb-6">
                  Votre demande a bien été reçue. Pour finaliser votre inscription, veuillez effectuer le paiement via l'un des moyens ci-dessous.
                </p>
                <div className="bg-gray-50 p-6 rounded-lg max-w-md mx-auto text-left mb-6">
                  <p><strong>Cours:</strong> {selectedCourse?.titleFr}</p>
                  <p><strong>Date de début:</strong> {formatDate(bookingData.date)}</p>
                  <p><strong>Total:</strong> {formatCurrency(price, 'EUR')}</p>
                  <p><strong>Référence:</strong> LEP-{Date.now().toString(36).toUpperCase()}</p>
                </div>

                <div className="max-w-md mx-auto space-y-4 text-left">
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <h4 className="font-bold text-blue-800 mb-2">📱 Paiement par Wave</h4>
                    <p className="text-blue-700 text-sm">
                      Envoyez le montant à ce numéro Wave : <strong>+225 05 00 50 26 00</strong>
                      <br/>
                      <span className="text-xs">(Indiquez votre référence en message)</span>
                    </p>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
                    <h4 className="font-bold text-purple-800 mb-2">🌐 Paiement par PayPal</h4>
                    <p className="text-purple-700 text-sm">
                      Envoyez à : <strong>anzman.hamradiabate@outlook.com</strong>
                      <br/>
                      <span className="text-xs">(Utilisez l'option "Envoi à un proche")</span>
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-500 mt-4">
                  Une fois le paiement confirmé, nous vous contacterons pour confirmer votre réservation.
                </p>

                <div className="mt-8 space-x-4">
                  <Button onClick={() => window.location.href = '/dashboard'}>
                    Mon tableau de bord
                  </Button>
                  <Button variant="outline" onClick={() => window.location.href = '/'}>
                    Retour à l&apos;accueil
                  </Button>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            {currentStep < 5 && (
              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Retour
                </Button>
                
                {currentStep < 4 ? (
                  <Button 
                    onClick={handleNext}
                    disabled={
                      (currentStep === 1 && !bookingData.courseId) ||
                      (currentStep === 2 && (!bookingData.date || !bookingData.time)) ||
                      (currentStep === 3 && !bookingData.bookingType)
                    }
                    className="bg-lep-gold hover:bg-lep-gold/90"
                  >
                    Continuer
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!bookingData.paymentMethod || isLoading}
                    className="bg-lep-gold hover:bg-lep-gold/90"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Traitement...
                      </>
                    ) : (
                      <>
                        Payer {formatCurrency(price, 'EUR')}
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
