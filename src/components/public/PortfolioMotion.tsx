'use client';

import { useEffect } from 'react';

/** Adds motion only after hydration; content remains readable without JavaScript. */
export function PortfolioMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.portfolio-theme');
    if (!root) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;
    let mutations: MutationObserver | undefined;
    let frame = 0;

    const targets = (node: Element): HTMLElement[] => [
      ...(node instanceof HTMLElement && node.matches('.portfolio-reveal') ? [node] : []),
      ...Array.from(node.querySelectorAll<HTMLElement>('.portfolio-reveal')),
    ];

    const reveal = (target: HTMLElement) => {
      target.dataset.portfolioReveal = 'shown';
      observer?.unobserve(target);
    };

    const register = (node: Element) => {
      if (!observer) return;
      for (const target of targets(node)) {
        if (target.dataset.portfolioReveal) continue;
        // Do not hide content above a restored scroll position or an anchor link.
        if (target.getBoundingClientRect().bottom <= 0) {
          reveal(target);
          continue;
        }
        target.dataset.portfolioReveal = 'pending';
        observer.observe(target);
      }
    };

    const stop = () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      mutations?.disconnect();
      observer = undefined;
      mutations = undefined;
      delete root.dataset.portfolioMotion;
      for (const target of targets(root)) delete target.dataset.portfolioReveal;
    };

    const start = () => {
      stop();
      if (preference.matches) return;

      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target instanceof HTMLElement) reveal(entry.target);
          }
        }, { threshold: 0, rootMargin: '0px 0px -32px 0px' });
        register(root);

        // Filter changes mount cards after the initial page render.
        if ('MutationObserver' in window) {
          mutations = new MutationObserver((records) => {
            for (const record of records) {
              record.removedNodes.forEach((node) => {
                if (!(node instanceof Element)) return;
                for (const target of targets(node)) {
                  observer?.unobserve(target);
                  delete target.dataset.portfolioReveal;
                }
              });
              record.addedNodes.forEach((node) => {
                if (node instanceof Element) register(node);
              });
            }
          });
          mutations.observe(root, { childList: true, subtree: true });
        }
      }

      // Start after hydration and the next paint, not while CSS/fonts are loading.
      frame = window.requestAnimationFrame(() => { root.dataset.portfolioMotion = 'ready'; });
    };

    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>('.portfolio-reveal[data-portfolio-reveal]');
      // Keyboard focus must reveal content immediately and not restart its motion on blur.
      if (target && (target.dataset.portfolioReveal === 'pending' || event.target.matches(':focus-visible'))) {
        target.dataset.portfolioReveal = 'settled';
        observer?.unobserve(target);
      }
    };
    root.addEventListener('focusin', onFocus);
    preference.addEventListener('change', start);
    start();
    return () => {
      stop();
      root.removeEventListener('focusin', onFocus);
      preference.removeEventListener('change', start);
    };
  }, []);

  return null;
}
