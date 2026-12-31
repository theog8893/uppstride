import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

const mail = <a className="text-blue-600 underline" href="mailto:hello@uppstride.com">hello@uppstride.com</a>;

const privacy = {
  title: 'Privacy Policy',
  sections: [
    ['Who we are', <>Uppstride is a brand of Stratos Global Solutions Pvt Ltd (“we”). This policy explains how we handle personal data collected through uppstride.com.</>],
    ['What we collect', <>When you book a call, we receive your name, email address and anything you write in the booking form. When you email us, we receive your address and your message. We also measure visits with Vercel Web Analytics, which records the page viewed, the referring site, and the approximate location, browser and device type.</>],
    ['How we use it', <>We use booking and contact details to arrange calls, reply to you and discuss possible work. We use visit data to understand and improve the site. We do not sell personal data.</>],
    ['Who processes it', <>Bookings are handled by Cal.com, the site is hosted by Vercel, and email is handled by our email providers. They may process data outside India under their own terms.</>],
    ['How long we keep it', <>We keep contact details for as long as we need them for our conversation or work together, or as the law requires. You can ask us to delete them sooner.</>],
    ['Your choices', <>You can ask to see, correct or delete your personal data, withdraw your consent, or raise a complaint. Write to {mail}.</>],
    ['Changes', <>If we change this policy, we will update this page and the date above.</>],
  ],
};

const terms = {
  title: 'Terms of Service',
  sections: [
    ['Who we are', <>This website is run by Stratos Global Solutions Pvt Ltd under the brand name Uppstride. By using the site, you agree to these terms.</>],
    ['What the site is for', <>The site describes our consulting services. It is general information, not professional advice for your business.</>],
    ['Working with us', <>Booking a call does not create a client relationship. Any paid work is covered by a separate written agreement, which sets out the scope, fees and responsibilities. That agreement applies if it differs from these terms.</>],
    ['Results', <>Results shown on this site come from past work. They do not guarantee the same outcome for another business.</>],
    ['Content and names', <>We own or have permission to use the content on this site. Company names and trademarks belong to their owners and are shown only to describe past experience. Please do not copy our content without permission.</>],
    ['Other websites', <>The site links to services such as Cal.com and LinkedIn. We are not responsible for their content or terms.</>],
    ['Liability', <>We try to keep the site accurate and available but cannot promise that it always will be. As far as the law allows, we are not liable for losses from relying on the site.</>],
    ['Governing law', <>These terms are governed by the laws of India.</>],
    ['Contact', <>Questions about these terms can be sent to {mail}.</>],
  ],
};

function Legal({ page }) {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">{page.title}</h1>
          <p className="mt-4 text-slate-500">Last updated: 31 December 2026</p>
          {page.sections.map(([heading, body]) => (
            <section key={heading} className="mt-10">
              <h2 className="text-2xl font-semibold text-slate-900">{heading}</h2>
              <p className="mt-3 text-lg leading-8 text-slate-600">{body}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export const Privacy = () => <Legal page={privacy} />;
export const Terms = () => <Legal page={terms} />;
