"use client";
import { useState, useEffect, useCallback } from "react";
import DoctorCard from "../../components/DoctorCard";
import Pagination from "../../components/Pagination";
import { Search, Filter, SlidersHorizontal, X, Loader2, ChevronDown } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

const SPECIALTIES = [
  "All", "Cardiology", "Neurology", "Orthopedics", "Oncology",
  "Pediatrics", "Gastroenterology", "Dermatology", "Pulmonology",
  "Endocrinology", "Nephrology", "Ophthalmology", "Psychiatry",
];

const SORT_OPTIONS = [
  { value: "rating", label: "Highest Rated" },
  { value: "experience", label: "Most Experienced" },
  { value: "fee", label: "Lowest Fee" },
];

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [available, setAvailable] = useState("");
  const [sort, setSort] = useState("rating");
  const [page, setPage] = useState(1);

  const fetchDoctors = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({
      page,
      limit: 6,
      sort,
      ...(search && { search }),
      ...(specialty !== "All" && { specialty }),
      ...(available && { available }),
    });

    try {
      const res = await fetch(`${API_URL}/api/doctors?${params}`);
      const data = await res.json();
      setDoctors(data.data || []);
      setPagination(data.pagination);
    } catch {
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  }, [page, search, specialty, available, sort]);

  useEffect(() => {
    const t = setTimeout(fetchDoctors, 300);
    return () => clearTimeout(t);
  }, [fetchDoctors]);

  const handleFilter = (key, value) => {
    setPage(1);
    if (key === "search") setSearch(value);
    if (key === "specialty") setSpecialty(value);
    if (key === "available") setAvailable(value);
    if (key === "sort") setSort(value);
  };

  return (
    <div className="min-h-screen bg-navy-950 pt-24">
      {/* Page header */}
      <div className="relative bg-navy-900 border-b border-white/5 py-14 overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-teal-400 text-sm font-mono tracking-widest uppercase mb-3">
            Our Medical Team
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
            Find Your <span className="gradient-text">Doctor</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            Browse our team of 300+ specialist physicians across every medical discipline.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="glass border border-white/10 rounded-3xl p-6 mb-10 space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => handleFilter("search", e.target.value)}
              placeholder="Search by name, specialty, or department..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50 transition-colors text-sm"
            />
            {search && (
              <button
                onClick={() => handleFilter("search", "")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Specialty filter */}
          <div className="flex flex-wrap gap-2">
            {SPECIALTIES.map((s) => (
              <button
                key={s}
                onClick={() => handleFilter("specialty", s)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  specialty === s
                    ? "bg-teal-500 text-navy-950 shadow-lg shadow-teal-500/25"
                    : "glass border border-white/10 text-slate-400 hover:text-teal-400 hover:border-teal-500/30"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Additional filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <select
              value={available}
              onChange={(e) => handleFilter("available", e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:border-teal-500/50 appearance-none cursor-pointer"
            >
              <option value="">All Availability</option>
              <option value="true">Available Now</option>
              <option value="false">Not Available</option>
            </select>
            <select
              value={sort}
              onChange={(e) => handleFilter("sort", e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:border-teal-500/50 appearance-none cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Results count */}
          {pagination && (
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>
                Showing{" "}
                <span className="text-teal-400 font-medium">{doctors.length}</span>{" "}
                of{" "}
                <span className="text-white">{pagination.totalItems}</span>{" "}
                doctors
              </span>
              <button
                onClick={() => {
                  setSearch(""); setSpecialty("All");
                  setAvailable(""); setSort("rating"); setPage(1);
                }}
                className="text-slate-500 hover:text-teal-400 transition-colors flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-10 h-10 text-teal-500 animate-spin" />
            <p className="text-slate-500 text-sm">Loading doctors...</p>
          </div>
        ) : doctors.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-display text-2xl font-bold text-white mb-2">No doctors found</h3>
            <p className="text-slate-500">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
            <Pagination pagination={pagination} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
