export default function AboutCompany() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-primary">Amfortech</h1>
      <p className="text-sm opacity-70 leading-relaxed">
        Amfortech provides innovative digital solutions including web development, 
        mobile applications, AI systems, and SaaS platforms.
      </p>

      <div className="stats shadow-sm border w-full">
        <div className="stat place-items-center">
          <div className="stat-title text-xs">Experience</div>
          <div className="stat-value text-xl font-bold">7+ Years</div>
        </div>
        <div className="stat place-items-center border-x">
          <div className="stat-title text-xs">Projects</div>
          <div className="stat-value text-xl font-bold">50+</div>
        </div>
        <div className="stat place-items-center">
          <div className="stat-title text-xs">Retention</div>
          <div className="stat-value text-xl font-bold">96%</div>
        </div>
      </div>
    </div>
  );
}

