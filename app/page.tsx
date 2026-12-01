import Image from 'next/image';
import Link from 'next/link';
import ContactForm from '@/components/InquiryForm';
import styles from './studio.module.css';

const concepts = [
  ['Lumina Architects', 'Identity and web design for an architecture practice', '/work/lumina-architects'],
  ['Aero Systems', 'Product messaging and website design', '/work/aero-systems'],
  ['Kanso Living', 'An online shop and visual identity', '/work/kanso-living']
] as const;

export default function Home() {
  return (
    <div id="top" className={styles.site}>
      <div className={styles.shell}>
        <header className={styles.nav}>
          <a href="#top" className={styles.wordmark} aria-label="Donatelli Digital home">
            Donatelli Digital<span>.</span>
          </a>
          <nav aria-label="Main navigation" className={styles.navLinks}>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#contact" className={styles.navContact}>Contact</a>
          </nav>
        </header>

        <main id="main-content" tabIndex={-1}>
          <section className={styles.hero} aria-labelledby="homepage-title">
            <div>
              <p className={styles.eyebrow}>Independent web studio · Swampscott, MA</p>
              <h1 id="homepage-title" className={styles.heroTitle}>Websites for North Shore service businesses.</h1>
              <p className={styles.intro}>
                I’m Mark, a web designer and developer in Swampscott. I build sites that show your work and make it easy for customers to request a quote. I can handle the updates after launch, too.
              </p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#contact">Tell me about your project</a>
                <Link className={styles.textLink} href="/work/turn-it-up">See the case study <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
            <figure className={styles.heroFigure}>
              <div className={styles.imageFrame}>
                <Image
                  src="/images/tiu-home.webp"
                  alt="The five band members in an earlier version of the Turn It Up website"
                  width={1120}
                  height={770}
                  sizes="(max-width: 760px) 94vw, (max-width: 1200px) 44vw, 542px"
                  priority
                />
              </div>
              <figcaption className={styles.caption}>
                <strong>Turn It Up!</strong><span>Website design · Boston cover band</span>
              </figcaption>
            </figure>
          </section>

          <section id="work" className={styles.section} aria-labelledby="work-title">
            <div className={styles.feature}>
              <div>
                <p className={styles.eyebrow}>Featured work · Live website</p>
                <h2 id="work-title" className={styles.sectionTitle}>One calendar.<br />An up-to-date website.</h2>
                <p className={styles.sectionCopy}>Turn It Up needed a public show list that didn’t depend on someone editing the site every time the band booked a gig. I built their site to use the calendar the band already keeps.</p>
                <Link className={styles.textLink} href="/work/turn-it-up">Read the Turn It Up case study <span aria-hidden="true">↗</span></Link>
              </div>
              <ol className={styles.sequence} aria-label="How the show list stays current">
                <li><span>01</span><div><strong>The band adds a show.</strong><p>They keep using their shared calendar.</p></div></li>
                <li><span>02</span><div><strong>They mark it for publication.</strong><p>Private bookings stay off the public show list.</p></div></li>
                <li><span>03</span><div><strong>Fans see it on the website.</strong><p>No one has to retype the date or venue.</p></div></li>
              </ol>
            </div>

            <div className={styles.concepts}>
              <h3>Design studies</h3>
              <p>Self-initiated concepts, not client projects.</p>
              <ul>
                {concepts.map(([title, description, href]) => (
                  <li key={href}>
                    <Link href={href}><span className={styles.conceptName}>{title}</span><span>{description}</span><span aria-hidden="true">↗</span></Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="services" className={styles.section} aria-labelledby="services-title">
            <p className={styles.eyebrow}>Services</p>
            <h2 id="services-title" className={styles.sectionTitle}>A new site, with or without ongoing care.</h2>
            <div id="ways-to-work" className={styles.offers}>
              <article>
                <p className={styles.eyebrow}>01 / One-time project</p>
                <h3>Custom website</h3>
                <p>A fit if you want a site built around your business and prefer to own the finished build outright.</p>
                <ul><li>Page planning, design, and development</li><li>Mobile-friendly pages and a clear inquiry path</li><li>Launch and handoff, with optional ongoing support</li></ul>
              </article>
              <article>
                <p className={styles.eyebrow}>02 / Monthly plan</p>
                <h3>Website + ongoing care</h3>
                <p>A fit if you’d rather have one person build the site and keep it running after launch.</p>
                <ul><li>A site built for your business</li><li>Hosting, maintenance, and updates</li><li>Small text and photo changes as you grow</li></ul>
              </article>
            </div>
            <p className={styles.note}>I’ll quote the work once we know what the site needs. Larger integrations are scoped separately.</p>
          </section>

          <section id="process" className={styles.section} aria-labelledby="about-title">
            <div className={styles.feature}>
              <div>
                <p className={styles.eyebrow}>Who you’ll work with</p>
                <h2 id="about-title" className={styles.sectionTitle}>Hi, I’m Mark.</h2>
              </div>
              <p className={styles.sectionCopy}>I run Donatelli Digital from Swampscott. You’ll work directly with me from the first conversation through launch. We’ll talk about what customers need to find, agree on the pages and scope, and review the design before I build it.</p>
            </div>
          </section>

          <section id="contact" className={styles.section} aria-labelledby="contact-title">
            <div className={styles.feature}>
              <div>
                <p className={styles.eyebrow}>Contact</p>
                <h2 id="contact-title" className={styles.sectionTitle}>Tell me about your project.</h2>
                <p className={styles.sectionCopy}>A few lines are enough to get started. I’ll reply by email with any questions and a suggested next step.</p>
              </div>
              <ContactForm />
            </div>
          </section>

        </main>

        <footer className={styles.footer}>
          <span>Donatelli Digital · Swampscott, MA</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </div>
  );
}
