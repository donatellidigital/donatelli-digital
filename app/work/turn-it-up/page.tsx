import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/studio.module.css';

export const metadata: Metadata = {
  title: 'Turn It Up! Website Case Study | Donatelli Digital',
  description: 'How Donatelli Digital built a band website that keeps the public show list updated from a shared calendar.',
  alternates: { canonical: '/work/turn-it-up' },
  openGraph: {
    title: 'Turn It Up! Website Case Study | Donatelli Digital',
    description: 'A band website with a public show list that updates from the calendar the band already uses.',
    url: '/work/turn-it-up',
    images: [{ url: '/images/tiu-home.webp', width: 1120, height: 770, alt: 'Turn It Up website' }]
  }
};

export default function TurnItUpCaseStudy() {
  return (
    <div className={styles.site}>
      <div className={styles.shell}>
        <header className={styles.nav}>
          <Link href="/" className={styles.wordmark}>Donatelli Digital<span>.</span></Link>
          <nav aria-label="Case study navigation"><Link href="/#work" className={styles.navContact}>All work</Link></nav>
        </header>
        <main id="main-content" tabIndex={-1}>
          <article>
            <header className={styles.caseHero}>
              <p className={styles.eyebrow}>Case study · Website design and development</p>
              <h1 className={styles.heroTitle}>Turn It Up!</h1>
              <p className={styles.intro}>A website for a Boston cover band, with a show list that updates from the calendar the band already uses.</p>
              <a className={styles.textLink} href="https://turnitupcoverband.com/">Visit the live site <span aria-hidden="true">↗</span></a>
            </header>
            <figure className={styles.caseFigure}>
              <Image src="/images/tiu-home.webp" alt="The five band members in an earlier version of the Turn It Up website"
                width={1120} height={770} sizes="(max-width: 1200px) 94vw, 1160px" priority />
              <figcaption className={styles.caption}><strong>Turn It Up!</strong><span>An earlier version of the band website</span></figcaption>
            </figure>
            <section className={styles.section} aria-labelledby="case-problem">
              <div className={styles.feature}>
                <h2 id="case-problem" className={styles.sectionTitle}>The problem</h2>
                <p className={styles.sectionCopy}>The band already kept show details in a shared calendar. Updating the website separately meant keeping the same information in two places. The site also needed a clear way for people to inquire about weddings, private parties, and corporate events.</p>
              </div>
            </section>
            <section className={styles.section} aria-labelledby="case-build">
              <div className={styles.feature}>
                <h2 id="case-build" className={styles.sectionTitle}>What I built</h2>
                <div>
                  <p className={styles.sectionCopy}>I designed and built the site with separate paths for finding a show and booking the band. The show list uses entries marked for publication in the shared calendar, so private booking details aren’t part of the public listing.</p>
                  <p className={styles.sectionCopy}>The band can publish a public date without retyping it on the site. Event planners can see what the band offers and make an inquiry through a dedicated form.</p>
                </div>
              </div>
            </section>
            <section className={styles.section} aria-labelledby="case-next">
              <h2 id="case-next" className={styles.sectionTitle}>Have a project in mind?</h2>
              <Link className={styles.primary} href="/#contact">Tell me about your project</Link>
            </section>
          </article>
        </main>
        <footer className={styles.footer}><span>Donatelli Digital · Swampscott, MA</span><Link href="/">Home</Link></footer>
      </div>
    </div>
  );
}
