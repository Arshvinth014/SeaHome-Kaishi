import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Mail,
  Monitor,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { PropertyListingAgency } from './seahomeRentalPropertyDetailData';

const ORANGE = '#f38100';
const BLUE = '#4a90e2';
const HEADER_BG = '#c4a574';
const PANEL_BG = '#faf6ee';
const CRIMSON = '#0284c7';

const ICON_CLASS = 'h-6 w-6 sm:h-7 sm:w-7';

type Props = {
  agency: PropertyListingAgency;
};

function InquiryCta({
  label,
  icon,
  variant,
  badge,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  variant: 'orange' | 'blue' | 'phone';
  badge?: string;
  onClick?: () => void;
}) {
  const isPhone = variant === 'phone';
  const isOrange = variant === 'orange';
  const bg = isPhone ? '#fff' : isOrange ? ORANGE : BLUE;
  const color = isPhone ? ORANGE : '#fff';
  const border = isPhone ? `2px solid ${ORANGE}` : 'none';

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative flex min-h-[4.5rem] flex-col items-center justify-center gap-1 rounded-sm px-2 py-3 text-center text-xs font-bold leading-tight transition-opacity hover:opacity-95 active:scale-[0.99] sm:min-h-[5rem] sm:text-sm"
      style={{ backgroundColor: bg, color, border }}
    >
      {badge ? (
        <span className="absolute left-1 top-1 rounded-sm bg-[#fff9c4] px-1.5 py-0.5 text-[9px] font-bold text-gray-900 shadow sm:text-[10px]">
          {badge}
        </span>
      ) : null}
      {icon}
      <span>{label}</span>
    </button>
  );
}

