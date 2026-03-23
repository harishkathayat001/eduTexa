const quotes = [
  {
    text: "The platform has streamlined how we run assessments. Reliable delivery and clear support made adoption straightforward.",
    name: "Vikas Kumar Jha",
    role: "President",
  },
  {
    text: "Flexible scheduling and secure proctoring gave us confidence for high-stakes certification exams.",
    name: "Vikas Kumar Jha",
    role: "CEO",
  },
  {
    text: "Students and faculty found the interface easy to navigate. Results and analytics help us improve each cycle.",
    name: "Vikas Kumar Jha",
    role: "School Administrator",
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Testimonials
        </h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {quotes.map((q) => (
            <blockquote
              key={q.name}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <p className="text-slate-700 leading-relaxed">&ldquo;{q.text}&rdquo;</p>
              <footer className="mt-6">
                <p className="font-semibold text-slate-900">{q.name}</p>
                <p className="text-sm text-slate-500">{q.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
