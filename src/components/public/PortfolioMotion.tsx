'use client';

import { useEffect } from 'react';

/** Progressive enhancement: content is visible even without JavaScript or observers. */
export function PortfolioMotion() {
  useEffect(() => {
    const root = document.querySelector('.portfolio-theme');
    if (!root || !('IntersectionObserver' in window)) return;

    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('portfolio-in-view');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -16px 0px' });

    const register = (node: Element) => {
      const targets = [
        ...(node.matches('.portfolio-reveal') ? [node] : []),
        ...Array.from(node.querySelectorAll('.portfolio-reveal')),
      ];
      for (const target of targets) {
        if (seen.has(target) || target.classList.contains('portfolio-in-view')) continue;
        seen.add(target);
        observer.observe(target);
      }
    };
    register(root);

    // Filters can mount new cards. Observe them too, without rerendering the page.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.removedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          const unregister = (target: Element) => { observer.unobserve(target); seen.delete(target); };
          if (node.matches('.portfolio-reveal')) unregister(node);
          node.querySelectorAll('.portfolio-reveal').forEach(unregister);
        });
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) register(node);
        });
      }
    });
    mutations.observe(root, { childList: true, subtree: true });
    return () => { observer.disconnect(); mutations.disconnect(); };
  }, []);

  return null;
}
