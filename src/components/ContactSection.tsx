import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSuccess, setValidatedSuccess] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (values.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please enter a message.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setValidatedSuccess(true);
    } else {
      setValidatedSuccess(false);
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (validatedSuccess) {
      setValidatedSuccess(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left column: Profiles & Contact Placeholders */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-blue-600 mb-2">06. Get in Touch</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">
                Contact
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Connect with me via GitHub or LinkedIn, or use the contact placeholders below once
                direct contact information is added.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl divide-y divide-zinc-200">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors duration-150 first:rounded-t-xl"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">GitHub</p>
                  <p className="text-sm font-semibold text-slate-900">github.com/pragna165</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors duration-150"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">LinkedIn</p>
                  <p className="text-sm font-semibold text-slate-900">
                    linkedin.com/in/onteddu-pragna-273b85383
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </a>

              <div className="p-4 flex items-start gap-3">
                <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {PROFILE.contactPlaceholders.emailLabel}
                  </p>
                  <p className="text-sm text-slate-700">{PROFILE.contactPlaceholders.emailValue}</p>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3">
                <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {PROFILE.contactPlaceholders.phoneLabel}
                  </p>
                  <p className="text-sm text-slate-700">{PROFILE.contactPlaceholders.phoneValue}</p>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3 last:rounded-b-xl">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {PROFILE.contactPlaceholders.locationLabel}
                  </p>
                  <p className="text-sm text-slate-700">
                    {PROFILE.contactPlaceholders.locationValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Validated Contact Form (Honest Static Notice) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-slate-900 mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                This form validates your input on the client side. No backend mail server is
                currently connected, so messages are not transmitted automatically.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-900 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formState.name}
                    onChange={(event) => handleChange('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#FAFAFB] border rounded-lg transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-blue-600 ${
                      errors.name ? 'border-red-600' : 'border-zinc-300'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-900 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={(event) => handleChange('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#FAFAFB] border rounded-lg transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-blue-600 ${
                      errors.email ? 'border-red-600' : 'border-zinc-300'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-900 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={(event) => handleChange('message', event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Write your message here..."
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#FAFAFB] border rounded-lg transition-colors resize-y focus:outline-2 focus:outline-offset-0 focus:outline-blue-600 ${
                      errors.message ? 'border-red-600' : 'border-zinc-300'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Validate Message
                  </button>
                  <span className="text-xs text-slate-500">
                    Client-side validation only (no backend configured)
                  </span>
                </div>

                {validatedSuccess && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-slate-50 border border-zinc-200 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-sm text-slate-700 leading-relaxed">
                      <p className="font-semibold text-slate-900 mb-1">
                        Form validated locally — not sent
                      </p>
                      <p>
                        All fields are valid, but no backend email delivery service is configured on
                        this static portfolio yet. Please reach out directly via{' '}
                        <a
                          href={PROFILE.links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-blue-600 underline underline-offset-2"
                        >
                          LinkedIn
                        </a>{' '}
                        or{' '}
                        <a
                          href={PROFILE.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-blue-600 underline underline-offset-2"
                        >
                          GitHub
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
