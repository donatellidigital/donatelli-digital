'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HomeScrollMotion() {
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        return;
      }

      ScrollTrigger.config({ ignoreMobileResize: true });

      ScrollTrigger.matchMedia({
        '(min-width: 1024px)': () => {
          const workSection = document.querySelector<HTMLElement>(
            '[data-motion="work-section"]'
          );
          const workPin = document.querySelector<HTMLElement>(
            '[data-motion="work-pin"]'
          );
          const workList = document.querySelector<HTMLElement>(
            '[data-motion="work-list"]'
          );

          if (!workSection || !workPin || !workList) {
            return;
          }

          const trigger = ScrollTrigger.create({
            trigger: workSection,
            start: 'top top+=32',
            end: () => `+=${workList.offsetHeight - workPin.offsetHeight}`,
            pin: workPin,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true
          });

          return () => {
            trigger.kill();
          };
        }
      });

      gsap.set('[data-motion="reveal"]', {
        autoAlpha: 0,
        y: 42
      });

      gsap.utils.toArray<HTMLElement>('[data-motion="reveal"]').forEach(
        (element) => {
          gsap.to(element, {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 86%',
              once: true
            }
          });
        }
      );

      gsap.utils.toArray<HTMLElement>('[data-motion="image"]').forEach(
        (element) => {
          gsap.fromTo(
            element,
            {
              clipPath: 'inset(10% 8% 10% 8%)',
              scale: 1.06,
              autoAlpha: 0.74
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              autoAlpha: 1,
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 82%',
                once: true
              }
            }
          );
        }
      );

      gsap.utils.toArray<HTMLElement>('[data-motion="stack"]').forEach(
        (element, index) => {
          gsap.fromTo(
            element,
            {
              y: 64,
              rotate: index % 2 === 0 ? -1.2 : 1.2,
              scale: 0.96,
              autoAlpha: 0.76
            },
            {
              y: 0,
              rotate: 0,
              scale: 1,
              autoAlpha: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: element,
                start: 'top 92%',
                end: 'top 38%',
                scrub: 0.7
              }
            }
          );
        }
      );

      const heroMedia = document.querySelector<HTMLElement>(
        '[data-motion="hero-media"]'
      );

      if (heroMedia) {
        gsap.fromTo(
          heroMedia,
          { yPercent: 7, scale: 1.04 },
          {
            yPercent: -7,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: heroMedia,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8
            }
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('[data-motion="words"]').forEach(
        (element) => {
          const original = element.textContent?.trim();

          if (!original || element.dataset.motionReady === 'true') {
            return;
          }

          element.dataset.motionReady = 'true';
          element.setAttribute('aria-label', original);
          element.innerHTML = original
            .split(/\s+/)
            .map(
              (word) =>
                `<span aria-hidden="true" class="inline-block opacity-20">${word}</span>`
            )
            .join(' ');

          const words = element.querySelectorAll('span');

          gsap.to(words, {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 82%',
              end: 'bottom 42%',
              scrub: 0.7
            }
          });
        }
      );

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    }
  );

  return null;
}
