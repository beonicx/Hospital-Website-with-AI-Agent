const stats = [
  { value: "300+", label: "Expert Doctors" },
  { value: "50+", label: "Specialties" },
  { value: "2M+", label: "Patients Treated" },
  { value: "98.5%", label: "Success Rate" },
  { value: "25+", label: "Years of Excellence" },
  { value: "24/7", label: "Emergency Care" },
];

export default function StatsBar() {
  return (
    <section className="relative bg-gradient-to-r from-teal-600 via-teal-500 to-teal-600 py-6 overflow-hidden">
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "30px 30px" }}
      />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-display font-bold text-2xl md:text-3xl text-navy-950">
                {value}
              </div>
              <div className="text-sm text-navy-900/70 font-medium mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
