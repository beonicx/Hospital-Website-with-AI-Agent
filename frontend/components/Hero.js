"use client";
import Link from "next/link";
import { ArrowRight, Shield, Clock, Award, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-950 stars-bg">
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20,184,166,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-teal-500/20">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              <span className="text-sm text-teal-400 font-medium">
                #1 Multi-Specialty Hospital in Prayagraj
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="font-display text-5xl lg:text-7xl font-bold text-white leading-[1.05]">
                Your Health,{" "}
                <span className="gradient-text">Our Priority</span>
              </h1>
              <p className="text-xl text-slate-400 leading-relaxed max-w-xl">
                World-class healthcare delivered with compassion. 300+ specialists, 50+ specialties, and cutting-edge technology — all under one roof.
              </p>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Shield, text: "NABH Accredited" },
                { icon: Clock, text: "24/7 Emergency" },
                { icon: Award, text: "25+ Years Excellence" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl border border-white/5"
                >
                  <Icon className="w-4 h-4 text-teal-400" />
                  <span className="text-sm text-slate-300">{text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/appointments"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-400 text-navy-950 font-semibold rounded-2xl transition-all duration-200 hover:shadow-2xl hover:shadow-teal-500/30 hover:-translate-y-1"
              >
                Book Appointment
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/doctors"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass border border-white/10 hover:border-teal-500/30 text-white font-semibold rounded-2xl transition-all duration-200 hover:-translate-y-1"
              >
                Find a Doctor
              </Link>
            </div>
          </div>

          {/* Right — floating stats cards */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Main card */}
            <div className="absolute top-8 right-0 w-64 glass rounded-3xl p-6 border border-white/10 animate-float">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal-500/20 rounded-2xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl text-white">98.5%</div>
                  <div className="text-xs text-slate-400">Success Rate</div>
                </div>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[98%] bg-gradient-to-r from-teal-500 to-teal-400 rounded-full" />
              </div>
            </div>

            {/* Doctors card */}
            <div className="absolute top-48 left-8 glass rounded-3xl p-5 border border-white/10" style={{ animationDelay: "2s" }}>
              <div className="text-4xl font-display font-bold gradient-text">300+</div>
              <div className="text-slate-400 text-sm mt-1">Expert Specialists</div>
              <div className="flex -space-x-2 mt-3">
                {[44, 32, 68, 85].map((n) => (
                  <img
                    key={n}
                    src={`https://randomuser.me/api/portraits/${n % 2 === 0 ? "women" : "men"}/${n}.jpg`}
                    alt="doctor"
                    className="w-8 h-8 rounded-full border-2 border-navy-900 object-cover"
                  />
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-navy-900 bg-teal-500/20 flex items-center justify-center text-xs text-teal-400">
                  +296
                </div>
              </div>
            </div>

            {/* Emergency card */}
            <div className="absolute bottom-16 right-12 glass rounded-3xl p-5 border border-teal-500/20 glow-teal-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-xs text-red-400 font-medium">Emergency Available</span>
              </div>
              <div className="font-mono text-teal-400 text-lg font-bold">1800-MEDICARE</div>
              <div className="text-slate-500 text-xs mt-1">Toll-free · 24/7 Active</div>
            </div>

            {/* Patients card */}
            <div className="absolute bottom-8 left-16 glass rounded-2xl p-4 border border-white/10">
              <div className="text-2xl font-display font-bold text-white">2M+</div>
              <div className="text-slate-400 text-xs">Patients Treated</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-slate-500 tracking-widest uppercase font-mono">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </div>
      </div>
    </section>
  );
}
