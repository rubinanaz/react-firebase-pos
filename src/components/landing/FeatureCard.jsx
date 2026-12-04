export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="p-6 rounded-xl border border-gray-200 bg-white hover:border-accent/40 hover:shadow-md transition-all">
      <div className="w-11 h-11 rounded-lg bg-primary-light flex items-center justify-center mb-4">
        <Icon size={22} className="text-accent" strokeWidth={2} />
      </div>
      <h3 className="text-base font-bold text-heading mb-2">{title}</h3>
      <p className="text-sm text-body leading-relaxed">{description}</p>
    </div>
  );
}
