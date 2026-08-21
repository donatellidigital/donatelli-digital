'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@iconify/react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

/* ----------------------------------------
   ZOD SCHEMA
---------------------------------------- */
const FormSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  email: z.email('Enter a valid email.'),
  services: z.array(z.string()).min(1, 'Select at least one service.'),
  budget: z.string().min(1, 'Select a budget range.'),
  details: z.string().min(10, 'Tell us a little more about your project.')
});

type FormValues = z.infer<typeof FormSchema>;

const servicesList = [
  'Custom Website',
  'Managed Website Plan',
  'Web Design',
  'Development',
  'Branding',
  'Site Audit'
];
const budgetsList = [
  'Managed plan',
  'Custom project',
  'Not sure yet',
  'Need guidance on scope'
];

export default function ContactModal({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    shouldFocusError: false,
    defaultValues: {
      name: '',
      email: '',
      services: [],
      budget: '',
      details: ''
    }
  });

  const selectedServices = watch('services');
  const selectedBudget = watch('budget');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  /* ----------------------------------------
     BODY SCROLL LOCK
  ---------------------------------------- */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [open]);

  /* ----------------------------------------
     SUBMIT
  ---------------------------------------- */
  const onSubmit = async (data: FormValues) => {
    try {
      setSubmitting(true);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!res.ok) {
        throw new Error('Submission failed');
      }

      setSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-ink/80 px-3 py-3 backdrop-blur-sm md:px-6 md:py-8"
        >
          {/* MODAL PANEL (THIS SCROLLS) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.35 }}
            className="
     bg-paper max-w-4xl w-full mx-auto relative border border-ink
              max-h-[calc(100vh-2rem)]
              md:max-h-[calc(100vh-4rem)]
              supports-[height:100dvh]:max-h-[calc(100dvh-2rem)]
              md:supports-[height:100dvh]:max-h-[calc(100dvh-4rem)]
              min-h-[400px]
              overflow-y-auto
              overscroll-contain
              p-6 md:p-12
  "
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {/* CLOSE */}
            <button
              onClick={onClose}
              aria-label="Close contact form"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-ink text-white-soft transition-colors hover:bg-coral hover:text-ink md:right-6 md:top-6"
            >
              <Icon icon="lucide:x" width={20} />
            </button>

            {/* HEADER */}
            <h2 className="max-w-2xl pr-12 text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[0.92] text-ink">
              Let&apos;s make the next version matter.
            </h2>
            <p className="mt-5 max-w-lg text-secondary">
              Tell us what is changing, what is not working, and whether you
              are thinking about a custom project or managed website plan.
            </p>

            {/* SUCCESS */}
            {success && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-paper p-10 text-center">
                <div>
                  <Icon
                    icon="lucide:check-circle"
                    width={48}
                    className="mx-auto mb-4 text-accent-strong"
                  />
                  <h3 className="mb-3 text-3xl font-black text-ink">
                    Message sent
                  </h3>
                  <p className="mx-auto max-w-sm text-secondary">
                    Thanks for reaching out. We&apos;ll get back to you within
                    24 hours.
                  </p>

                  <button
                    onClick={() => {
                      setSuccess(false);
                      onClose();
                    }}
                    className="mt-8 bg-ink px-8 py-3 font-bold text-white-soft transition-colors hover:bg-acid hover:text-ink"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

            {/* FORM */}
            {!success && (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-10 space-y-10 pb-4"
              >
                {/* NAME + EMAIL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-bold text-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      autoComplete="name"
                      {...register('name')}
                      className="mt-2 w-full border-b-2 border-ink/30 bg-transparent py-3 text-lg focus:border-ink focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-bold text-secondary"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      {...register('email')}
                      className="mt-2 w-full border-b-2 border-ink/30 bg-transparent py-3 text-lg focus:border-ink focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* SERVICES */}
                <div>
                  <label className="text-sm font-bold text-secondary">
                    I&apos;m interested in
                  </label>
                  <div className="flex flex-wrap gap-3 mt-3">
                    {servicesList.map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={selectedServices?.includes(s)}
                        onClick={() => {
                          const current = selectedServices || [];
                          setValue(
                            'services',
                            current.includes(s)
                              ? current.filter((i) => i !== s)
                              : [...current, s],
                            { shouldValidate: true }
                          );
                        }}
                        className={`border px-4 py-2 text-sm font-bold transition-colors ${
                          selectedServices?.includes(s)
                            ? 'border-ink bg-ink text-white-soft'
                            : 'border-ink/30 bg-white-soft hover:border-ink'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {errors.services && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.services.message}
                    </p>
                  )}
                </div>

                {/* BUDGET */}
                <div>
                  <label className="text-sm font-bold text-secondary">
                    Budget or plan range
                  </label>
                  <div className="flex flex-wrap gap-3 mt-3">
                    {budgetsList.map((b) => (
                      <button
                        key={b}
                        type="button"
                        aria-pressed={selectedBudget === b}
                        onClick={() =>
                          setValue('budget', selectedBudget === b ? '' : b, {
                            shouldValidate: true
                          })
                        }
                        className={`border px-4 py-2 text-sm font-bold transition-colors ${
                          selectedBudget === b
                            ? 'border-ink bg-ink text-white-soft'
                            : 'border-ink/30 bg-white-soft hover:border-ink'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                  {errors.budget && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.budget.message}
                    </p>
                  )}
                </div>

                {/* DETAILS */}
                <div>
                  <label
                    htmlFor="contact-details"
                    className="text-sm font-bold text-secondary"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-details"
                    placeholder="Share the site you need, what should be included, and whether you want ongoing hosting, maintenance, or support."
                    {...register('details')}
                    className="mt-3 h-28 w-full resize-y border-2 border-ink/30 bg-white-soft p-3 focus:border-ink focus:outline-none"
                  />
                  {errors.details && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.details.message}
                    </p>
                  )}
                </div>

                {/* SUBMIT */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex min-h-12 items-center gap-2 bg-acid px-8 py-3 font-bold text-ink transition-colors hover:bg-coral disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <span className="h-4 w-4 border-2 border-white/60 border-t-white rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <Icon icon="lucide:send" width={18} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
