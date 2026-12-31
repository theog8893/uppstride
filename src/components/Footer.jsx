import { Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const industries = [
  'D2C',
  'Consumer Tech',
  'SaaS',
  'Marketplaces',
  'Healthcare',
  'Travel',
];

const explore = [
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Case Studies', href: '/#case-studies' },
  { label: 'Offers', href: '/#offers' },
  { label: 'Founder', href: '/#founder' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <h3 className="flex items-center gap-2.5 text-2xl font-bold text-white">
              <img src="/uppstride-icon.png" alt="Uppstride" className="h-8 w-8" />
              Uppstride
            </h3>
            <p className="mt-5 leading-7 text-slate-400">
              Operator-led growth consulting helping ambitious businesses build
              repeatable growth engines through strategy, GTM and AI-enabled execution.
            </p>

            <div className="mt-6 flex gap-4">
              <a href="mailto:hello@uppstride.com" className="text-slate-400 hover:text-blue-500">
                <Mail size={20} />
              </a>
              <a href="https://www.linkedin.com/in/manish-kumar-bansal" target="_blank" rel="noopener noreferrer" aria-label="Manish on LinkedIn" className="text-slate-400 hover:text-blue-500">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white">Industries</h4>
            <ul className="mt-5 space-y-3">
              {industries.map((item) => (
                <li key={item}>
                  <a href="/#industries" className="text-slate-400 hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Explore</h4>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-slate-400 hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Get Started</h4>
            <p className="mt-5 text-slate-400">
              Book a growth audit to identify your biggest growth opportunities.
            </p>

            <a
              href="https://cal.com/manish-bansal/45min"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 px-5 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Book Growth Audit
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col gap-4 md:flex-row md:justify-between">
          <p className="text-sm text-slate-400">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Uppstride, a brand of Stratos Global Solutions Pvt Ltd.
          </p>

          <div className="flex shrink-0 gap-6 text-sm">
            <a href="/privacy" className="text-slate-400 hover:text-white">Privacy Policy</a>
            <a href="/terms" className="text-slate-400 hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
