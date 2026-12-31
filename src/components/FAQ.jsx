import { faqs } from '../faqs.js';

export default function FAQ() {
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Frequently Asked Questions
          </p>
          <h2 className="mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
            Answers to common founder questions.
          </h2>
        </div>

        <div className="mt-14 space-y-5">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <summary className="cursor-pointer text-lg font-semibold text-slate-900">
                {faq.question}
              </summary>
              <p className="mt-4 leading-7 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
