const faqs = [
  {
    question: 'Do you offer monthly website plans?',
    answer:
      'Yes. Donatelli offers managed website plans for businesses that prefer a lower upfront commitment and want hosting, maintenance, updates, and ongoing support handled for them.'
  },
  {
    question: 'Do I own my website?',
    answer:
      'For traditional custom projects, you own the finished website build outright. Managed website plans are structured around an ongoing service relationship, so ownership and transfer details are confirmed before work begins.'
  },
  {
    question: 'What is included in a managed plan?',
    answer:
      'Managed plans can include the website build, hosting, SSL, software updates, analytics setup, technical SEO foundation, form functionality, performance monitoring, minor content updates, and support.'
  },
  {
    question: 'Is the monthly plan unlimited?',
    answer:
      'No. It is designed for focused website care, not unlimited development. New pages, redesigns, advanced SEO, e-commerce, complex integrations, and custom application work are scoped separately.'
  },
  {
    question: 'Can a small business start with one page?',
    answer:
      'Yes. Contractors, consultants, salons, restaurants, musicians, new businesses, and referral projects can start with a strong one-page or small multi-section website, then grow when the business needs more.'
  }
];

export default function ManagedFaq() {
  return (
    <section className="bg-paper px-5 py-32 md:px-10 md:py-48">
      <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2
            data-motion="words"
            className="text-[clamp(3rem,6vw,6rem)] font-black leading-[0.9]"
          >
            The clean version.
          </h2>
          <p
            data-motion="reveal"
            className="mt-7 max-w-sm text-lg leading-relaxed text-secondary"
          >
            Start small. Look professional. Grow when you need to.
          </p>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              data-motion="reveal"
              className="grid gap-5 border-t border-ink py-8 md:grid-cols-12"
            >
              <h3 className="text-2xl font-black leading-tight md:col-span-5">
                {faq.question}
              </h3>
              <p className="text-base leading-relaxed text-secondary md:col-span-7">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
