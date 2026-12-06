import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Mail, MapPin, Phone, AlertCircle } from 'lucide-react';
import { COMPANY_INFO, RESOURCES_ARTICLES, SERVICES } from '../data/siteData';
import { AppLink } from '../lib/router';
import { IndustrialImage } from '../components/IndustrialImage';
import { EnquiryConfigurator } from '../components/EnquiryConfigurator';
import { FaqSection } from '../components/FaqSection';
import { ClosingCampaign } from '../components/ClosingCampaign';

export function ResourcesOverviewPage() {
  return (
    <div>
      <section className="bg-[#030712] text-white blueprint-grid-dark border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24 max-w-4xl space-y-5">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
            Resources &amp; Lifting Insights
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.0]">
            PRACTICAL GUIDES FOR LIFT PLANNING &amp; SITE READINESS.
          </h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-2xl">
            Technical checklists and planning notes to help site supervisors, plant engineers, and project managers
            prepare for crane mobilization.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F4F6] text-[#030712] py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {RESOURCES_ARTICLES.map((art) => (
            <AppLink
              key={art.slug}
              to={`/resources/${art.slug}`}
              className="group bg-white border border-[#030712]/20 hover:border-[#4C1D95] flex flex-col justify-between overflow-hidden"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <IndustrialImage
                  src={art.image}
                  alt={art.imageAlt}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  fallbackLabel={art.title}
                />
              </div>
              <div className="p-7 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#4C1D95] font-semibold">
                    <span>{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#030712]/60">{art.readTime}</span>
                  </div>
                  <h2 className="font-display font-bold text-2xl leading-snug group-hover:text-[#4C1D95] transition-colors">
                    {art.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#030712]/75 leading-relaxed">{art.summary}</p>
                </div>
                <div className="pt-4 border-t border-[#030712]/10 inline-flex items-center gap-2 font-display font-bold text-sm text-[#030712]">
                  <span>Read Engineering Guide</span>
                  <ArrowUpRight className="w-4 h-4 text-[#4C1D95]" />
                </div>
              </div>
            </AppLink>
          ))}
        </div>
      </section>

      <ClosingCampaign />
    </div>
  );
}

export function ResourceArticlePage({ slug }: { slug: string }) {
  const article = RESOURCES_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="bg-[#030712] text-white py-28 px-6 text-center space-y-5">
        <h1 className="font-display font-extrabold text-4xl">Article Not Found</h1>
        <AppLink to="/resources" className="inline-flex items-center gap-2 bg-[#F7C800] text-[#030712] font-bold px-5 py-3 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Resources
        </AppLink>
      </div>
    );
  }

  const relatedService = SERVICES.find((s) => s.slug === article.relatedServiceSlug);

  return (
    <div>
      <article className="bg-[#FFFFFF] text-[#030712] py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <AppLink to="/resources" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#4C1D95] font-semibold">
            <ArrowLeft className="w-3.5 h-3.5" /> All Resources &amp; Insights
          </AppLink>

          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#030712]/60">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.05]">
              {article.title}
            </h1>
            <p className="text-lg text-[#030712]/75 leading-relaxed">{article.summary}</p>
          </div>

          <div className="aspect-[16/9] border-2 border-[#030712] overflow-hidden">
            <IndustrialImage src={article.image} alt={article.imageAlt} wrapperClassName="w-full h-full" priority />
          </div>

          <div className="space-y-8 pt-4">
            {article.sections.map((sec) => (
              <div key={sec.heading} className="space-y-3 pb-6 border-b border-[#030712]/10">
                <h2 className="font-display font-bold text-2xl text-[#030712]">{sec.heading}</h2>
                <p className="text-base sm:text-lg text-[#030712]/80 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          {relatedService && (
            <div className="p-7 bg-[#030712] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-[#DCED31] mb-1">
                  Related Lifting Operation
                </div>
                <div className="font-display font-bold text-xl">{relatedService.title}</div>
              </div>
              <AppLink
                to={`/services/${relatedService.slug}`}
                className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-5 py-3 shrink-0"
              >
                <span>View Service</span>
                <ArrowUpRight className="w-4 h-4" />
              </AppLink>
            </div>
          )}
        </div>
      </article>

      <ClosingCampaign />
    </div>
  );
}

