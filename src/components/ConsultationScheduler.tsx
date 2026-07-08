import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, Mail, Sparkles, AlertCircle, FileCheck2 } from 'lucide-react';
import { designers } from '../data';
import { ConsultationBooking } from '../types';

interface ConsultationSchedulerProps {
  preFilledRoomType?: string;
  preFilledBudget?: string;
  preFilledMoodboard?: string;
  onClearPreFill?: () => void;
}

export default function ConsultationScheduler({
  preFilledRoomType = '',
  preFilledBudget = '',
  preFilledMoodboard = '',
  onClearPreFill
}: ConsultationSchedulerProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    roomType: '',
    budgetRange: '',
    designerId: designers[0].id,
    preferredDate: '',
    preferredTime: '10:00 AM - 12:30 PM',
    notes: ''
  });

  const [bookingSuccess, setBookingSuccess] = useState<ConsultationBooking | null>(null);
  const [error, setError] = useState<string>('');

  // Sync pre-fills
  useEffect(() => {
    if (preFilledRoomType || preFilledBudget || preFilledMoodboard) {
      let combinedNotes = formData.notes;
      if (preFilledMoodboard) {
        combinedNotes = `${preFilledMoodboard}\n${combinedNotes}`;
      }

      setFormData(prev => ({
        ...prev,
        roomType: preFilledRoomType || prev.roomType,
        budgetRange: preFilledBudget ? `Approx. ${preFilledBudget}` : prev.budgetRange,
        notes: combinedNotes
      }));
    }
  }, [preFilledRoomType, preFilledBudget, preFilledMoodboard]);

  // Generate next 7 dates starting tomorrow
  const availableDates = React.useMemo(() => {
    const dates = [];
    const options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      // Format as nice visual label and standard ISO string
      dates.push({
        label: d.toLocaleDateString('en-US', options),
        value: d.toISOString().split('T')[0]
      });
    }
    return dates;
  }, []);

  // Set default date to tomorrow
  useEffect(() => {
    if (availableDates.length > 0 && !formData.preferredDate) {
      setFormData(prev => ({ ...prev, preferredDate: availableDates[0].value }));
    }
  }, [availableDates]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.phone) {
      setError('Please fill in your name, email, and contact number.');
      return;
    }

    // Generate simulated confirmation
    const bookingId = `MP-CS-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: ConsultationBooking = {
      id: bookingId,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      roomType: formData.roomType || 'Bespoke Interior consultation',
      budgetRange: formData.budgetRange || 'To be discussed',
      preferredDate: formData.preferredDate,
      preferredTime: formData.preferredTime,
      designerId: formData.designerId,
      notes: formData.notes
    };

    setBookingSuccess(newBooking);
  };

  const handleReset = () => {
    setBookingSuccess(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      roomType: '',
      budgetRange: '',
      designerId: designers[0].id,
      preferredDate: availableDates[0].value,
      preferredTime: '10:00 AM - 12:30 PM',
      notes: ''
    });
    if (onClearPreFill) onClearPreFill();
  };

  const selectedDesigner = designers.find(d => d.id === formData.designerId) || designers[0];

  return (
    <div className="bg-white border border-[#E5E2DD] rounded-none overflow-hidden p-6 md:p-10 shadow-none transition-all duration-300">
      {bookingSuccess ? (
        <div className="text-center py-8 px-4 max-w-lg mx-auto">
          <div className="w-16 h-16 bg-emerald-50 rounded-none flex items-center justify-center mx-auto mb-6 border border-emerald-100">
            <FileCheck2 className="w-8 h-8 text-emerald-600" />
          </div>
          <span className="text-emerald-700 text-[10px] font-bold tracking-widest uppercase bg-emerald-50 px-3 py-1 rounded-none border border-emerald-100">
            Consultation Confirmed
          </span>
          <h3 className="text-3xl font-display text-neutral-900 font-light tracking-tight mt-4">See You Soon!</h3>
          <p className="text-neutral-500 text-xs mt-3">
            An elegant virtual structural and building consultation has been reserved on our schedule. Our coordinator and selected structural architect will contact you within 2 hours.
          </p>

          {/* Luxury Receipt Block */}
          <div className="bg-[#F9F8F6] border border-[#E5E2DD] rounded-none p-5 my-8 text-left space-y-4">
            <div className="flex justify-between border-b border-[#E5E2DD] pb-3">
              <span className="text-neutral-400 text-[10px] font-mono tracking-wider">BOOKING ID</span>
              <span className="text-[#1A1A1A] font-bold font-mono tracking-wider">{bookingSuccess.id}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-neutral-400 block uppercase font-mono tracking-wide text-[9px]">Client</span>
                <span className="text-[#1A1A1A] font-semibold">{bookingSuccess.name}</span>
              </div>
              <div>
                <span className="text-neutral-400 block uppercase font-mono tracking-wide text-[9px]">Room Type</span>
                <span className="text-[#1A1A1A] font-semibold truncate block">{bookingSuccess.roomType}</span>
              </div>
              <div>
                <span className="text-neutral-400 block uppercase font-mono tracking-wide text-[9px]">Scheduled Date</span>
                <span className="text-[#1A1A1A] font-semibold">
                  {availableDates.find(d => d.value === bookingSuccess.preferredDate)?.label || bookingSuccess.preferredDate}
                </span>
              </div>
              <div>
                <span className="text-neutral-400 block uppercase font-mono tracking-wide text-[9px]">Time Window</span>
                <span className="text-[#1A1A1A] font-semibold">{bookingSuccess.preferredTime}</span>
              </div>
            </div>

            <div className="border-t border-[#E5E2DD] pt-3 flex gap-3 items-center">
              <img
                src={selectedDesigner.avatar}
                alt={selectedDesigner.name}
                className="w-10 h-10 rounded-none object-cover border border-[#E5E2DD]"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-neutral-400 block text-[9px] font-mono tracking-wide uppercase">Assigned Architect</span>
                <span className="text-neutral-800 font-bold text-xs">{selectedDesigner.name}</span>
                <span className="text-neutral-500 block text-[10px]">{selectedDesigner.specialty}</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="bg-[#1A1A1A] hover:bg-[#A39074] text-white px-8 py-3.5 rounded-none text-xs font-bold tracking-widest uppercase transition-all duration-300"
          >
            Schedule Another Consultation
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="mb-4">
            <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block mb-2">Reserve Slot</span>
            <h3 className="text-3xl font-display text-[#1A1A1A] font-light tracking-tight">Book Your Virtual Construction Survey</h3>
            <p className="text-neutral-500 text-xs mt-1">
              Select your timeline, assign your preferred custom builder or structural architect, and let us build structures that inspire. Virtual surveys are complimentary.
            </p>
          </div>

          {/* Active Pre-fill Alert if present */}
          {(preFilledRoomType || preFilledBudget) && (
            <div className="bg-[#A39074]/10 border border-[#A39074]/40 p-3.5 rounded-none flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#A39074] shrink-0 mt-0.5" />
              <div className="flex-grow">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A] block">Pre-filled Configuration Applied</span>
                <span className="text-xs text-neutral-700 block mt-0.5">
                  Room: <strong>{preFilledRoomType || 'Custom'}</strong> | Budget Estimate: <strong>{preFilledBudget || 'Checked'}</strong>
                </span>
              </div>
              {onClearPreFill && (
                <button
                  type="button"
                  onClick={onClearPreFill}
                  className="text-neutral-500 hover:text-neutral-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-none border border-neutral-300 hover:bg-white"
                >
                  Clear
                </button>
              )}
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-none flex items-center gap-3 text-xs">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contact Details */}
            <div className="space-y-4">
              <div>
                <label className="text-neutral-700 text-xs font-bold uppercase tracking-wider block mb-2">Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#A39074] focus:bg-white py-3 pl-11 pr-4 rounded-none text-sm transition-all focus:outline-none focus:ring-1 focus:ring-[#A39074]"
                  />
                </div>
              </div>

              <div>
                <label className="text-neutral-700 text-xs font-bold uppercase tracking-wider block mb-2">Email Address *</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#A39074] focus:bg-white py-3 pl-11 pr-4 rounded-none text-sm transition-all focus:outline-none focus:ring-1 focus:ring-[#A39074]"
                  />
                </div>
              </div>

              <div>
                <label className="text-neutral-700 text-xs font-bold uppercase tracking-wider block mb-2">Phone Number *</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#A39074] focus:bg-white py-3 pl-11 pr-4 rounded-none text-sm transition-all focus:outline-none focus:ring-1 focus:ring-[#A39074]"
                  />
                </div>
              </div>
            </div>

            {/* Scope details */}
            <div className="space-y-4">
              <div>
                <label className="text-neutral-700 text-xs font-bold uppercase tracking-wider block mb-2">Scope / Room Type</label>
                <input
                  type="text"
                  placeholder="e.g. Living room, 3 BHK, kitchen"
                  value={formData.roomType}
                  onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#A39074] focus:bg-white py-3 px-4 rounded-none text-sm transition-all focus:outline-none focus:ring-1 focus:ring-[#A39074]"
                />
              </div>

              <div>
                <label className="text-neutral-700 text-xs font-bold uppercase tracking-wider block mb-2">Approximate Budget (INR)</label>
                <input
                  type="text"
                  placeholder="e.g. 5 - 8 Lakhs, To be discussed"
                  value={formData.budgetRange}
                  onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#A39074] focus:bg-white py-3 px-4 rounded-none text-sm transition-all focus:outline-none focus:ring-1 focus:ring-[#A39074]"
                />
              </div>

              <div>
                <label className="text-neutral-700 text-xs font-bold uppercase tracking-wider block mb-2">Assign Dedicated Architect</label>
                <select
                  value={formData.designerId}
                  onChange={(e) => setFormData({ ...formData, designerId: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#A39074] focus:bg-white py-3 px-3 rounded-none text-sm transition-all focus:outline-none focus:ring-1 focus:ring-[#A39074] appearance-none"
                >
                  {designers.map(des => (
                    <option key={des.id} value={des.id}>
                      {des.name} ({des.role})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="border-t border-[#E5E2DD] pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Date selection slots */}
              <div>
                <label className="text-neutral-700 text-xs font-bold uppercase tracking-wider block mb-3">Preferred Date *</label>
                <div className="grid grid-cols-4 gap-2">
                  {availableDates.map(date => (
                    <button
                      key={date.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, preferredDate: date.value })}
                      className={`py-2 text-[10px] font-bold text-center rounded-none border transition-all ${
                        formData.preferredDate === date.value
                          ? 'bg-[#A39074] text-white border-[#A39074]'
                          : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      {date.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time selection slots */}
              <div>
                <label className="text-neutral-700 text-xs font-bold uppercase tracking-wider block mb-3">Time Window *</label>
                <div className="flex flex-col gap-2">
                  {['10:00 AM - 12:30 PM (Morning)', '2:00 PM - 4:30 PM (Afternoon)', '5:30 PM - 7:00 PM (Evening)'].map(time => {
                    const isSelected = formData.preferredTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setFormData({ ...formData, preferredTime: time })}
                        className={`py-2 px-3 text-left text-xs font-medium rounded-none border flex justify-between items-center transition-all ${
                          isSelected
                            ? 'bg-[#1A1A1A] text-white border-neutral-900'
                            : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-neutral-400'
                        }`}
                      >
                        <span>{time}</span>
                        {isSelected && <Clock className="w-3.5 h-3.5 text-[#A39074]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="text-neutral-700 text-xs font-bold uppercase tracking-wider block mb-2">Design Aspirations & Custom Notes</label>
            <textarea
              rows={3}
              placeholder="Tell us about your home, layout, and style preferences. Paste moodboards or material codes here..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#A39074] focus:bg-white py-3 px-4 rounded-none text-sm transition-all focus:outline-none focus:ring-1 focus:ring-[#A39074] font-sans"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="w-full md:w-auto bg-[#A39074] hover:bg-[#b0936c] text-white font-bold text-xs tracking-widest uppercase px-10 py-4 rounded-none transition-all duration-300"
            >
              Confirm Design Booking
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
