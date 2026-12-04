import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  AudioWaveform,
  Check,
  Clapperboard,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Instagram,
  ListMusic,
  Mail,
  Megaphone,
  Menu,
  MessageCircle,
  Mic,
  Music,
  Play,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Video,
  X,
} from "lucide-react";

const PACK_URL = "https://100beats.novarealezaprods.com.br";
const WHATSAPP_URL = "https://wa.me/5511989366001";
const INSTAGRAM_URL = "https://instagram.com/novarealezaprods";
const EMAIL = "novarealezaprods@gmail.com";

const NAV_LINKS = [
  { label: "Beats", href: "#beats" },
  { label: "Pack", href: "#pack" },
  { label: "Planos", href: "#planos" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

const DUST = [
  { left: "6%", top: "68%", size: 3, delay: "0s", duration: "9s" },
  { left: "14%", top: "42%", size: 2, delay: "2.5s", duration: "11s" },
  { left: "22%", top: "80%", size: 4, delay: "1s", duration: "10s" },
  { left: "38%", top: "30%", size: 2, delay: "4s", duration: "12s" },
  { left: "48%", top: "62%", size: 3, delay: "0.8s", duration: "9s" },
  { left: "58%", top: "24%", size: 2, delay: "3.2s", duration: "10s" },
  { left: "66%", top: "74%", size: 3, delay: "1.6s", duration: "11s" },
  { left: "76%", top: "38%", size: 2, delay: "5s", duration: "9s" },
  { left: "84%", top: "66%", size: 4, delay: "2s", duration: "12s" },
  { left: "92%", top: "48%", size: 2, delay: "0.4s", duration: "10s" },
  { left: "30%", top: "55%", size: 2, delay: "6s", duration: "11s" },
  { left: "70%", top: "85%", size: 3, delay: "3.8s", duration: "9s" },
];

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <nav
        aria-label="Navegação principal"
        className="relative mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/15 bg-black/45 px-3 py-2 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:px-4"
      >
        <a href="#topo" className="flex items-center gap-2.5" aria-label="Nova Realeza — voltar ao topo">
          <img
            src="/img/logo-nova-realeza.webp"
            alt="Nova Realeza Produções"
            className="h-10 w-auto"
          />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/75 transition-colors hover:text-gold-light"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#pack"
            className="gold-btn hidden rounded-full bg-gold px-5 py-2 text-sm font-bold text-black sm:inline-block"
          >
            Começar
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/85 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="absolute inset-x-0 top-[calc(100%+8px)] rounded-3xl border border-white/12 bg-black/92 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-white/85 hover:bg-white/5 hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#pack"
                  onClick={() => setOpen(false)}
                  className="mt-2 block rounded-full bg-gold px-4 py-3 text-center text-base font-bold text-black"
                >
                  Começar
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 2 - 1;
      const py = ((e.clientY - r.top) / r.height) * 2 - 1;
      el.style.setProperty("--px", px.toFixed(3));
      el.style.setProperty("--py", py.toFixed(3));
    };
    const onLeave = () => {
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="topo"
      className="relative flex min-h-svh flex-col overflow-hidden bg-ink"
      aria-label="Nova Realeza — apresentação"
    >
      {/* Fundo cinematográfico: brilho dourado, fumaça e poeira */}
      <div aria-hidden="true" className="parallax-bg absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_72%_42%,rgba(212,175,55,0.22),transparent_65%),radial-gradient(ellipse_55%_45%_at_18%_78%,rgba(212,175,55,0.13),transparent_60%),radial-gradient(ellipse_90%_70%_at_50%_110%,rgba(154,123,30,0.16),transparent_70%)]" />
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-gold/10 blur-[110px]" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-gold-deep/20 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        {DUST.map((d, i) => (
          <span
            key={i}
            className="dust absolute rounded-full bg-gold-light"
            style={{
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              animationDelay: d.delay,
              animationDuration: d.duration,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-16 pt-28 sm:px-8 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-6 lg:pt-24">
        {/* Texto */}
        <div className="text-center lg:text-left">
          <p
            className="hero-fade font-display text-xs font-semibold uppercase tracking-[0.28em] text-gold-light sm:text-sm"
            style={{ animationDelay: "80ms" }}
          >
            Produtora de trap em São Paulo
          </p>

          <h1 className="mt-4 font-display text-[clamp(2rem,9vw,5.2rem)] font-black leading-[0.98] tracking-tight text-white">
            <span className="hero-line" style={{ animationDelay: "200ms" }}>
              SEU SOM
            </span>
            <span className="hero-line" style={{ animationDelay: "360ms" }}>
              EM OUTRO <span className="text-gold">NÍVEL</span>
            </span>
          </h1>

          <div
            className="hero-fade mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            style={{ animationDelay: "560ms" }}
          >
            <a
              href={PACK_URL}
              className="gold-btn w-full rounded-full bg-gold px-7 py-3.5 text-center font-display text-sm font-extrabold tracking-wide text-black sm:w-auto"
            >
              QUERO MEUS 120 BEATS
            </a>
            <a
              href="#pack"
              className="ghost-btn flex w-full items-center justify-center gap-2 rounded-full border border-gold/50 bg-white/5 px-7 py-3.5 font-display text-sm font-bold text-gold-light backdrop-blur sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current" />
              Ouvir prévia
            </a>
          </div>
        </div>

        {/* Portal */}
        <div className="hero-fade mt-12 flex justify-center lg:mt-0" style={{ animationDelay: "480ms" }}>
          <div className="portal-float">
            <div className="parallax-portal relative">
              <div
                aria-hidden="true"
                className="portal-glow absolute -inset-6 rounded-[3.5rem] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.4),transparent_65%)] blur-xl"
              />
              <div className="relative aspect-[9/16] w-[228px] overflow-hidden rounded-[2.5rem] border border-gold/60 bg-gradient-to-b from-white/10 via-white/[0.03] to-gold/10 shadow-[0_0_70px_-12px_rgba(212,175,55,0.55),inset_0_0_40px_rgba(212,175,55,0.12)] backdrop-blur-md sm:w-[260px] lg:w-[290px] xl:w-[310px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(240,212,122,0.35),transparent_55%)]"
                />
                <img
                  src="/img/logo-nova-realeza.webp"
                  alt="Logo Nova Realeza Produções"
                  className="parallax-lion absolute left-1/2 top-[42%] w-[92%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_28px_rgba(212,175,55,0.65)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Parágrafo de apoio */}
        <p
          className="hero-fade mt-10 max-w-md text-center text-sm leading-relaxed text-white/70 sm:mx-auto lg:absolute lg:bottom-8 lg:right-8 lg:mx-0 lg:max-w-xs lg:text-right"
          style={{ animationDelay: "720ms" }}
        >
          Pack de 120 beats em WAV, 100% royalty free. Mix, capa, motion e
          distribuição para lançar em todas as plataformas.
        </p>
      </div>
    </section>
  );
}

const PACK_CHECKS = [
  "120 beats de trap em WAV",
  "100% royalty free, com licença",
  "Entrega imediata após a compra",
  "7 dias de garantia",
  "Pix imediato ou cartão em até 6x",
];

const PACK_STYLES = ["hard", "crank", "plugg", "hood"];

const PLANS = [
  {
    name: "Plano Prata",
    cta: "Quero o Plano Prata",
    badge: null as string | null,
    featured: false,
    accentBorder: "border-slate-300/40",
    accentText: "text-slate-200",
    accentChip: "border-slate-300/40 bg-slate-300/10 text-slate-200",
    included: [
      "Gravação",
      "Mixagem",
      "Masterização",
      "Beat de licença exclusiva",
      "Distribuição em todas as plataformas digitais",
      "Capa em 2 formatos",
    ],
    excluded: ["Arte p/ pré-save"],
  },
  {
    name: "Plano Ouro",
    cta: "Quero o Plano Ouro",
    badge: "Mais escolhido",
    featured: true,
    accentBorder: "border-gold/70",
    accentText: "text-gold-light",
    accentChip: "border-gold/50 bg-gold/10 text-gold-light",
    included: [
      "Gravação",
      "Mixagem",
      "Masterização",
      "Beat de licença exclusiva",
      "Arte p/ pré-save",
      "Capa em 2 formatos (YouTube/Spotify)",
      "Distribuição autoral p/ todas as plataformas digitais",
      "Curso de sessão virtual",
    ],
    excluded: ["Divulgação em página", "Playlist Spotify"],
  },
  {
    name: "Plano Diamante",
    cta: "Quero o Plano Diamante",
    badge: null as string | null,
    featured: false,
    accentBorder: "border-sky-400/60",
    accentText: "text-sky-200",
    accentChip: "border-sky-400/50 bg-sky-400/10 text-sky-200",
    included: [
      "Gravação",
      "Mixagem",
      "Masterização",
      "Beat de licença exclusiva",
      "Arte p/ pré-save",
      "Capa em 2 formatos (YouTube/Spotify)",
      "Curso de sessão virtual",
      "Distribuição autoral p/ todas as plataformas digitais",
      "Motion video",
      "5 vídeos curtos atrativos",
      "Divulgação em página",
      "Playlist Spotify",
      "Ferramenta impulsionamento Google Ads",
    ],
    excluded: [] as string[],
  },
];

const SERVICES = [
  {
    icon: Mic,
    title: "Gravação",
    text: "Grave sua voz no estúdio, com acompanhamento do início ao fim.",
  },
  {
    icon: AudioWaveform,
    title: "Mixagem",
    text: "Equilíbrio, peso e clareza para o seu som soar profissional.",
  },
  {
    icon: SlidersHorizontal,
    title: "Masterização",
    text: "O acabamento final para o som sair pronto para todas as plataformas.",
  },
  {
    icon: Music,
    title: "Beat Exclusivo",
    text: "Um beat feito só para você, com licença exclusiva.",
  },
  {
    icon: ImageIcon,
    title: "Capa (2 formatos)",
    text: "Arte de capa nos formatos de YouTube e Spotify.",
  },
  {
    icon: Sparkles,
    title: "Arte p/ pré-save",
    text: "Arte para divulgar o pré-save antes do lançamento.",
  },
  {
    icon: Globe,
    title: "Distribuição",
    text: "Seu som em todas as plataformas digitais.",
  },
  {
    icon: Video,
    title: "Motion Video",
    text: "Vídeo em movimento para dar vida ao lançamento.",
  },
  {
    icon: Megaphone,
    title: "Divulgação em Página",
    text: "Seu lançamento divulgado na página da Nova Realeza.",
  },
  {
    icon: ListMusic,
    title: "Playlist Spotify",
    text: "Seu som incluído em playlist no Spotify.",
  },
  {
    icon: GraduationCap,
    title: "Curso de Sessão Virtual",
    text: "Aprenda em sessão virtual com a equipe da produtora.",
  },
  {
    icon: TrendingUp,
    title: "Impulsionamento Google Ads",
    text: "Ferramenta de impulsionamento no Google Ads para o lançamento.",
  },
];

function PackSection() {
  return (
    <section id="pack" className="relative scroll-mt-24 bg-ink px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center font-display text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            Pack 120 Beats
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-center font-display text-3xl font-black leading-tight text-white sm:text-5xl">
            120 beats prontos pra lançar.
          </h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <img
              src="/img/pack-120-beats-box-v2.webp"
              alt="Caixa do Pack 120 Beats da Nova Realeza"
              className="mx-auto w-full max-w-md drop-shadow-[0_30px_60px_rgba(212,175,55,0.18)]"
              loading="lazy"
            />
          </Reveal>

          <Reveal delay={120}>
            <div id="beats" className="scroll-mt-28">
              <div className="flex flex-wrap gap-2">
                {PACK_STYLES.map((style) => (
                  <span
                    key={style}
                    className="rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light"
                  >
                    {style}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-white/70">
                O pack completo da Nova Realeza: beats profissionais em WAV,
                liberados pra lançar em todas as plataformas.
              </p>

              <ul className="mt-6 space-y-3">
                {PACK_CHECKS.map((check) => (
                  <li key={check} className="flex items-start gap-3 text-white/85">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-baseline gap-3">
                <span className="text-lg text-white/45 line-through">R$ 127</span>
                <span className="font-display text-5xl font-black text-white">R$ 47,90</span>
                <span className="text-sm font-semibold text-gold-light">R$ 0,40 por beat</span>
              </div>
              <p className="mt-1 text-sm text-white/50">Pagamento único</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={PACK_URL}
                  className="gold-btn rounded-full bg-gold px-7 py-3.5 text-center font-display text-sm font-extrabold tracking-wide text-black"
                >
                  QUERO MEUS 120 BEATS
                </a>
                <a
                  href={PACK_URL}
                  className="ghost-btn rounded-full border border-gold/50 px-7 py-3.5 text-center font-display text-sm font-bold text-gold-light"
                >
                  Ver prévias e comprar
                </a>
              </div>

              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-2 text-sm font-semibold text-gold-light">
                +120 artistas já lançando com o pack
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PlansSection() {
  return (
    <section id="planos" className="scroll-mt-24 bg-coal px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center font-display text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            Planos
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-center font-display text-3xl font-black leading-tight text-white sm:text-5xl">
            Escolha o plano do seu lançamento.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-white/65">
            Do primeiro som ao lançamento completo: gravação, mix, capa e
            distribuição em um só lugar.
          </p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-3xl border bg-smoke/80 p-7 ${plan.accentBorder} ${
                  plan.featured
                    ? "shadow-[0_0_60px_-12px_rgba(212,175,55,0.45)] lg:-translate-y-2"
                    : ""
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-4 py-1.5 font-display text-xs font-extrabold uppercase tracking-widest text-black">
                    {plan.badge}
                  </span>
                )}
                <h3
                  className={`font-display text-2xl font-black uppercase tracking-wide ${plan.accentText}`}
                >
                  {plan.name}
                </h3>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.included.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-white/85">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {plan.excluded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-white/35 line-through"
                    >
                      <X className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="gold-btn mt-8 rounded-full bg-gold px-7 py-3.5 text-center font-display text-sm font-extrabold tracking-wide text-black"
                >
                  {plan.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="servicos" className="scroll-mt-24 bg-ink px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center font-display text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            Serviços por categoria
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-center font-display text-3xl font-black leading-tight text-white sm:text-5xl">
            Escolha só o que você precisa.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-white/65">
            Não quer um plano fechado? Escolha os serviços avulsos por
            categoria e monte do seu jeito.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100} className="h-full">
              <article className="service-card flex h-full flex-col rounded-3xl border border-white/10 bg-smoke/80 p-7">
                <service.icon className="h-9 w-9 text-gold" strokeWidth={1.6} />
                <h3 className="mt-5 font-display text-xl font-extrabold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 leading-relaxed text-white/65">{service.text}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-gold-light hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4" />
                  Solicitar
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="sobre" className="scroll-mt-24 bg-ink px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto w-fit">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-3xl bg-gold/20 blur-3xl"
            />
            <img
              src="/img/logo-nova-realeza.webp"
              alt="Logo Nova Realeza Produções"
              className="relative w-full max-w-sm rounded-2xl ring-1 ring-gold/50"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            Sobre
          </p>
          <h2 className="mt-3 font-display text-3xl font-black leading-tight text-white sm:text-5xl">
            A realeza é o som. O resto é trabalho.
          </h2>
          <p className="mt-5 leading-relaxed text-white/70">
            A Nova Realeza é uma produtora de São Paulo. Aqui o artista encontra
            beat, mix, capa, motion e distribuição no mesmo lugar — do primeiro
            rascunho até o lançamento em todas as plataformas.
          </p>
          <p className="mt-4 leading-relaxed text-white/70">
            O Pack 120 Beats é o ponto de partida: 120 beats de trap em WAV,
            100% royalty free, prontos pra gravar e lançar sem depender de beat
            do YouTube.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-2 text-sm font-semibold text-gold-light">
            +120 artistas já lançando com o pack
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  const contacts = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      text: "Chama direto pra fechar pack ou serviço.",
      href: WHATSAPP_URL,
      cta: "Chamar no WhatsApp",
    },
    {
      icon: Instagram,
      title: "Instagram",
      text: "@novarealezaprods — prévias, lançamentos e bastidores.",
      href: INSTAGRAM_URL,
      cta: "Seguir no Instagram",
    },
    {
      icon: Mail,
      title: "E-mail",
      text: EMAIL,
      href: `mailto:${EMAIL}`,
      cta: "Enviar e-mail",
    },
  ];

  return (
    <section id="contato" className="scroll-mt-24 bg-coal px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center font-display text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
            Contato
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-center font-display text-3xl font-black leading-tight text-white sm:text-5xl">
            Bora gravar?
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-6">
          {contacts.map((contact, i) => (
            <Reveal key={contact.title} delay={i * 100}>
              <a
                href={contact.href}
                target={contact.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="service-card block h-full rounded-3xl border border-white/10 bg-smoke/80 p-7"
              >
                <contact.icon className="h-8 w-8 text-gold" strokeWidth={1.6} />
                <h3 className="mt-5 font-display text-xl font-extrabold text-white">
                  {contact.title}
                </h3>
                <p className="mt-2 break-words leading-relaxed text-white/65">
                  {contact.text}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-gold-light">
                  {contact.cta} →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <a href="#topo" className="flex items-center gap-2.5">
          <img
            src="/img/logo-nova-realeza.webp"
            alt="Nova Realeza Produções"
            className="h-11 w-auto"
          />
        </a>

        <nav aria-label="Links do rodapé">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm text-white/60 hover:text-gold-light">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={PACK_URL} className="text-sm text-white/60 hover:text-gold-light">
                Pack 120 Beats
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/50">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-gold-light">
            WhatsApp
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-gold-light">
            Instagram
          </a>
          <a href={`mailto:${EMAIL}`} className="hover:text-gold-light">
            {EMAIL}
          </a>
        </div>

        <p className="text-xs leading-relaxed text-white/40">
          Nova Realeza Produtora • CNPJ 51.800.800/0001-28 • São Paulo, SP
          <br />© 2026 Nova Realeza. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-body text-white antialiased">
      <Nav />
      <main>
        <Hero />
        <PackSection />
        <PlansSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
