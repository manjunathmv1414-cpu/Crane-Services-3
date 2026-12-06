import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileUp, Paperclip, Trash2, AlertCircle } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { AppLink, useRouter } from '../lib/router';

interface EnquiryConfiguratorProps {
  compactHeading?: boolean;
  defaultService?: string;
}

interface FormState {
  service: string;
  materialDescription: string;
  loadDetails: string;
  location: string;
  siteConditions: string;
  expectedDate: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  additionalInfo: string;
  consent: boolean;
}

const STEP_LABELS = [
  { num: 1, title: 'Select Your Service' },
  { num: 2, title: 'Project Details' },
  { num: 3, title: 'Contact Details' },
];

export function EnquiryConfigurator({ compactHeading = false, defaultService }: EnquiryConfiguratorProps) {
  const { preselectedService } = useRouter();
  const [step, setStep] = useState<number>(1);
  const [files, setFiles] = useState<{ name: string; sizeLabel: string }[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [form, setForm] = useState<FormState>({
    service: defaultService || preselectedService || SERVICES[0].shortLabel,
    materialDescription: '',
    loadDetails: '',
    location: '',
    siteConditions: '',
    expectedDate: '',
    name: '',
    company: '',
    phone: '',
    email: '',
    additionalInfo: '',
    consent: false,
  });

  useEffect(() => {
    const incoming = defaultService || preselectedService;
    if (incoming) {
      setForm((prev) => ({ ...prev, service: incoming }));
    }
  }, [defaultService, preselectedService]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files;
    if (!list || list.length === 0) return;
    const added = Array.from(list).map((f) => ({
      name: f.name,
      sizeLabel: f.size > 1024 * 1024 ? `${(f.size / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB`,
    }));
    setFiles((prev) => [...prev, ...added].slice(0, 6));
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!form.service) nextErrors.service = 'Please select the lifting service required.';
    }

    if (targetStep === 2) {
      if (!form.materialDescription.trim()) {
        nextErrors.materialDescription = 'Describe the material, structure, or machinery to be lifted.';
      }
      if (!form.location.trim()) {
        nextErrors.location = 'Enter the project city, site address, or facility location.';
      }
    }

    if (targetStep === 3) {
      if (!form.name.trim()) nextErrors.name = 'Enter your full name.';
      if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
        nextErrors.phone = 'Enter a valid contact telephone number.';
      }
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Enter a valid business email address.';
      }
      if (!form.consent) {
        nextErrors.consent = 'Please confirm consent so our team may respond to your enquiry.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(3, s + 1));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    const code = `KVK-${String(Date.now()).slice(-6)}`;
    setSubmittedRef(code);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setStep(1);
    setFiles([]);
    setErrors({});
    setForm({
      service: SERVICES[0].shortLabel,
      materialDescription: '',
      loadDetails: '',
      location: '',
      siteConditions: '',
      expectedDate: '',
      name: '',
      company: '',
      phone: '',
      email: '',
      additionalInfo: '',
      consent: false,
    });
  };

  const progressWidth = submittedRef ? '100%' : `${(step / 3) * 100}%`;

  return (
    <div className="bg-[#030712] text-white border border-white/15">
      {/* Top Signal Yellow Progress Bar */}
      <div className="h-1.5 w-full bg-[#242631]">
        <div
          className="h-full bg-[#F7C800] transition-all duration-300"
          style={{ width: progressWidth }}
        />
      </div>

      <div className="p-6 sm:p-10 lg:p-12">
        {/* Heading + Stepper */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 mb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#DCED31] mb-3">
              <span>Project Enquiry Planner</span>
              <span aria-hidden="true">/</span>
              <span className="tabular-nums">Step 0{step} of 03</span>
            </div>
            {compactHeading ? (
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                WHAT DO YOU NEED TO LIFT?
              </h2>
            ) : (
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.02]">
                WHAT DO YOU NEED TO LIFT?
              </h2>
            )}
          </div>

          {/* 3-Stage Stepper Controls */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0">
            {STEP_LABELS.map((item) => {
              const active = step === item.num && !submittedRef;
              const complete = step > item.num || Boolean(submittedRef);
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    if (submittedRef) return;
                    if (item.num < step || validateStep(step)) {
                      setStep(item.num);
                    }
                  }}
                  className={`px-3 sm:px-4 py-3 text-left border transition-colors ${
                    active
                      ? 'bg-[#4C1D95] border-[#DCED31] text-white'
                      : complete
                        ? 'bg-[#171A27] border-[#F7C800]/60 text-white'
                        : 'bg-[#0B0F1C] border-white/10 text-white/55 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[11px] tabular-nums text-[#F7C800]">
                      0{item.num}
                    </span>
                    {complete && <Check className="w-3.5 h-3.5 text-[#DCED31]" aria-hidden="true" />}
                  </div>
                  <div className="text-xs font-medium leading-tight">{item.title}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Confirmation Screen */}
        {submittedRef ? (
          <div className="py-6 space-y-8">
            <div className="p-6 sm:p-8 bg-[#121629] border border-[#DCED31]">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 bg-[#DCED31] text-[#030712] flex items-center justify-center">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[#DCED31]">
                      Requirement Logged
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      Your Project Requirement Has Been Prepared
                    </h3>
                  </div>
                </div>
                <div className="font-mono text-xs text-white/70 tabular-nums">
                  Reference: <span className="text-[#F7C800] font-semibold">{submittedRef}</span>
                </div>
              </div>

              <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6">
                Thank you, <strong className="text-white">{form.name}</strong>. Our lifting coordination team reviews every
                project requirement against site access, load characteristics, and scheduling windows before following up
                directly at <span className="text-[#DCED31]">{form.email}</span> or <span className="tabular-nums">{form.phone}</span>.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-white/50 mb-1">Service Selected</dt>
                  <dd className="text-white font-medium">{form.service}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-white/50 mb-1">Project Location</dt>
                  <dd className="text-white font-medium">{form.location}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-white/50 mb-1">Expected Date</dt>
                  <dd className="text-white font-medium tabular-nums">{form.expectedDate || 'To be discussed'}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-white/50 mb-1">Attachments</dt>
                  <dd className="text-white font-medium tabular-nums">{files.length} file(s)</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-3 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm transition-colors"
              >
                Configure Another Requirement
              </button>
              <AppLink
                to="/services"
                className="px-5 py-3 border border-white/25 hover:border-white text-white text-sm font-medium transition-colors"
              >
                Explore All Lifting Services
              </AppLink>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* STEP 1 — SELECT YOUR SERVICE */}
            {step === 1 && (
              <div className="space-y-6">
                <p className="text-white/75 text-sm sm:text-base max-w-2xl">
                  Select the lifting operation that best reflects your upcoming project. You can detail combined or
                  multi-stage lifts in the next step.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {SERVICES.map((service) => {
                    const selected = form.service === service.shortLabel;
                    return (
                      <button
                        key={service.slug}
                        type="button"
                        onClick={() => updateField('service', service.shortLabel)}
                        className={`p-5 text-left border transition-all flex flex-col justify-between min-h-[144px] ${
                          selected
                            ? 'bg-[#4C1D95] border-[#DCED31] text-white'
                            : 'bg-[#0C1120] border-white/15 text-white/85 hover:border-[#F7C800]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              selected ? 'text-[#DCED31]' : 'text-[#F7C800]'
                            }`}
                          >
                            {service.number}
                          </span>
                          <span
                            className={`w-4 h-4 border flex items-center justify-center ${
                              selected ? 'border-[#DCED31] bg-[#DCED31] text-[#030712]' : 'border-white/30'
                            }`}
                          >
                            {selected && <Check className="w-3 h-3" aria-hidden="true" />}
                          </span>
                        </div>
                        <div>
                          <div className="font-display font-bold text-base leading-snug mb-1.5">
                            {service.shortLabel}
                          </div>
                          <div className="text-xs text-white/65 leading-relaxed line-clamp-2">
                            {service.title}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {errors.service && (
                  <div className="flex items-center gap-2 text-sm text-[#F7C800]" role="alert">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.service}</span>
                  </div>
                )}
              </div>
            )}

            {/* STEP 2 — PROJECT DETAILS */}
            {step === 2 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-5">
                  <div>
                    <label htmlFor="enq-material" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                      Material or Machinery Description <span className="text-[#F7C800]">*</span>
                    </label>
                    <textarea
                      id="enq-material"
                      rows={3}
                      value={form.materialDescription}
                      onChange={(e) => updateField('materialDescription', e.target.value)}
                      placeholder="e.g., Structural steel girders, CNC press, power transformer, precast panels..."
                      className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white placeholder:text-white/35 text-sm outline-none"
                    />
                    {errors.materialDescription && (
                      <p className="mt-1.5 text-xs text-[#F7C800] flex items-center gap-1.5" role="alert">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.materialDescription}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enq-load" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                        Approximate Load Details
                      </label>
                      <input
                        id="enq-load"
                        type="text"
                        value={form.loadDetails}
                        onChange={(e) => updateField('loadDetails', e.target.value)}
                        placeholder="Approximate weight, length, width, height"
                        className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white placeholder:text-white/35 text-sm outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="enq-date" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                        Expected Project Date
                      </label>
                      <input
                        id="enq-date"
                        type="date"
                        value={form.expectedDate}
                        onChange={(e) => updateField('expectedDate', e.target.value)}
                        className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white text-sm outline-none [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enq-location" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                        Project Location <span className="text-[#F7C800]">*</span>
                      </label>
                      <input
                        id="enq-location"
                        type="text"
                        value={form.location}
                        onChange={(e) => updateField('location', e.target.value)}
                        placeholder="Site address, industrial estate, or city"
                        className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white placeholder:text-white/35 text-sm outline-none"
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs text-[#F7C800] flex items-center gap-1.5" role="alert">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          {errors.location}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enq-site" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                        Site Conditions &amp; Access Notes
                      </label>
                      <input
                        id="enq-site"
                        type="text"
                        value={form.siteConditions}
                        onChange={(e) => updateField('siteConditions', e.target.value)}
                        placeholder="Indoor/outdoor, ground surface, overhead lines"
                        className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white placeholder:text-white/35 text-sm outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Optional File Upload Column */}
                <div className="lg:col-span-4 flex flex-col justify-between bg-[#0C1120] border border-white/15 p-5">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[#DCED31] mb-2">
                      Optional Uploads
                    </div>
                    <p className="text-xs text-white/65 leading-relaxed mb-4">
                      Attach site photographs, equipment spec sheets, or layout drawings to accelerate requirement review.
                    </p>

                    <label className="block border border-dashed border-white/30 hover:border-[#F7C800] p-5 text-center cursor-pointer transition-colors">
                      <FileUp className="w-6 h-6 text-[#F7C800] mx-auto mb-2" aria-hidden="true" />
                      <span className="block text-sm font-medium text-white mb-1">
                        Select Site Photos or Documents
                      </span>
                      <span className="block font-mono text-[11px] text-white/50">
                        JPG, PNG, PDF, CAD — Up to 6 files
                      </span>
                      <input
                        type="file"
                        multiple
                        accept=".jpg,.jpeg,.png,.webp,.pdf,.dwg,.dxf"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>

                    {files.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {files.map((file, idx) => (
                          <li
                            key={`${file.name}-${idx}`}
                            className="flex items-center justify-between gap-2 px-3 py-2 bg-[#030712] border border-white/10 text-xs"
                          >
                            <span className="flex items-center gap-2 truncate">
                              <Paperclip className="w-3.5 h-3.5 text-[#DCED31] shrink-0" aria-hidden="true" />
                              <span className="truncate text-white/85">{file.name}</span>
                            </span>
                            <span className="flex items-center gap-2 shrink-0">
                              <span className="font-mono text-white/45 tabular-nums">{file.sizeLabel}</span>
                              <button
                                type="button"
                                onClick={() => removeFile(idx)}
                                className="text-white/55 hover:text-[#F7C800]"
                                aria-label={`Remove ${file.name}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/10 text-xs text-white/55">
                    Selected operation: <span className="text-white font-medium">{form.service}</span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3 — CONTACT DETAILS */}
            {step === 3 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enq-name" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                        Full Name <span className="text-[#F7C800]">*</span>
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Your name"
                        className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white placeholder:text-white/35 text-sm outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#F7C800]" role="alert">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enq-company" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                        Company / Organization
                      </label>
                      <input
                        id="enq-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        placeholder="Contractor, plant, or engineering firm"
                        className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white placeholder:text-white/35 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enq-phone" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                        Phone Number <span className="text-[#F7C800]">*</span>
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white placeholder:text-white/35 text-sm outline-none tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#F7C800]" role="alert">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enq-email" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                        Email Address <span className="text-[#F7C800]">*</span>
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white placeholder:text-white/35 text-sm outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#F7C800]" role="alert">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enq-notes" className="block font-mono text-xs uppercase tracking-wider text-white/80 mb-2">
                      Additional Project Information
                    </label>
                    <textarea
                      id="enq-notes"
                      rows={3}
                      value={form.additionalInfo}
                      onChange={(e) => updateField('additionalInfo', e.target.value)}
                      placeholder="Shift timing, site induction needs, transport contact, or specific questions..."
                      className="w-full bg-[#0C1120] border border-white/25 focus:border-[#DCED31] px-4 py-3 text-white placeholder:text-white/35 text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => updateField('consent', e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#DCED31] shrink-0"
                      />
                      <span className="text-xs text-white/75 leading-relaxed">
                        I consent to Kronverk Heavy Lifting reviewing the project and contact information submitted here
                        to discuss crane rental requirements, in accordance with the{' '}
                        <AppLink to="/privacy-policy" className="text-[#DCED31] underline">
                          Privacy Policy
                        </AppLink>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1.5 text-xs text-[#F7C800]" role="alert">{errors.consent}</p>
                    )}
                  </div>
                </div>

                {/* Live Requirement Summary Dossier */}
                <div className="lg:col-span-4 bg-[#12162A] border border-[#4C1D95] p-6 space-y-4">
                  <div className="font-mono text-xs uppercase tracking-wider text-[#DCED31] pb-3 border-b border-white/10">
                    Requirement Summary
                  </div>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-white/50">Selected Service</dt>
                      <dd className="text-white font-semibold">{form.service}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-white/50">Load / Equipment</dt>
                      <dd className="text-white/85">{form.materialDescription || 'Not entered yet'}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-white/50">Location</dt>
                      <dd className="text-white/85">{form.location || 'Not entered yet'}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-white/50">Expected Date</dt>
                      <dd className="text-white/85 tabular-nums">{form.expectedDate || 'Flexible / To be discussed'}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-white/50">Attached Files</dt>
                      <dd className="text-white/85 tabular-nums">{files.length} document(s)</dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}

            {/* Navigation Footer Buttons */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 hover:border-white text-white text-sm font-medium transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous Step</span>
                </button>
              ) : (
                <div className="font-mono text-xs text-white/50">
                  Direct assessment without automated obligation.
                </div>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm transition-colors"
                >
                  <span>Continue to {STEP_LABELS[step].title}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-extrabold text-sm tracking-wide transition-colors"
                >
                  <span>Send My Project Requirement</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
