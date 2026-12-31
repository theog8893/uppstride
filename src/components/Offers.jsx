import { ArrowRight, Check } from 'lucide-react';

const offers = [
  {
    name: 'Growth Audit',
    term: '2 weeks',
    summary: 'Find what is holding growth back and what to fix first.',
    includes: [
      'Review of your revenue, funnel and marketing data',
      'Two working sessions with the founder or leadership team',
      'A written 90-day growth roadmap',
    ],
  },
  {
    name: 'Fractional Chief Growth Officer',
    term: 'Monthly, 1 to 2 days a week',
    summary: 'Senior growth leadership without a full-time hire.',
    includes: [
      'Ownership of the growth plan and targets',
      'Leadership of marketing, sales and product priorities',
      'Regular reviews with founders and team leads',
    ],
  },
  {
    name: 'Growth Sprint',
    term: '90 days',
    summary: 'One growth outcome, agreed at the start.',
    includes: [
      'A single measurable goal, such as CAC, retention or a launch',
      'Hands-on execution with your team',
      'A playbook your team can keep running',
    ],
  },
];

export default function Offers() {
  return (
    <section id="offers" className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
            Ways to Work Together
          </p>
          <h2 className="mt-3 text-4xl font-bold text-white md:text-5xl">
            Start small, or bring in a growth leader.
          </h2>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {offers.map((offer) => (
            <div key={offer.name} className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-semibold text-white">{offer.name}</h3>
              <p className="mt-2 font-medium text-blue-400">{offer.term}</p>
              <p className="mt-4 leading-7 text-slate-300">{offer.summary}</p>

              <ul className="mt-6 space-y-3">
                {offer.includes.map((item) => (
                  <li key={item} className="flex gap-3 leading-7 text-slate-300">
                    <Check size={18} className="mt-1 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <p className="border-t border-white/10 pt-6 font-semibold text-white">Price on request</p>
                <a
                  href="https://cal.com/manish-bansal/45min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 font-semibold text-blue-400 hover:text-blue-300"
                >
                  Book a call
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
