import { FormEvent, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, CalendarDays, Check, Clock3, Heart, MapPin, Menu, Sparkles, X } from "lucide-react";
import { trpc } from "@/lib/trpc";

const familyPhotos = [
  {
    src: "/photos/mae-01.jpg",
    alt: "A aniversariante num momento descontraído",
    label: "Um dia feliz",
    className: "photo-tall",
  },
  {
    src: "/photos/mae-02.jpg",
    alt: "A aniversariante a sorrir com uma blusa amarela",
    label: "A minha cor",
    className: "photo-wide",
  },
  {
    src: "/photos/mae-03.jpg",
    alt: "Retrato da aniversariante ao ar livre",
    label: "Sempre a florescer",
    className: "photo-square",
  },
  { src: "/photos/mae-04.jpg", alt: "Retrato sorridente da aniversariante", label: "Boas memórias", className: "photo-tall" },
  { src: "/photos/mae-05.jpg", alt: "A aniversariante num momento especial", label: "Com carinho", className: "photo-wide" },
  { src: "/photos/mae-06.jpg", alt: "A aniversariante a sorrir", label: "Um sorriso", className: "photo-square" },
  { src: "/photos/mae-07.jpg", alt: "A aniversariante junto à natureza", label: "Dias leves", className: "photo-tall" },
  { src: "/photos/mae-08.jpg", alt: "A aniversariante num passeio", label: "A aproveitar a vida", className: "photo-wide" },
  { src: "/photos/mae-09.jpg", alt: "A aniversariante com chapéu", label: "Do meu jeito", className: "photo-square" },
  { src: "/photos/mae-10.jpg", alt: "Retrato da aniversariante", label: "Momentos que ficam", className: "photo-tall" },
  { src: "/photos/mae-11.jpg", alt: "A aniversariante junto ao mar", label: "Mais uma história", className: "photo-wide" },
  { src: "/photos/mae-12.jpg", alt: "A aniversariante num dia de sol", label: "Luz", className: "photo-square" },
  { src: "/photos/mae-13.jpg", alt: "A aniversariante a sorrir ao ar livre", label: "Até aqui", className: "photo-tall" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const submitRsvp = trpc.rsvp.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setFormError("");
    },
    onError: () => setFormError("Não foi possível guardar agora. Tenta novamente dentro de instantes."),
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const form = new FormData(event.currentTarget);
    const companionsValue = Number(form.get("companions") ?? 0);
    submitRsvp.mutate({
      name: String(form.get("name") ?? ""),
      contact: String(form.get("contact") ?? ""),
      companions: Number.isFinite(companionsValue) ? companionsValue : 0,
      notes: String(form.get("notes") ?? ""),
    });
  };

  return (
    <main className="site-shell">
      <nav className="site-nav" aria-label="Navegação principal">
        <a href="#inicio" className="brand-mark" onClick={() => setMenuOpen(false)}>
          <span className="brand-circle">M.</span>
          <span>cinquenta<br /><em>voltas ao sol</em></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#historia" onClick={() => setMenuOpen(false)}>A história</a>
          <a href="#memorias" onClick={() => setMenuOpen(false)}>Memórias</a>
          <a href="#detalhes" onClick={() => setMenuOpen(false)}>Detalhes</a>
          <a href="#presenca" className="nav-cta" onClick={() => setMenuOpen(false)}>Confirmar presença <ArrowUpRight size={16} /></a>
        </div>
      </nav>

      <section className="hero-section" id="inicio">
        <div className="hero-copy reveal-up">
          <div className="eyebrow"><span className="eyebrow-line" /> uma celebração muito especial</div>
          <h1>50 anos de<br /><span>luz e amor.</span></h1>
          <p className="hero-intro">Cheguei aos 50 e quero celebrar esta data tão especial ao lado das pessoas que fazem parte da minha história. Vem brindar comigo!</p>
          <a href="#detalhes" className="text-link">Guarda o dia <ArrowDown size={17} /></a>
        </div>
        <div className="hero-art reveal-up delay-1">
          <div className="hero-photo-wrap">
            <div className="hero-photo" role="img" aria-label="Fotografia da aniversariante" style={{ backgroundImage: "linear-gradient(145deg, rgba(255,255,255,.06), rgba(63,46,11,.18)), url('/photos/mae-02.jpg')" }} />
            <div className="hero-stamp"><span>25</span><small>dez.</small><b>2026</b></div>
          </div>
          <div className="hero-note"><Sparkles size={15} /> a nossa estrela</div>
        </div>
        <div className="hero-footer"><span>25.12.2026</span><span className="footer-rule" /><span>com todo o nosso carinho</span></div>
      </section>

      <section className="story-section section-wrap" id="historia">
        <div className="section-kicker">01 <span /> a história</div>
        <div className="story-grid">
          <div className="story-title"><p className="small-label">Uma mensagem minha</p><h2>Quero celebrar<br /><em>contigo.</em></h2></div>
          <div className="story-text"><Heart className="heart-icon" size={24} fill="currentColor" /><p>Chegar aos 50 é olhar para trás com gratidão e para a frente com o coração cheio de esperança.</p><p>Preparei este encontro com muito carinho e gostava muito de ter-te comigo para partilharmos conversas, abraços e boas memórias.</p><div className="signature">com carinho,<br /><strong>eu, a aniversariante</strong></div></div>
        </div>
      </section>

      <section className="memories-section section-wrap" id="memorias">
        <div className="section-heading"><div><div className="section-kicker">02 <span /> memórias</div><h2>Pequenos momentos,<br /><em>grandes histórias.</em></h2></div><p className="temporary-note">Algumas das minhas memórias<br />para celebrar este dia contigo.</p></div>
        <div className="memory-grid">
          {familyPhotos.map((photo) => <figure className={`memory-card ${photo.className}`} key={photo.src}><img src={photo.src} alt={photo.alt} /><figcaption>{photo.label} <span>✦</span></figcaption></figure>)}
        </div>
      </section>

      <section className="details-section section-wrap" id="detalhes">
        <div className="details-intro"><div className="section-kicker">03 <span /> o encontro</div><h2>Guarda<br /><em>o dia.</em></h2><p>Veste o teu melhor sorriso e vem celebrar comigo em casa. Vou estar à tua espera!</p></div>
        <div className="details-card">
          <div className="detail-row"><CalendarDays size={22} /><div><span>quando</span><strong>25 de dezembro de 2026</strong></div></div>
          <div className="detail-row"><Clock3 size={22} /><div><span>a partir de</span><strong>12h00</strong></div></div>
          <div className="detail-row"><MapPin size={22} /><div><span>onde</span><strong>Na minha casa</strong></div></div>
          <div className="details-card-note">407 Norte, Alameda 9, Lote 3,<br />QC 01. Espero por ti!</div>
        </div>
      </section>

      <section className="rsvp-section section-wrap" id="presenca">
        <div className="rsvp-heading"><div className="section-kicker">04 <span /> confirma a tua presença</div><h2>Vens<br /><em>brindar comigo?</em></h2><p>Responde até 10 de dezembro para eu conseguir preparar tudo com muito carinho.</p></div>
        <div className="rsvp-form-card">
          {submitted ? <div className="success-state"><div className="success-icon"><Check size={28} /></div><p className="small-label">está confirmado</p><h3>Que alegria<br /><em>contar contigo.</em></h3><p>A tua presença ficou guardada. Vai ser muito especial celebrar este dia juntos.</p><button className="outline-button" onClick={() => setSubmitted(false)}>Enviar outra resposta</button></div> : <form onSubmit={handleSubmit}>
            <label>o teu nome<input name="name" placeholder="Como te devemos chamar?" required minLength={2} /></label>
            <label>contacto<input name="contact" placeholder="Telemóvel ou email" required /></label>
            <label>quantas pessoas vêm contigo?<select name="companions" defaultValue="0"><option value="0">Só eu</option><option value="1">Eu + 1 pessoa</option><option value="2">Eu + 2 pessoas</option><option value="3">Eu + 3 pessoas</option><option value="4">Eu + 4 pessoas</option></select></label>
            <label>uma nota para a família <span className="optional">opcional</span><textarea name="notes" placeholder="Uma mensagem, uma necessidade especial..." rows={3} /></label>
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <button type="submit" className="submit-button" disabled={submitRsvp.isPending}>{submitRsvp.isPending ? "A guardar..." : "Confirmar presença"}<ArrowUpRight size={17} /></button>
          </form>}
        </div>
      </section>

      <footer className="site-footer"><div className="footer-mark">M.<span>50</span></div><p>Feito com amor para celebrar<br />uma vida muito bonita.</p><a href="#inicio" aria-label="Voltar ao início"><ArrowUp size={17} /></a></footer>
    </main>
  );
}
