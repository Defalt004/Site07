// Movimento do Site07. Sem movimento reduzido (ou sem JavaScript), nada é animado:
// o conteúdo fica visível e estático. Só transform, opacity, translate, rotate e scale.

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Inicia Lenis (rolagem fluida) e ScrollTrigger. Devolve uma função para desligar tudo.
export async function iniciarMovimento({ onProgressoTorra, trilha }) {
  if (prefersReducedMotion()) return () => {};
  document.documentElement.dataset.motion = 'on';

  const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('lenis'),
  ]);
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const gatilho = trilha
    ? ScrollTrigger.create({
        trigger: trilha,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => onProgressoTorra?.(self.progress),
      })
    : null;

  // Revelação ao entrar na tela (uma vez), só com movimento ligado.
  const reveals = Array.from(document.querySelectorAll('[data-reveal]'));
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observador.unobserve(e.target);
        }
      }
    },
    { threshold: 0.15 },
  );
  reveals.forEach((el) => observador.observe(el));

  // Rolagem suave para âncoras do menu.
  const cliques = (ev) => {
    const a = ev.target.closest('a[href^="#"]');
    if (!a) return;
    const destino = document.querySelector(a.getAttribute('href'));
    if (!destino) return;
    ev.preventDefault();
    lenis.scrollTo(destino, { offset: -72 });
  };
  document.addEventListener('click', cliques);

  return () => {
    document.removeEventListener('click', cliques);
    observador.disconnect();
    gatilho?.kill();
    gsap.ticker.remove(tick);
    lenis.destroy();
    delete document.documentElement.dataset.motion;
  };
}
