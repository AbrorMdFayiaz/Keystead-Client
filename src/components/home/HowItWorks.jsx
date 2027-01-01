const steps = [["1. Search", "Filter homes by place, type and price."], ["2. Reserve", "Choose a move-in date and pay online."], ["3. Move in", "Wait for the owner's approval."]];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl p-4 pt-16">
      <h2 className="mb-8 text-4xl">How It Works</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map(([t, d]) => <div key={t} className="border border-slate-200 p-6"><h3 className="text-2xl">{t}</h3><p>{d}</p></div>)}
      </div>
    </section>
  );
}
