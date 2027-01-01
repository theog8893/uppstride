import { Linkedin } from 'lucide-react';

const results = [
  ['₹2,000 Cr+', 'P&L responsibility'],
  ['1M to 10M', 'app users at Tickertape'],
  ['10x', 'monthly GMV growth for a D2C client'],
];

const roles = [
  {
    company: 'Tickertape',
    title: 'VP, Growth',
    detail:
      'Grew users 20% month on month for four quarters, from 1M to 10M app users, and daily active users from 250K to 750K. Built the growth team from 4 to 40 people.',
  },
  {
    company: 'Yatra',
    title: 'General Manager, New Businesses',
    detail:
      'Delivered more than ₹2,500 Cr in GMV over two years across bus, trains, cabs and homestays in 15 strategic cities. Reached break-even with 10% growth and cross-selling.',
  },
  {
    company: 'Zomato',
    title: 'AVP, Growth Initiatives',
    detail:
      'Drove ₹1,000 Cr+ category revenue with city, product and marketing teams. Owned app acquisition and media buying, balancing brand building with ROI.',
  },
  {
    company: 'WheelsEye',
    title: 'Associate Director, Growth & Retention',
    detail:
      'Added 10% incremental acquisition through new categories and field team monitoring tools. Lifted renewals by 25% through product and pricing changes.',
  },
  {
    company: 'The Original Goodness',
    title: 'Founder & CEO',
    detail:
      'Built a clean-label D2C food brand from zero to more than ₹10 lakh in monthly revenue within six months.',
  },
];

const clients = [
  {
    type: 'D2C brand',
    result: '₹20 lakh to ₹2 Cr a month',
    detail: 'Grew GMV 10x across its own website and marketplaces.',
  },
  {
    type: 'B2B company',
    result: '$4M in new contract value',
    detail: 'Added in six months through network-led sales.',
  },
];

const skills = [
  'P&L ownership',
  'Go-to-market',
  'Performance marketing',
  'Retention and lifecycle',
  'Pricing and monetisation',
  'Marketplaces',
  'Partnerships',
  'Brand and content',
  'Sales alignment',
  'Team building',
];

export default function Founder() {
  return (
    <section id="founder" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
          <img
            src="/manish-kumar-bansal.jpg"
            alt="Manish Kumar Bansal, founder of Uppstride"
            width="680"
            height="739"
            className="h-64 w-60 rounded-3xl object-cover object-top"
          />

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Who You Work With
            </p>
            <h2 className="mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
              Manish Kumar Bansal
            </h2>
            <p className="mt-4 text-xl font-semibold text-slate-700">
              Founder, Uppstride. Fractional Chief Growth Officer.
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              15+ years of growing consumer internet, fintech, travel, logistics and
              D2C businesses, as an operator, a founder and an adviser to
              early-stage startups. PGDM from IIM Indore and B.E. from Delhi
              College of Engineering.
            </p>
            <a
              href="https://www.linkedin.com/in/manish-kumar-bansal"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-900 transition hover:border-blue-500 hover:text-blue-600"
            >
              <Linkedin size={18} />
              Manish on LinkedIn
            </a>
          </div>
        </div>

        <dl className="mt-14 grid gap-8 rounded-3xl bg-slate-950 p-8 sm:grid-cols-3 md:p-10">
          {results.map(([value, label]) => (
            <div key={label} className="flex flex-col">
              <dt className="order-2 mt-2 text-slate-300">{label}</dt>
              <dd className="bg-gradient-to-r from-blue-300 to-emerald-300 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-14 grid gap-x-14 md:grid-cols-2">
          {roles.map((role) => (
            <li key={role.company} className="border-t border-slate-300 py-7">
              <h3 className="text-2xl font-bold text-slate-900">{role.company}</h3>
              <p className="mt-1 font-semibold text-blue-600">{role.title}</p>
              <p className="mt-3 leading-7 text-slate-700">{role.detail}</p>
            </li>
          ))}
          <li className="border-t border-slate-300 py-7">
            <h3 className="text-2xl font-bold text-slate-900">Across functions</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill} className="rounded-full bg-blue-100 px-3 py-1.5 text-sm font-semibold text-blue-800">
                  {skill}
                </li>
              ))}
            </ul>
          </li>
        </ul>

        <div className="mt-8 border-t border-slate-300 pt-10">
          <h3 className="text-2xl font-bold text-slate-900">Recent client work</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {clients.map((client) => (
              <div key={client.type} className="rounded-3xl bg-blue-600 p-8 text-white">
                <p className="font-semibold text-blue-100">{client.type}</p>
                <p className="mt-2 text-3xl font-bold">{client.result}</p>
                <p className="mt-3 leading-7 text-blue-50">{client.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