export function QuotePage() {
  return (
    <div className="bg-[#030712] blueprint-grid-dark py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="max-w-2xl space-y-3 text-white">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
            Request a Crane Rental Quote
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight">
            Configure Your Lifting Requirement.
          </h1>
          <p className="text-white/75 text-base leading-relaxed">
            Provide your lifting operation, approximate load parameters, site location, and optional photographs. Our
            team will review your requirements and respond directly.
          </p>
        </div>

        <EnquiryConfigurator compactHeading />
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please enter your name, a valid email address, and a brief project message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section className="bg-[#030712] text-white blueprint-grid-dark py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DCED31]">
              Contact Our Lifting Team
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-[1.02]">
              START YOUR PROJECT DISCUSSION.
            </h1>
            <p className="text-white/75 text-base leading-relaxed">
              Reach our crane scheduling and project coordination desk directly by telephone, email, or the message form.
            </p>
          </div>

          <div className="space-y-5 pt-4 border-t border-white/15">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-start gap-4 p-5 bg-[#0C1120] border border-white/15 hover:border-[#F7C800] transition-colors"
            >
              <Phone className="w-5 h-5 text-[#F7C800] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-white/55">Click to Call</div>
                <div className="font-mono text-lg font-semibold text-white tabular-nums mt-0.5">
                  {COMPANY_INFO.phoneDisplay}
                </div>
                <div className="text-xs text-white/60 mt-1">{COMPANY_INFO.hours}</div>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-start gap-4 p-5 bg-[#0C1120] border border-white/15 hover:border-[#DCED31] transition-colors"
            >
              <Mail className="w-5 h-5 text-[#DCED31] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-white/55">Email Desk</div>
                <div className="text-base font-medium text-white mt-0.5">{COMPANY_INFO.email}</div>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5 bg-[#0C1120] border border-white/15">
              <MapPin className="w-5 h-5 text-[#F7C800] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-white/55">Operations Office</div>
                <div className="text-sm text-white/80 mt-0.5">{COMPANY_INFO.address}</div>
              </div>
            </div>
          </div>

          <AppLink
            to="/quote"
            className="inline-flex items-center gap-2 font-display font-bold text-sm text-[#F7C800] hover:text-[#DCED31]"
          >
            <span>Need to upload site photos? Use the Multi-Step Quote Planner</span>
            <ArrowUpRight className="w-4 h-4" />
          </AppLink>
        </div>

        <div className="lg:col-span-7 bg-[#0C1120] border border-white/15 p-7 sm:p-10">
          {sent ? (
            <div className="py-10 space-y-5">
              <div className="w-11 h-11 bg-[#DCED31] text-[#030712] flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="font-display font-bold text-3xl text-white">Message Received</h2>
              <p className="text-white/80 text-base leading-relaxed">
                Thank you, {name}. Our coordination desk has recorded your message and will follow up at {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setCompany('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                }}
                className="bg-[#F7C800] text-[#030712] font-display font-bold text-sm px-6 py-3"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-5" noValidate>
              <h2 className="font-display font-bold text-2xl text-white pb-4 border-b border-white/10">
                Direct Enquiry Message
              </h2>

              {error && (
                <div className="p-4 bg-[#4C1D95]/40 border border-[#F7C800] text-sm text-[#F7C800] flex items-center gap-2" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-name" className="block font-mono text-xs uppercase tracking-wider text-white/75 mb-2">
                    Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#030712] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-company" className="block font-mono text-xs uppercase tracking-wider text-white/75 mb-2">
                    Company
                  </label>
                  <input
                    id="c-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-[#030712] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-email" className="block font-mono text-xs uppercase tracking-wider text-white/75 mb-2">
                    Email *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#030712] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block font-mono text-xs uppercase tracking-wider text-white/75 mb-2">
                    Phone
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#030712] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-msg" className="block font-mono text-xs uppercase tracking-wider text-white/75 mb-2">
                  How Can We Support Your Project? *
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#030712] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-sm text-white outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-extrabold text-sm px-8 py-4 transition-colors"
              >
                <span>Send Message</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function FaqPage() {
  return (
    <div>
      <FaqSection standalone />
      <ClosingCampaign />
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <section className="bg-[#FFFFFF] text-[#030712] py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="font-mono text-xs uppercase tracking-wider text-[#4C1D95] font-semibold">Legal</div>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl">Privacy Policy</h1>
        <p className="text-base text-[#030712]/80 leading-relaxed">
          {COMPANY_INFO.name} respects the privacy of project managers, contractors, and business contacts who submit
          crane rental enquiries through this website.
        </p>
        <h2 className="font-display font-bold text-2xl pt-4">1. Information Collected</h2>
        <p className="text-base text-[#030712]/80 leading-relaxed">
          When you submit a project enquiry or contact message, we collect the contact details, project specifications,
          and optional site photographs or documents that you voluntarily provide.
        </p>
        <h2 className="font-display font-bold text-2xl pt-4">2. How Information Is Used</h2>
        <p className="text-base text-[#030712]/80 leading-relaxed">
          Submitted details are used solely to review lifting requirements, assess equipment suitability, prepare quotes,
          and communicate with you regarding scheduling and project coordination.
        </p>
        <h2 className="font-display font-bold text-2xl pt-4">3. Contact for Privacy Requests</h2>
        <p className="text-base text-[#030712]/80 leading-relaxed">
          To update or request deletion of submitted enquiry information, contact us directly at {COMPANY_INFO.email}.
        </p>
      </div>
    </section>
  );
}

export function TermsPage() {
  return (
    <section className="bg-[#FFFFFF] text-[#030712] py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="font-mono text-xs uppercase tracking-wider text-[#4C1D95] font-semibold">Legal</div>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl">Terms and Conditions</h1>
        <p className="text-base text-[#030712]/80 leading-relaxed">
          These terms govern access to the {COMPANY_INFO.name} website and initial crane rental enquiry submissions.
        </p>
        <h2 className="font-display font-bold text-2xl pt-4">1. Enquiry &amp; Assessment Scope</h2>
        <p className="text-base text-[#030712]/80 leading-relaxed">
          Submitting an online project enquiry initiates a requirement assessment and does not constitute a binding
          equipment booking until formal written confirmation, site review, and contract agreement are completed.
        </p>
        <h2 className="font-display font-bold text-2xl pt-4">2. Technical &amp; Visual Information</h2>
        <p className="text-base text-[#030712]/80 leading-relaxed">
          Interactive diagrams and illustrative layouts on this website are provided for general planning clarity.
          Verified crane load charts, lift plans, and contractual terms govern all field operations.
        </p>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return (
    <section className="bg-[#030712] text-white blueprint-grid-dark py-28 px-4">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#DCED31]">Error 404</div>
        <h1 className="font-display font-extrabold text-6xl sm:text-8xl text-[#F7C800] tabular-nums">404</h1>
        <h2 className="font-display font-bold text-2xl sm:text-3xl">Page Coordinate Not Found</h2>
        <p className="text-white/75 text-base leading-relaxed">
          The page you requested is unavailable or has moved. Return to the homepage or configure your lifting
          requirement directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <AppLink
            to="/"
            className="inline-flex items-center gap-2 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-6 py-3.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </AppLink>
          <AppLink
            to="/quote"
            className="inline-flex items-center gap-2 border border-white/30 hover:border-[#DCED31] text-white text-sm font-medium px-6 py-3.5"
          >
            <span>Plan Your Lift</span>
            <ArrowUpRight className="w-4 h-4" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