const SeahomeRentalPropertyInquirySection: React.FC<Props> = ({ agency }) => {
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    bookingType: 'Direct Property Reservation',
    preferredDate: '',
    fullName: '',
    email: '',
    phone: '',
    notes: '',
  });

  const scrollToQuickInquiry = () => {
    const target = document.getElementById('quick-inquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenBooking = () => {
    setBookingSubmitted(false);
    setBookingModalOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
  };

  return (
    <>
      <section
        id="inquire"
        className="mt-6 overflow-hidden rounded-sm border border-[#d4c4a8] bg-white"
        style={{ backgroundColor: PANEL_BG }}
      >
        <div
          className="px-3 py-2.5 text-center text-xs font-bold text-white sm:text-sm"
          style={{ backgroundColor: HEADER_BG }}
        >
          Please contact us for vacancy updates, viewings, and any questions about this property.
        </div>

        <div className="border-b border-[#e8dcc8] px-4 py-3 sm:px-5">
          <p className="text-sm font-bold text-gray-900">{agency.branchName}</p>
          <p className="mt-1 text-xs text-gray-800 sm:text-sm">{agency.contactLabel}</p>
          <p className="mt-1 text-[11px] text-gray-600 sm:text-xs">
            Closed: {agency.closedDay} · Hours: {agency.businessHours}
          </p>
        </div>

        <div className="grid gap-4 px-4 pt-4 pb-3 sm:px-5 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-center text-[11px] font-bold text-gray-700 sm:text-xs">
              Send an inquiry (free)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <InquiryCta
                label="Email"
                variant="orange"
                badge="Easy 1 min"
                icon={<Mail className={ICON_CLASS} strokeWidth={2} />}
                onClick={scrollToQuickInquiry}
              />
              <InquiryCta
                label="View Inquiry"
                variant="orange"
                icon={<Building2 className={ICON_CLASS} strokeWidth={2} />}
                onClick={scrollToQuickInquiry}
              />
              <div className="flex flex-col gap-1">
                <InquiryCta
                  label={phoneRevealed ? '050-5833-2422' : 'Phone'}
                  variant="phone"
                  icon={<Phone className={ICON_CLASS} strokeWidth={2} />}
                  onClick={() => setPhoneRevealed(true)}
                />
              </div>
            </div>
            <p className="mt-1.5 text-center text-[10px] leading-snug text-gray-500 sm:text-[11px]">
              {phoneRevealed
                ? 'Call +81-50-5833-2422 and share the Listing ID below.'
                : 'Tap to reveal the number, then call from your phone.'}
            </p>
          </div>

          <div>
            <p className="mb-2 text-center text-[11px] font-bold text-gray-700 sm:text-xs">
              Speak with the agency directly (free)
            </p>
            <div className="grid grid-cols-1 gap-2">
              {/* Visit branch temporarily disabled
              <InquiryCta
                label="Visit branch"
                variant="blue"
                icon={<Calendar className={ICON_CLASS} strokeWidth={2} />}
              />
              */}
              <InquiryCta
                label="Online consult"
                variant="blue"
                icon={<Monitor className={ICON_CLASS} strokeWidth={2} />}
                onClick={scrollToQuickInquiry}
              />
            </div>
            <p className="mt-2 text-right text-[10px] text-gray-600 sm:text-[11px]">
              Listing ID: {agency.managementNumber}
            </p>
          </div>
        </div>

        {/* Book Now Primary CTA Bar */}
        <div className="px-4 pb-4 pt-1 sm:px-5">
          <button
            type="button"
            onClick={handleOpenBooking}
            className="group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-lg bg-gradient-to-r from-sky-600 via-sky-700 to-blue-800 px-5 py-3.5 text-white shadow-md shadow-sky-900/15 ring-1 ring-sky-400/30 transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-500 hover:via-sky-600 hover:to-blue-700 hover:shadow-lg active:scale-[0.99]"
          >
            <span className="flex items-center gap-3 text-left">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/25 backdrop-blur-xs transition-transform duration-200 group-hover:scale-105">
                <CalendarCheck className="h-5 w-5 text-white" strokeWidth={2.2} />
              </span>
              <span>
                <span className="block text-sm font-extrabold tracking-wide sm:text-base">
                  Book Now
                </span>
                <span className="block text-[11px] font-medium text-sky-100 sm:text-xs">
                  Reserve this property online · Free priority confirmation
                </span>
              </span>
            </span>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/25 transition-colors group-hover:bg-white/25">
              <span className="hidden sm:inline">Instant Request</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#e8dcc8] px-4 py-3 sm:flex-row sm:items-end sm:justify-between sm:px-5">
          <p className="text-[11px] font-semibold leading-snug sm:text-xs" style={{ color: CRIMSON }}>
            {agency.referralNote}
          </p>
        </div>
      </section>

      {/* Book Now Interactive Modal */}
      {bookingModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setBookingModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-book-now-title"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 bg-gradient-to-r from-[#04122d] via-sky-800 to-blue-900 px-6 py-4 text-white">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-sky-100">
                  <ShieldCheck className="h-3.5 w-3.5 text-sky-300" />
                  <span>Listing ID: {agency.managementNumber}</span>
                </div>
                <h3 id="property-book-now-title" className="text-lg font-black tracking-tight">
                  Book This Property
                </h3>
                <p className="text-xs text-sky-100/90">
                  {agency.branchName} · {agency.contactLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingModalOpen(false)}
                aria-label="Close booking dialog"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {bookingSubmitted ? (
                <div className="space-y-4 py-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-black text-slate-900">
                      Booking Request Submitted!
                    </h4>
                    <p className="text-xs text-slate-600 sm:text-sm">
                      Thank you, <span className="font-bold text-slate-900">{bookingForm.fullName}</span>. Our bilingual team at{' '}
                      <span className="font-bold text-sky-800">{agency.branchName}</span> will confirm your reservation shortly.
                    </p>
                  </div>
                  <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3.5 text-left text-xs text-slate-700 space-y-1">
                    <p>
                      <span className="font-bold text-slate-900">Request Type:</span> {bookingForm.bookingType}
                    </p>
                    <p>
                      <span className="font-bold text-slate-900">Preferred Date:</span>{' '}
                      {bookingForm.preferredDate || 'Earliest available'}
                    </p>
                    <p>
                      <span className="font-bold text-slate-900">Reference ID:</span> {agency.managementNumber}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookingModalOpen(false)}
                    className="w-full rounded-xl bg-sky-700 py-2.5 text-sm font-bold text-white transition hover:bg-sky-800"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-3.5 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-800">
                        Booking Option
                      </label>
                      <select
                        value={bookingForm.bookingType}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, bookingType: e.target.value })
                        }
                        className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      >
                        <option value="Direct Property Reservation">Direct Property Reservation</option>
                        <option value="Online Video Viewing & Hold">Online Video Viewing &amp; Hold</option>
                        <option value="In-Person Viewing & Application">In-Person Viewing &amp; Application</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-800">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        value={bookingForm.preferredDate}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, preferredDate: e.target.value })
                        }
                        className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-800">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Tanaka"
                      value={bookingForm.fullName}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, fullName: e.target.value })
                      }
                      className="w-full rounded-xl border border-sky-200 bg-slate-50/60 px-3 py-2 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-800">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={bookingForm.email}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, email: e.target.value })
                        }
                        className="w-full rounded-xl border border-sky-200 bg-slate-50/60 px-3 py-2 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-800">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+81 90-0000-0000"
                        value={bookingForm.phone}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, phone: e.target.value })
                        }
                        className="w-full rounded-xl border border-sky-200 bg-slate-50/60 px-3 py-2 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-800">
                      Notes / Move-in Questions (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Preferred move-in date, visa/guarantor questions, or viewing notes..."
                      value={bookingForm.notes}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, notes: e.target.value })
                      }
                      className="w-full rounded-xl border border-sky-200 bg-slate-50/60 px-3 py-2 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-800 py-3 text-sm font-extrabold text-white shadow-md transition hover:from-sky-500 hover:to-blue-700"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Confirm Book Now Request</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SeahomeRentalPropertyInquirySection;
