const FEATURES = [
  { title: 'Bold Aesthetic', desc: 'Designed to make heads turn — available in vibrant sneakers.' },
  { title: 'Eco-Conscious Build', desc: 'Made with recycled materials — wear with impact, not guilt.' },
  { title: 'Street-Ready Grip', desc: 'No slips, no stumbles — rubber outsoles built for traction.' },
  { title: 'Ergonomic Design', desc: 'Engineered for all-day comfort with premium sole cushioning.' },
  { title: 'Breathable Materials', desc: 'Stay cool and dry with airflow mesh that adapts to your movement.' },
];

export default function ProductFeatures() {
  return (
    <section className="bg-[var(--kd-surface)] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-[var(--kd-text)] text-2xl md:text-3xl font-bold uppercase mb-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Product Features
        </h2>
        <p className="text-[var(--kd-muted)] mb-10">Crafted to Perform. Built to Impress.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-[var(--kd-bg)] rounded-xl p-6 border border-[var(--kd-border)]">
              <div className="w-10 h-10 rounded-full bg-[var(--kd-accent)] mb-4" />
              <h3 className="text-[var(--kd-text)] font-semibold mb-2">{f.title}</h3>
              <p className="text-[var(--kd-muted)] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}