"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, Clock, User, Mail, Phone, FileText, CheckCircle, Loader2, ChevronRight } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function AppointmentForm() {
  const searchParams = useSearchParams();
  const preselectedDoctorId = searchParams.get("doctor");

  const [doctors, setDoctors] = useState([]);
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    doctorId: preselectedDoctorId || "",
    date: "",
    timeSlot: "",
    reason: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/doctors?limit=50`)
      .then((r) => r.json())
      .then((d) => setDoctors(d.data || []));
  }, []);

  useEffect(() => {
    if (form.doctorId && form.date) {
      fetch(`${API_URL}/api/appointments/slots/${form.doctorId}/${form.date}`)
        .then((r) => r.json())
        .then((d) => setSlots(d.data || []));
    }
  }, [form.doctorId, form.date]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess(data.data);
    } catch (err) {
      setError(err.message || "Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-lg mx-auto text-center py-12 space-y-6">
        <div className="w-20 h-20 bg-teal-500/20 border border-teal-500/30 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-10 h-10 text-teal-400" />
        </div>
        <h2 className="font-display text-3xl font-bold text-white">Appointment Confirmed!</h2>
        <p className="text-slate-400">
          Your appointment has been successfully booked. We&apos;ve sent a confirmation to your email.
        </p>
        <div className="glass border border-teal-500/20 rounded-2xl p-6 text-left space-y-3">
          {[
            ["Patient", success.patientName],
            ["Date", success.date],
            ["Time", success.timeSlot],
            ["Booking ID", success.id.slice(0, 8).toUpperCase()],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between text-sm">
              <span className="text-slate-500">{label}</span>
              <span className="text-white font-medium">{value}</span>
            </div>
          ))}
        </div>
        <button
          onClick={() => { setSuccess(null); setForm({ patientName: "", patientEmail: "", patientPhone: "", doctorId: "", date: "", timeSlot: "", reason: "" }); }}
          className="px-8 py-3 bg-teal-500 hover:bg-teal-400 text-navy-950 font-semibold rounded-xl transition-all"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      {/* Patient Info */}
      <div className="glass border border-white/10 rounded-3xl p-7 space-y-5">
        <h3 className="font-display font-semibold text-lg text-white flex items-center gap-2">
          <User className="w-5 h-5 text-teal-400" /> Patient Information
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">Full Name *</label>
            <input
              required
              type="text"
              value={form.patientName}
              onChange={(e) => setForm({ ...form, patientName: e.target.value })}
              placeholder="Your full name"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-500/50"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-2">Phone *</label>
            <input
              required
              type="tel"
              value={form.patientPhone}
              onChange={(e) => setForm({ ...form, patientPhone: e.target.value })}
              placeholder="+91 XXXXX XXXXX"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-500/50"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-slate-400 mb-2">Email *</label>
            <input
              required
              type="email"
              value={form.patientEmail}
              onChange={(e) => setForm({ ...form, patientEmail: e.target.value })}
              placeholder="your@email.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-500/50"
            />
          </div>
        </div>
      </div>

      {/* Appointment Details */}
      <div className="glass border border-white/10 rounded-3xl p-7 space-y-5">
        <h3 className="font-display font-semibold text-lg text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-teal-400" /> Appointment Details
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm text-slate-400 mb-2">Select Doctor *</label>
            <select
              required
              value={form.doctorId}
              onChange={(e) => setForm({ ...form, doctorId: e.target.value, timeSlot: "" })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-teal-500/50 appearance-none"
            >
              <option value="">Choose a doctor...</option>
              {doctors.filter((d) => d.available).map((d) => (
                <option key={d.id} value={d.id} className="bg-navy-900">
                  {d.name} — {d.specialty} (₹{d.consultationFee})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-2">Preferred Date *</label>
            <input
              required
              type="date"
              value={form.date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setForm({ ...form, date: e.target.value, timeSlot: "" })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-teal-500/50"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-2">Time Slot *</label>
            {slots.length > 0 ? (
              <div className="grid grid-cols-2 gap-2">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setForm({ ...form, timeSlot: slot })}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      form.timeSlot === slot
                        ? "bg-teal-500 text-navy-950"
                        : "glass border border-white/10 text-slate-400 hover:border-teal-500/30 hover:text-teal-400"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            ) : (
              <div className="h-10 flex items-center text-sm text-slate-500">
                {form.doctorId && form.date ? "No slots available" : "Select doctor & date"}
              </div>
            )}
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-slate-400 mb-2">Reason for Visit</label>
            <textarea
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              placeholder="Briefly describe your symptoms or reason for consultation..."
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-500/50 resize-none"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || !form.timeSlot}
        className="w-full py-4 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed text-navy-950 font-bold rounded-2xl transition-all hover:shadow-xl hover:shadow-teal-500/30 flex items-center justify-center gap-2 text-base"
      >
        {submitting ? (
          <><Loader2 className="w-5 h-5 animate-spin" /> Confirming...</>
        ) : (
          <><CheckCircle className="w-5 h-5" /> Confirm Appointment</>
        )}
      </button>
    </form>
  );
}

export default function AppointmentsPage() {
  return (
    <div className="min-h-screen bg-navy-950 pt-24">
      <div className="relative bg-navy-900 border-b border-white/5 py-14 overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-teal-400 text-sm font-mono tracking-widest uppercase mb-3">
            Schedule
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
            Book an <span className="gradient-text">Appointment</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl">
            Schedule your consultation with our specialists in just a few clicks.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <Suspense fallback={<div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-teal-500 animate-spin" /></div>}>
          <AppointmentForm />
        </Suspense>
      </div>
    </div>
  );
}
