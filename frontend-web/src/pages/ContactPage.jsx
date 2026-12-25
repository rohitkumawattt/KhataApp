import { useState } from 'react';
import { Mail, Send, Copy, Check, AlertCircle } from 'lucide-react';
import { PublicLayout } from '../components/landing/PublicLayout';
import { APP_INFO } from '../data/siteData';
import toast from 'react-hot-toast';
import api from '../services/api';

const MAX_NAME_LEN = 100;
const MAX_SUBJECT_LEN = 150;
const MAX_MESSAGE_LEN = 2000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(APP_INFO.supportEmail);
      setCopied(true);
      toast.success(`${APP_INFO.supportEmail} copied to clipboard.`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info(APP_INFO.supportEmail);
    }
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submitError) setSubmitError(null);
  };

  const validate = () => {
    const next = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      next.name = 'Name is required.';
    } else if (trimmedName.length > MAX_NAME_LEN) {
      next.name = `Name must be ${MAX_NAME_LEN} characters or fewer.`;
    }

    if (!trimmedEmail) {
      next.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      next.email = 'Enter a valid email address.';
    }

    if (!trimmedSubject) {
      next.subject = 'Subject is required.';
    } else if (trimmedSubject.length > MAX_SUBJECT_LEN) {
      next.subject = `Subject must be ${MAX_SUBJECT_LEN} characters or fewer.`;
    }

    if (!trimmedMessage) {
      next.message = 'Message is required.';
    } else if (trimmedMessage.length < 10) {
      next.message = 'Message must be at least 10 characters.';
    } else if (trimmedMessage.length > MAX_MESSAGE_LEN) {
      next.message = `Message must be ${MAX_MESSAGE_LEN} characters or fewer.`;
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() ? `[Khata Support] ${form.subject.trim()}` : '[Khata Support]'
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim() || '-'}\nEmail: ${form.email.trim() || '-'}\n\n${form.message.trim()}`
    );
    return `mailto:${APP_INFO.supportEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await api.post(
        '/contact/send',
        {
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        { timeout: 25000 }
      );

      // console.log("Contact form success", res.data)

      if (!res.data?.success) {
        throw new Error(res.data?.message || res.data?.error);
      }

      const successMsg =
        res.data.message;

      toast.success(successMsg);

      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message;
      // console.log("Contact form error", err)

      setSubmitError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PublicLayout
      title="Contact & Support"
      description="Contact Khata support, report a bug, or request account deletion."
    >
      <section className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden bg-background-app">
        {/* Subtle Ambient Glow */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-72 rounded-full bg-brand-primary/10 blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Centered Header */}
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-text-main tracking-tight">
              Contact &amp; Support
            </h1>
            <p className="text-sm sm:text-base text-text-sub leading-relaxed">
              Report a bug, ask about OTP verification, or request account deletion.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Left Info Card */}
            <div className="lg:col-span-5 relative p-6 sm:p-7 rounded-lg border border-divider hover:border-brand-primary/40 transition-colors space-y-5 shadow-lg overflow-hidden">
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-text-main flex items-center gap-2">
                  <Mail className="w-5 h-5 text-brand-primary" />
                  <span>Direct Support Email</span>
                </h2>
                <a
                  href={`mailto:${APP_INFO.supportEmail}`}
                  className="text-sm sm:text-base font-semibold text-brand-primary hover:underline break-all block"
                >
                  {APP_INFO.supportEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-background-app border border-divider hover:border-brand-primary text-xs font-semibold text-text-sub hover:text-text-main transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-credit" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-4 border-t border-divider space-y-2">
                <h3 className="text-sm font-bold text-text-main">
                  Helpful details for bug reports
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-text-sub">
                  <li>• Android version &amp; device model</li>
                  <li>• App version (e.g. v2.0.0)</li>
                  <li>• Steps to reproduce the issue</li>
                </ul>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative p-6 sm:p-8 rounded-lg border border-brand-primary/30 shadow-lg shadow-[#0EA5E9]/10 overflow-hidden space-y-4"
              >
                <div className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-brand-primary/10 blur-3xl" />

                <div className="relative z-10 space-y-4">
                  <h2 className="text-lg font-bold text-text-main">
                    Send a message
                  </h2>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-md border flex items-start gap-2.5 text-xs sm:text-sm bg-[#FFE4E6] dark:bg-[#881337]/40 border-[#FECDD3] dark:border-[#881337] text-[#E11D48] dark:text-[#FB7185]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <div className="space-y-1.5">
                        <p>{submitError}</p>
                        <a
                          href={buildMailtoHref()}
                          className="inline-block font-semibold underline hover:opacity-80"
                        >
                          Send via your email app instead
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-text-sub mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        maxLength={MAX_NAME_LEN}
                        value={form.name}
                        onChange={handleChange('name')}
                        disabled={submitting}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Your name"
                        className={`w-full px-3.5 py-2.5 rounded-md bg-background-app border text-sm text-text-main placeholder:text-text-sub/60 focus:outline-none transition-colors disabled:opacity-60 ${errors.name
                          ? 'border-[#E11D48]'
                          : 'border-divider focus:border-brand-primary'
                          }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-[#E11D48] mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-text-sub mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        disabled={submitting}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@example.com"
                        className={`w-full px-3.5 py-2.5 rounded-md bg-background-app border text-sm text-text-main placeholder:text-text-sub/60 focus:outline-none transition-colors disabled:opacity-60 ${errors.email
                          ? 'border-[#E11D48]'
                          : 'border-divider focus:border-brand-primary'
                          }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-[#E11D48] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-text-sub mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      maxLength={MAX_SUBJECT_LEN}
                      value={form.subject}
                      onChange={handleChange('subject')}
                      disabled={submitting}
                      aria-invalid={Boolean(errors.subject)}
                      placeholder="Bug report or question"
                      className={`w-full px-3.5 py-2.5 rounded-md bg-background-app border text-sm text-text-main placeholder:text-text-sub/60 focus:outline-none transition-colors disabled:opacity-60 ${errors.subject
                        ? 'border-[#E11D48]'
                        : 'border-divider focus:border-brand-primary'
                        }`}
                    />
                    {errors.subject && (
                      <p className="text-xs text-[#E11D48] mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-text-sub"
                      >
                        Message
                      </label>
                      <span className="text-[11px] text-text-muted tabular-nums">
                        {form.message.length}/{MAX_MESSAGE_LEN}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      maxLength={MAX_MESSAGE_LEN}
                      value={form.message}
                      onChange={handleChange('message')}
                      disabled={submitting}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Write your message..."
                      className={`w-full px-3.5 py-2.5 rounded-md bg-background-app border text-sm text-text-main placeholder:text-text-sub/60 focus:outline-none resize-none transition-colors disabled:opacity-60 ${errors.message
                        ? 'border-[#E11D48]'
                        : 'border-divider focus:border-brand-primary'
                        }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-[#E11D48] mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-md bg-brand-primary hover:bg-brand-hover text-white dark:text-slate-950 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default ContactPage;