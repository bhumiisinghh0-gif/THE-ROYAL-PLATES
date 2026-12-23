import { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { Reservation } from '../data/menu';

interface ReservationModalProps {
  isOpen: boolean;
  initialExperience?: string;
  initialTab?: 'book' | 'saved';
  onClose: () => void;
  reservations: Reservation[];
  onSaveReservation: (reservation: Reservation) => void;
  onCancelReservation: (id: string) => void;
}

const TIME_SLOTS = [
  '5:30 PM',
  '6:15 PM',
  '7:00 PM',
  '7:45 PM',
  '8:30 PM',
  '9:15 PM',
];

const EXPERIENCE_OPTIONS = [
  'À La Carte Dining Room',
  'The Imperial Seven-Course Tasting',
  'The Imperial Seven-Course Tasting (with Beverage Pairing)',
  'The Botanical Palace Tasting',
  'The Botanical Palace Tasting (with Beverage Pairing)',
  'Private Dining: The Velvet Conservatory',
  'Private Dining: The Brass Courtyard',
  'Private Dining: The Chef’s Spice Vault',
];

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export function ReservationModal({
  isOpen,
  initialExperience,
  initialTab = 'book',
  onClose,
  reservations,
  onSaveReservation,
  onCancelReservation,
}: ReservationModalProps) {
  const [tab, setTab] = useState<'book' | 'saved'>(initialTab);
  const [date, setDate] = useState(getDefaultDate);
  const [time, setTime] = useState('7:00 PM');
  const [guests, setGuests] = useState(2);
  const [experience, setExperience] = useState(EXPERIENCE_OPTIONS[0]);
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<Reservation | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setConfirmed(null);
      setError('');
      if (initialExperience) {
        setExperience(initialExperience);
      }
    }
  }, [isOpen, initialExperience, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError('Please select a dining date.');
      return;
    }
    if (guestName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }

    const reservation: Reservation = {
      id: `RES-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toLocaleDateString([], {
        month: 'short',
        day: 'numeric',
      }),
      guestName: guestName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      experience,
      dietaryNotes: dietaryNotes.trim(),
      status: 'Confirmed',
    };

    onSaveReservation(reservation);
    setConfirmed(reservation);
    setError('');
  };

  const allExperienceOptions = EXPERIENCE_OPTIONS.includes(experience)
    ? EXPERIENCE_OPTIONS
    : [experience, ...EXPERIENCE_OPTIONS];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Table reservation"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto bg-[#181613] hairline-box animate-fade-up"
      >
        {/* Modal Header */}
        <div className="px-6 py-5 hairline-b flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setTab('book');
                setConfirmed(null);
              }}
              className={`text-sm font-medium pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'book'
                  ? 'text-[#F4EFE6] border-[#C8A262]'
                  : 'text-[#A89F91] border-transparent hover:text-[#F4EFE6]'
              }`}
            >
              Reserve a Table
            </button>
            <button
              type="button"
              onClick={() => setTab('saved')}
              className={`text-sm font-medium pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'saved'
                  ? 'text-[#F4EFE6] border-[#C8A262]'
                  : 'text-[#A89F91] border-transparent hover:text-[#F4EFE6]'
              }`}
            >
              My Reservations ({reservations.length})
            </button>
          </div>
          <button
            type="button"
            aria-label="Close reservation dialog"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#A89F91] hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {tab === 'saved' ? (
            reservations.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-display text-3xl text-[#F4EFE6]">
                  No upcoming reservations
                </p>
                <p className="mt-2 text-sm text-[#A89F91]">
                  Bookings you make appear here with your confirmation reference.
                </p>
                <button
                  type="button"
                  onClick={() => setTab('book')}
                  className="mt-6 px-6 py-2.5 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer"
                >
                  Book a Table
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {reservations.map((res) => (
                  <div
                    key={res.id}
                    className="p-5 bg-[#11100E] hairline-box space-y-2.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-2xl text-[#F4EFE6]">
                        {res.date} · {res.time}
                      </span>
                      <span className="text-xs text-[#C8A262] tabular-nums">
                        {res.id}
                      </span>
                    </div>
                    <p className="text-sm text-[#D8D0C3]">
                      {res.guests} {res.guests === 1 ? 'guest' : 'guests'} ·{' '}
                      {res.experience}
                    </p>
                    <p className="text-xs text-[#A89F91]">
                      Booked under {res.guestName} · {res.email}
                    </p>
                    {res.dietaryNotes && (
                      <p className="text-xs text-[#A89F91]">
                        Notes: {res.dietaryNotes}
                      </p>
                    )}
                    <div className="pt-3 hairline-t flex items-center justify-between">
                      <span className="text-xs text-[#C8A262]">
                        Status: {res.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => onCancelReservation(res.id)}
                        className="text-xs text-[#A89F91] hover:text-[#F4EFE6] underline cursor-pointer"
                      >
                        Cancel Reservation
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : confirmed ? (
            <div className="py-4 space-y-6 animate-fade-up">
              <div className="w-12 h-12 bg-[#C8A262]/15 text-[#C8A262] flex items-center justify-center hairline-box">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-[#C8A262] tracking-wide">
                  Reservation Confirmed
                </p>
                <h3 className="mt-1 font-display text-4xl text-[#F4EFE6]">
                  We look forward to welcoming you
                </h3>
                <p className="mt-2 text-sm text-[#A89F91]">
                  Confirmation reference{' '}
                  <span className="text-[#F4EFE6] font-medium tabular-nums">
                    {confirmed.id}
                  </span>
                  .
                </p>
              </div>
              <div className="p-5 bg-[#11100E] hairline-box space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#A89F91]">Date & Time</span>
                  <span className="text-[#F4EFE6] tabular-nums">
                    {confirmed.date} · {confirmed.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A89F91]">Party Size</span>
                  <span className="text-[#F4EFE6] tabular-nums">
                    {confirmed.guests} {confirmed.guests === 1 ? 'guest' : 'guests'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#A89F91] shrink-0">Experience</span>
                  <span className="text-[#F4EFE6] text-right">
                    {confirmed.experience}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer"
                >
                  Done
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(null);
                    setTab('saved');
                  }}
                  className="py-3 px-5 text-sm font-medium bg-[#11100E] text-[#F4EFE6] hairline-box hover:border-[#C8A262] transition-colors cursor-pointer"
                >
                  View All
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h3 className="font-display text-3xl text-[#F4EFE6]">
                  Reserve Your Evening
                </h3>
                <p className="mt-1 text-sm text-[#A89F91]">
                  Tuesday through Sunday · Dinner service begins at 5:30 PM.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs font-medium text-[#D8D0C3] mb-1.5"
                  >
                    Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] hairline-box focus:outline-none focus:border-[#C8A262]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#D8D0C3] mb-1.5">
                    Party Size
                  </span>
                  <div className="flex items-center justify-between bg-[#11100E] hairline-box">
                    <button
                      type="button"
                      aria-label="Decrease guests"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="w-11 h-[42px] flex items-center justify-center text-[#F4EFE6] hover:text-[#C8A262] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-medium text-[#F4EFE6] tabular-nums">
                      {guests} {guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase guests"
                      onClick={() => setGuests((g) => Math.min(28, g + 1))}
                      className="w-11 h-[42px] flex items-center justify-center text-[#F4EFE6] hover:text-[#C8A262] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#D8D0C3] mb-2">
                  Preferred Seating Time
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2.5 text-xs font-medium hairline-box tabular-nums transition-colors cursor-pointer ${
                        time === slot
                          ? 'bg-[#C8A262] text-[#11100E] border-[#C8A262]'
                          : 'bg-[#11100E] text-[#D8D0C3] hover:text-[#F4EFE6]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-experience"
                  className="block text-xs font-medium text-[#D8D0C3] mb-1.5"
                >
                  Dining Experience
                </label>
                <select
                  id="res-experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] hairline-box focus:outline-none focus:border-[#C8A262]"
                >
                  {allExperienceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Full name"
                  aria-label="Guest full name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] placeholder:text-[#7F7669] hairline-box focus:outline-none focus:border-[#C8A262]"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  aria-label="Guest phone number"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] placeholder:text-[#7F7669] hairline-box focus:outline-none focus:border-[#C8A262]"
                />
              </div>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address for confirmation"
                aria-label="Guest email address"
                className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] placeholder:text-[#7F7669] hairline-box focus:outline-none focus:border-[#C8A262]"
              />

              <textarea
                rows={2}
                value={dietaryNotes}
                onChange={(e) => setDietaryNotes(e.target.value)}
                placeholder="Dietary restrictions, allergies, or occasion (optional)"
                aria-label="Dietary restrictions or occasion notes"
                className="w-full px-3.5 py-2.5 text-sm bg-[#11100E] text-[#F4EFE6] placeholder:text-[#7F7669] hairline-box focus:outline-none focus:border-[#C8A262] resize-none"
              />

              {error && <p className="text-xs text-[#D97C6E]">{error}</p>}

              <button
                type="submit"
                className="w-full py-3.5 px-6 text-sm font-medium bg-[#C8A262] text-[#11100E] hover:bg-[#D8B577] transition-colors cursor-pointer"
              >
                Confirm Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
