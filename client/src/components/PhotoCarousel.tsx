import { useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string; label: string };

export default function PhotoCarousel({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused || !visible) return;
    const timer = window.setInterval(() => { if (!document.hidden) setIndex(i => (i + 1) % photos.length); }, 4500);
    return () => window.clearInterval(timer);
  }, [playing, hovered, focused, visible, photos.length]);

  const photo = photos[index];
  return <div ref={root} className="photo-carousel" role="region" aria-roledescription="carrossel" aria-label="Álbum de memórias"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
    onKeyDown={e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); setPlaying(false); move(e.key === "ArrowLeft" ? -1 : 1); } }}>
    <figure className="carousel-photo" onTouchStart={e => { touch.current = e.touches[0].clientX; }} onTouchEnd={e => {
      if (touch.current !== null) { const delta = touch.current - e.changedTouches[0].clientX; if (Math.abs(delta) > 50) { setPlaying(false); move(delta > 0 ? 1 : -1); } } touch.current = null;
    }}>
      <img key={photo.src} src={photo.src} alt={photo.alt} decoding="async" />
      <figcaption>{photo.label}</figcaption>
    </figure>
    <div className="carousel-controls">
      <button type="button" onClick={() => { setPlaying(false); move(-1); }}>Anterior</button>
      <span aria-live={playing ? "off" : "polite"}>{index + 1} de {photos.length}</span>
      <button type="button" onClick={() => { setPlaying(false); move(1); }}>Próxima</button>
      <button type="button" aria-pressed={playing} onClick={() => setPlaying(p => !p)}>{playing ? "Pausar" : "Reproduzir"}</button>
    </div>
    <p className="carousel-hint">Um álbum de carinho. No celular, deslize para ver mais.</p>
    <div className="carousel-thumbnails" aria-label="Escolher uma foto">
      {photos.map((p, i) => <button key={p.src} type="button" aria-label={`Ver foto ${i + 1}`} aria-current={index === i ? "true" : undefined} onClick={() => { setPlaying(false); setIndex(i); }}><img src={p.src} alt="" loading="lazy" decoding="async" /></button>)}
    </div>
  </div>;
}
