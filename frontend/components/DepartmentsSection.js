"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Users, Bed, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function DepartmentsSection() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/departments?limit=8`)
      .then((r) => r.json())
      .then((d) => setDepartments(d.data || []))
      .catch(() => setDepartments([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #060b24 0%, #0a0f2e 100%)" }}>
      <div className="absolute inset-0 hero-pattern opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="text-teal-400 text-sm font-mono tracking-widest uppercase">
            Medical Specialties
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            Our <span className="gradient-text">Departments</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Comprehensive care across 50+ specialties with state-of-the-art infrastructure and multidisciplinary teams.
          </p>
        </div>

        {/* Departments Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={`/departments/${dept.id}`}
                className="glass glass-hover rounded-2xl p-6 border border-white/10 group cursor-pointer"
              >
                {/* Color accent */}
                <div
                  className="w-12 h-12 rounded-2xl mb-4 flex items-center justify-center text-2xl"
                  style={{ background: `${dept.color}20`, color: dept.color }}
                >
                  <span style={{ color: dept.color }}>🏥</span>
                </div>

                {/* Content */}
                <h3 className="font-display font-semibold text-white text-lg mb-2 group-hover:text-teal-400 transition-colors">
                  {dept.name}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4">
                  {dept.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-teal-500" />
                    {dept.doctorCount} Doctors
                  </span>
                  <span className="flex items-center gap-1">
                    <Bed className="w-3.5 h-3.5 text-indigo-400" />
                    {dept.bedCount} Beds
                  </span>
                </div>

                {/* Services preview */}
                <div className="flex flex-wrap gap-1.5">
                  {dept.services.slice(0, 2).map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2 py-0.5 rounded-md"
                      style={{ background: `${dept.color}15`, color: dept.color }}
                    >
                      {s}
                    </span>
                  ))}
                  {dept.services.length > 2 && (
                    <span className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-slate-500">
                      +{dept.services.length - 2}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            href="/departments"
            className="inline-flex items-center gap-2 px-6 py-3 glass border border-white/10 hover:border-teal-500/30 text-teal-400 rounded-xl transition-all hover:-translate-y-0.5"
          >
            View All Departments <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
