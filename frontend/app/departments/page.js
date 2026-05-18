"use client";
import { useState, useEffect } from "react";
import Pagination from "../../components/Pagination";
import { Users, Bed, ChevronRight, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/api/departments?page=${page}&limit=6`)
      .then((r) => r.json())
      .then((d) => { setDepartments(d.data || []); setPagination(d.pagination); })
      .catch(() => setDepartments([]))
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className="min-h-screen bg-navy-950 pt-24">
      <div className="relative bg-navy-900 border-b border-white/5 py-14 overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-teal-400 text-sm font-mono tracking-widest uppercase mb-3">Medical Specialties</div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
            Our <span className="gradient-text">Departments</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            50+ specialties under one roof with world-class infrastructure and expert multidisciplinary teams.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.map((dept) => (
                <div key={dept.id} className="glass glass-hover border border-white/10 rounded-3xl p-7 group">
                  <div className="w-14 h-14 rounded-2xl mb-5 flex items-center justify-center text-3xl"
                    style={{ background: `${dept.color}20` }}>
                    🏥
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-teal-400 transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{dept.description}</p>
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-5">
                    <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-teal-500" />{dept.doctorCount} Doctors</span>
                    <span className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-indigo-400" />{dept.bedCount} Beds</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {dept.services.map((s) => (
                      <span key={s} className="text-xs px-3 py-1 rounded-lg"
                        style={{ background: `${dept.color}15`, color: dept.color }}>
                        {s}
                      </span>
                    ))}
                  </div>
                  <button className="flex items-center gap-1 text-sm font-medium transition-colors"
                    style={{ color: dept.color }}>
                    Learn More <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <Pagination pagination={pagination} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
