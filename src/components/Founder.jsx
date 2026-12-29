import { Linkedin } from 'lucide-react';

const roles = [
  {
    company: 'Tickertape',
    title: 'VP, Growth',
    detail: 'Grew the growth and marketing team from 4 to 40 people.',
  },
  {
    company: 'Zomato',
    title: 'AVP, Growth Initiatives',
    detail: 'Led revenue initiatives with city teams across India.',
  },
  {
    company: 'Yatra',
    title: 'General Manager, New Businesses',
    detail: 'Led business lines worth ₹2,500 Cr in GMV, including ground transport, and built the homestays category.',
  },
  {
    company: 'Wheelseye',
    title: 'Associate Director, Growth & Retention',
    detail: 'Lifted renewals by 25% through channel partner incentives.',
  },
  {
    company: 'The Original Goodness',
    title: 'Founder & CEO',
    detail: 'Built and launched a clean-label D2C brand across its own site and Amazon.',
  },
];

export default function Founder() {
  return (
    <section id="founder" className="bg-slate-50 py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
        <div>
          <img
            src="/manish-kumar-bansal.jpg"
            alt="Manish Kumar Bansal"
            width="680"
            height="739"
            className="mb-8 h-48 w-48 rounded-3xl object-cover object-top"
          />

          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Who You Work With
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
            Manish Kumar Bansal
          </h2>

          <p className="mt-4 text-xl font-semibold text-slate-700">
            Founder, Uppstride. Fractional Chief Growth Officer.
          </p>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Manish has spent 15+ years growing consumer internet, fintech, travel
            and D2C businesses, both as an operator with P&L responsibility of more
            than ₹2,000 Cr and as a founder. Work since 2024 has centred on advising early-stage startups
            across fintech, D2C and SaaS on go-to-market, acquisition and retention.
          </p>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            PGDM, IIM Indore. B.E., Delhi College of Engineering.
          </p>

          <a
            href="https://www.linkedin.com/in/manish-kumar-bansal"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-900 transition hover:border-blue-500 hover:text-blue-600"
          >
            <Linkedin size={18} />
            Manish on LinkedIn
          </a>
        </div>

        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {roles.map((role) => (
            <li key={role.company} className="py-5">
              <p className="text-lg font-semibold text-slate-900">{role.company}</p>
              <p className="text-sm font-medium text-blue-600">{role.title}</p>
              <p className="mt-2 leading-7 text-slate-600">{role.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
