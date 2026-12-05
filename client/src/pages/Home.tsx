import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, CalendarDays, Check, Clock3, Heart, MapPin, Menu, Sparkles, X } from "lucide-react";
import PhotoCarousel from "@/components/PhotoCarousel";
import { trpc } from "@/lib/trpc";

const familyPhotos = [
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
  { src: "/photos/mae-14.jpg", alt: "Cláudia sorrindo com blusa estampada e pingente", label: "Alegria de viver", className: "photo-tall" },
  { src: "/photos/mae-15.jpg", alt: "Retrato de Cláudia sorrindo com colar dourado", label: "Meu melhor sorriso", className: "photo-tall" },
  { src: "/photos/mae-16.jpg", alt: "Cláudia de chapéu na praia", label: "Sol e boas memórias", className: "photo-tall" },
  { src: "/photos/mae-17.jpg", alt: "Cláudia acompanhada em um passeio ao ar livre", label: "Juntas, com amor", className: "photo-tall" },
  { src: "/photos/mae-18.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-19.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-20.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-21.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-22.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-23.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-24.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-25.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-26.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-27.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-28.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-29.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-30.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-31.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-32.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-33.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-34.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-35.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-36.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-37.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-38.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-39.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-40.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-41.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-42.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-43.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-44.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-45.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-46.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },
  { src: "/photos/mae-47.jpg", alt: "Memória de Cláudia com pessoas queridas e momentos especiais", label: "Memórias cheias de carinho", className: "photo-tall" },  { src: "/photos/mae-48.jpg", alt: "Cláudia de vestido verde entre dois homens de terno em uma celebração", label: "Um dia especial", className: "photo-tall" },
  { src: "/photos/mae-49.jpg", alt: "Cláudia reunida com a família em frente a uma parede de madeira", label: "Juntos é mais bonito", className: "photo-tall" },
];

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [opened, setOpened] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (opened) { window.scrollTo(0, 0); headingRef.current?.focus({ preventScroll: true }); } }, [opened]);
  const openInvitation = () => {
    const playback = audioRef.current?.play();
    playback?.catch(() => setMusicError(true));
    setOpened(true);
  };
  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) { audio.pause(); return; }
    try { await audio.play(); setMusicError(false); } catch { setMusicError(true); }
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const submitRsvp = trpc.rsvp.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setFormError("");
    },
    onError: () => setFormError("Não foi possível salvar no site. Você ainda pode enviar sua confirmação pelo WhatsApp abaixo."),
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const form = new FormData(event.currentTarget);
    const companionsValue = Number(form.get("companions") ?? 0);
    const name = String(form.get("name") ?? "").trim();
    const contact = String(form.get("contact") ?? "").trim();
    const notes = String(form.get("notes") ?? "").trim();
    const companions = Number.isFinite(companionsValue) ? companionsValue : 0;
    const message = [
      "Olá, Cláudia! Quero confirmar minha presença nos seus 50 anos, no dia 25/12/2026, a partir das 12h. 🎉",
      "Nome: " + name,
      "Meu WhatsApp: " + contact,
      "Acompanhantes: " + companions,
      "Total de pessoas: " + (companions + 1),
      notes ? "Mensagem: " + notes : "",
    ].filter(Boolean).join("\n");
    const url = "https://wa.me/556384425621?text=" + encodeURIComponent(message);
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
    submitRsvp.mutate({
      name: String(form.get("name") ?? ""),
      contact: String(form.get("contact") ?? ""),
      companions: Number.isFinite(companionsValue) ? companionsValue : 0,
      notes: String(form.get("notes") ?? ""),
    });
  };

  return (
    <main className="site-shell">
      <audio ref={audioRef} loop preload="metadata" onPlay={() => setMusicPlaying(true)} onPause={() => setMusicPlaying(false)}><source src="/audio/what-is-love.mp3" type="audio/mpeg" /></audio>
      {!opened ? <section className="invitation-opening" aria-label="Abrir convite da Cláudia">
        <div className="opening-card">
          <img className="opening-background" src="/photos/brinde-50.jpg" alt="Taças douradas celebrando a passagem dos 49 para os 50 anos" fetchPriority="high" />
          <p>Você está convidado</p>
          <h1>Cláudia faz <em>50!</em></h1>
          <p className="opening-date">25 de dezembro de 2026</p>
          <button type="button" onClick={openInvitation}>Abrir convite 🎵</button>
          <small>Um toque para abrir e ouvir nossa trilha.</small>
        </div>
      </section> : <>
      <nav className="site-nav" aria-label="Navegação principal">
        <a href="#inicio" className="brand-mark" onClick={() => setMenuOpen(false)}>
          <span className="brand-circle">C.</span>
          <span>cinquenta<br /><em>voltas ao sol</em></span>
        </a>
        <button className="music-toggle" type="button" onClick={toggleMusic} aria-pressed={musicPlaying}>{musicPlaying ? "Pausar música" : "Tocar música"}</button>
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

      <section className="compact-invitation" id="inicio" aria-label="Convite de aniversário da Cláudia">
        <div className="invitation-portrait"><img src="/photos/mae-25.jpg" alt="Cláudia sorrindo na água, de chapéu e óculos amarelos, segurando uma taça azul" fetchPriority="high" /><span>50 voltas ao sol</span></div>
        <div className="invitation-copy">
          <p className="invitation-eyebrow">Você é meu convidado especial</p>
          <h1 ref={headingRef} tabIndex={-1}>Cláudia faz <em>50!</em></h1>
          <p className="invitation-welcome">Vamos celebrar a vida juntos!</p>
          <div className="invitation-facts"><div><CalendarDays size={18} /><strong>25 de dezembro de 2026</strong></div><div><Clock3 size={18} /><strong>A partir das 12h</strong></div><div><MapPin size={18} /><p><strong>Na minha casa</strong><span>407 Norte, Alameda 9, Lote 3, QC 01</span></p></div></div>
          <a href="#presenca" className="invitation-confirm">Confirmar minha presença</a>
          <p className="invitation-deadline">Confirme até 10 de dezembro · Espero você!</p>
          {musicError && <p role="status">Não foi possível tocar agora. Toque em “Tocar música” para tentar novamente.</p>}
        </div>
      </section>

      <section className="story-section section-wrap" id="historia">
        <div className="section-kicker">01 <span /> a história</div>
        <div className="story-grid">
          <div className="story-title"><p className="small-label">Uma mensagem minha</p><h2>Quero celebrar<br /><em>com você.</em></h2></div>
          <div className="story-text"><Heart className="heart-icon" size={24} fill="currentColor" /><p>Sou a Claudineia no documento, mas para a família, os amigos e tantos alunos sou a Cláudia.</p><p>Chegar aos 50 é olhar para trás com gratidão e para a frente com o coração cheio de esperança. Preparei este encontro com muito carinho e gostaria muito de ter você comigo.</p><div className="signature">com carinho,<br /><strong>Cláudia, a professora</strong></div></div>
        </div>
      </section>

      <section className="memories-section section-wrap" id="memorias">
        <div className="section-heading"><div><div className="section-kicker">02 <span /> memórias</div><h2>Pequenos momentos,<br /><em>grandes histórias.</em></h2></div><p className="temporary-note">Algumas das minhas memórias<br />para celebrar este dia com você.</p></div>
        <PhotoCarousel photos={familyPhotos} />
      </section>

      <section className="details-section section-wrap" id="detalhes">
        <div className="details-intro"><div className="section-kicker">03 <span /> o encontro</div><h2>Guarde<br /><em>o dia.</em></h2><p>Vista o seu melhor sorriso e venha celebrar comigo em casa. Vou estar esperando você!</p></div>
        <div className="details-card">
          <div className="detail-row"><CalendarDays size={22} /><div><span>quando</span><strong>25 de dezembro de 2026</strong></div></div>
          <div className="detail-row"><Clock3 size={22} /><div><span>a partir de</span><strong>12h00</strong></div></div>
          <div className="detail-row"><MapPin size={22} /><div><span>onde</span><strong>Na minha casa</strong></div></div>
          <div className="details-card-note">407 Norte, Alameda 9, Lote 3,<br />QC 01. Espero por ti!</div>
        </div>
      </section>

      <section className="rsvp-section section-wrap" id="presenca">
        <div className="rsvp-heading"><div className="section-kicker">04 <span /> confirme sua presença</div><h2>Você vem<br /><em>brindar comigo?</em></h2><p>Responda até 10 de dezembro para eu conseguir preparar tudo com muito carinho.</p></div>
        <div className="rsvp-form-card">
          {submitted ? <div className="success-state"><div className="success-icon"><Check size={28} /></div><p className="small-label">mensagem pronta</p><h3>Que alegria<br /><em>ter você conosco.</em></h3><p>Para concluir sua confirmação, toque em enviar na conversa com a Cláudia no WhatsApp.</p><a className="invitation-confirm" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Abrir confirmação no WhatsApp</a>{formError && <p role="status">{formError}</p>}<button className="outline-button" onClick={() => setSubmitted(false)}>Enviar outra resposta</button></div> : <form onSubmit={handleSubmit}>
            <label>o teu nome<input name="name" placeholder="Como te devemos chamar?" required minLength={2} /></label>
            <label>WhatsApp com DDD<input name="contact" type="tel" inputMode="tel" autoComplete="tel" placeholder="(63) 99999-9999" pattern="[+0-9 ()-]{10,22}" title="Informe seu WhatsApp com DDD, por exemplo: (63) 99999-9999" required /></label>
            <label>quantas pessoas vêm com você?<select name="companions" defaultValue="0"><option value="0">Só eu</option><option value="1">Eu + 1 pessoa</option><option value="2">Eu + 2 pessoas</option><option value="3">Eu + 3 pessoas</option><option value="4">Eu + 4 pessoas</option></select></label>
            <label>uma nota para a família <span className="optional">opcional</span><textarea name="notes" placeholder="Uma mensagem, uma necessidade especial..." rows={3} /></label>
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <button type="submit" className="submit-button" disabled={submitRsvp.isPending}>{submitRsvp.isPending ? "Salvando..." : "Confirmar pelo WhatsApp"}<ArrowUpRight size={17} /></button>
          </form>}
        </div>
      </section>

      <footer className="site-footer"><div className="footer-mark">C.<span>50</span></div><p>Feito com amor para celebrar<br />uma vida muito bonita.</p><a href="#inicio" aria-label="Voltar ao início"><ArrowUp size={17} /></a></footer>
      </>}
    </main>
  );
}






