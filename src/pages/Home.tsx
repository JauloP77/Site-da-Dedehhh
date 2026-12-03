import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Camera,
  Clock,
  GraduationCap,
  Heart,
  Instagram,
  Lightbulb,
  Mail,
  Menu,
  MessageCircle,
  Monitor,
  Sparkles,
  Star,
  Target,
  Users,
  X,
} from "lucide-react";
import { site, whatsappLink } from "@/config/site";
import { Reveal, staggerChild, staggerParent } from "@/components/site/motion";
import { LeadForm, LEVELS, preEnrollmentSchema, trialSchema, type Field } from "@/components/site/LeadForm";

const NAV = [
  { id: "sobre", label: "Sobre mim" },
  { id: "aulas", label: "As aulas" },
  { id: "experimental", label: "Aula experimental" },
  { id: "pre-matricula", label: "Pré-matrícula" },
  { id: "contato", label: "Contato" },
];

export function HomePage() {
  return (
    <div className="overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Classes />
        <Trial />
        <PreEnrollment />
        <Contact />
      </main>
      <footer className="border-t pb-24 pt-10 text-center text-sm text-muted-foreground sm:py-10">
        <p>© {new Date().getFullYear()} {site.teacherName} · English Lessons</p>
        <p className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
          <Link to="/politica-de-privacidade" className="hover:text-foreground hover:underline transition max-sm:py-2">
            Política de Privacidade
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/termos-de-uso" className="hover:text-foreground hover:underline transition max-sm:py-2">
            Termos de Uso
          </Link>
        </p>
      </footer>
      <WhatsAppFloat />
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const spring = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  // Com "reduzir movimento" ativo, a barra acompanha a rolagem sem o efeito de mola
  const scaleX = reduceMotion ? scrollYProgress : spring;
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-ring"
    />
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // Fecha o menu ao ampliar a janela até a largura em que o menu completo aparece (lg = 1024px)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  // A tecla Esc fecha o menu e devolve o foco ao botão que o abriu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 motion-reduce:transition-none ${
        scrolled ? "border-b bg-background/75 py-3 backdrop-blur-xl" : "py-5"
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-2 font-display text-xl font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm text-primary-foreground">
            En
          </span>
          <span className="hidden sm:inline">English Lessons</span>
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className="group relative text-sm font-medium text-foreground/80 transition hover:text-foreground"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-ring transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="#experimental"
            className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lift sm:inline-flex"
          >
            Aula experimental
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(!open)}
            className="-m-0.5 rounded-full p-2.5 lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls={open ? "menu-mobile" : undefined}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <motion.nav
          id="menu-mobile"
          aria-label="Menu mobile"
          initial={reduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-5 mt-3 max-h-[calc(100vh_-_6.5rem)] overflow-y-auto overscroll-contain rounded-2xl border bg-card p-3 shadow-soft supports-[height:100svh]:max-h-[calc(100svh_-_6.5rem)] sm:mx-8 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  onClick={() => setOpen(false)}
                  href={`#${n.id}`}
                  className="block rounded-xl px-4 py-3 font-medium hover:bg-muted"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
    </header>
  );
}

function PhotoSlot({ className = "", lazy = false }: { className?: string; lazy?: boolean }) {
  return site.photoUrl ? (
    <img
      src={site.photoUrl}
      alt={`Foto de ${site.teacherName}`}
      className={`h-full w-full object-cover ${className}`}
      loading={lazy ? "lazy" : undefined}
      decoding={lazy ? "async" : undefined}
    />
  ) : (
    <div
      className={`placeholder-slot flex h-full w-full flex-col items-center justify-center gap-3 text-muted-foreground ${className}`}
    >
      <Camera className="h-10 w-10" />
      <span className="text-sm font-semibold">[FOTO DA PROFESSORA]</span>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const yDeco = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -160]);
  return (
    <section id="inicio" ref={ref} className="bg-hero relative min-h-screen pb-16 pt-28 sm:pb-20 sm:pt-40">
      <motion.div
        style={{ y: yDeco }}
        className="pointer-events-none absolute right-[8%] top-28 hidden font-display text-[9rem] italic leading-none text-sky/40 lg:block"
      >
        Aa
      </motion.div>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:gap-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-4 py-1.5 text-sm font-medium backdrop-blur">
              <Sparkles className="h-4 w-4 text-ring" /> Aulas particulares de inglês
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.08] sm:text-6xl sm:leading-[1.02] lg:text-7xl">
              Your English <em className="font-normal text-ring">journey</em> starts here!
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Aprenda inglês de forma leve, personalizada e no seu ritmo — com aulas pensadas para os seus objetivos.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#experimental"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-4 font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-1 hover:shadow-lift max-sm:text-center sm:px-7"
              >
                Agende sua aula experimental{" "}
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#pre-matricula"
                className="inline-flex items-center justify-center rounded-full border-2 border-primary px-5 py-4 font-semibold transition hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground max-sm:text-center sm:px-7"
              >
                Quero fazer minha pré-matrícula
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal dir="right" delay={0.2} className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm lg:max-w-md">
          <motion.div style={{ y }} className="relative">
            <div className="absolute -inset-2 -z-10 rotate-3 rounded-[2.5rem] bg-accent sm:-inset-4" />
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
              <PhotoSlot />
            </div>
            <motion.div
              animate={reduce ? {} : { y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute -bottom-6 -left-3 rounded-2xl border bg-card px-5 py-4 shadow-soft sm:-left-6"
            >
              <p className="font-display text-lg italic">"Let's talk!"</p>
              <p className="text-xs text-muted-foreground">{site.teacherName}</p>
            </motion.div>
            <motion.div
              animate={reduce ? {} : { y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 6 }}
              className="absolute -right-4 top-8 flex h-14 w-14 items-center justify-center rounded-full bg-sun shadow-soft"
            >
              <BookOpen className="h-6 w-6 text-foreground" />
            </motion.div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

function SectionHead({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <span className="text-sm font-bold uppercase tracking-[0.2em] text-ring">
        {kicker}
      </span>
      <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

function About() {
  const items = [
    { icon: GraduationCap, label: "Formação acadêmica", value: site.about.education },
    { icon: Briefcase, label: "Experiência profissional", value: site.about.experience },
    { icon: Award, label: "Certificações", value: site.about.certifications },
  ];
  return (
    <section id="sobre" className="py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal dir="left" className="relative max-lg:mx-auto max-lg:w-full max-lg:max-w-[18rem] sm:max-lg:max-w-sm">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft lg:max-w-lg">
            <PhotoSlot lazy />
          </div>
          <div className="absolute -right-2 bottom-10 hidden rounded-2xl bg-navy p-6 text-primary-foreground shadow-lift sm:block">
            <Heart className="mb-2 h-6 w-6 text-sun" />
            <p className="font-display text-lg italic">Paixão por ensinar</p>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-ring">Sobre mim</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Hi, I'm {site.teacherName}</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-muted-foreground">{site.about.story}</p>
          </Reveal>
          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-8 grid gap-4"
          >
            {items.map((i) => (
              <motion.li
                key={i.label}
                variants={staggerChild}
                className="flex gap-3 rounded-2xl border bg-card p-4 transition hover:-translate-y-1 hover:shadow-soft sm:gap-4 sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary">
                  <i.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{i.label}</p>
                  <p className="text-sm text-muted-foreground">{i.value}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
          <Reveal delay={0.2} className="mt-6 rounded-2xl bg-cream p-5 sm:p-6">
            <p className="flex items-center gap-2 font-semibold">
              <Lightbulb className="h-5 w-5 text-ring" /> Minha metodologia
            </p>
            <p className="mt-2 text-muted-foreground">{site.about.methodology}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Classes() {
  const cards = [
    { icon: Monitor, title: "Modalidade", value: site.classes.modality },
    { icon: Users, title: "Faixa etária", value: site.classes.ageRange },
    { icon: Star, title: "Níveis atendidos", value: site.classes.levels },
    { icon: Target, title: "Formato", value: site.classes.format },
    { icon: Sparkles, title: "Metodologia", value: site.classes.methodology },
    { icon: Clock, title: "Duração", value: site.classes.duration },
  ];
  return (
    <section id="aulas" className="relative bg-gradient-to-b from-[#FCE1EC] to-[#F7E8FA] py-16 text-foreground sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          kicker="Como funcionam"
          title="Aulas feitas para você"
          text="Cada detalhe pensado para que seu aprendizado seja leve, consistente e prazeroso."
        />
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map((c) => (
            <motion.div
              key={c.title}
              variants={staggerChild}
              className="group rounded-3xl border border-white/80 bg-white/75 p-6 shadow-soft backdrop-blur transition duration-500 hover:-translate-y-2 hover:bg-white/95 sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sun text-foreground transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                <c.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-muted-foreground">{c.value}</p>
            </motion.div>
          ))}
        </motion.div>
        <Reveal delay={0.2} className="mt-10 text-center sm:mt-14">
          <a
            href="#experimental"
            className="group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-4 font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-1 hover:shadow-lift sm:px-7"
          >
            Quero experimentar uma aula <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

const DAYS = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
const TIMES = ["Manhã (8h–12h)", "Tarde (12h–18h)", "Noite (18h–21h)"];

const trialFields: Field[] = [
  { name: "full_name", label: "Nome completo", required: true, full: true },
  { name: "age", label: "Idade", type: "number", required: true },
  { name: "whatsapp", label: "WhatsApp", type: "tel", required: true, placeholder: "(00) 00000-0000" },
  { name: "email", label: "E-mail", type: "email", required: true, full: true },
  { name: "level", label: "Nível atual de inglês", type: "select", options: LEVELS, required: true },
  { name: "goal", label: "Objetivo com o idioma", required: true, placeholder: "Viagem, trabalho, provas…" },
  { name: "preferred_day", label: "Melhor dia", type: "select", options: DAYS, required: true },
  { name: "preferred_time", label: "Melhor horário", type: "select", options: TIMES, required: true },
  { name: "notes", label: "Observações", type: "textarea" },
];

const preFields: Field[] = [
  { name: "full_name", label: "Nome completo", required: true },
  { name: "age", label: "Idade", type: "number", required: true },
  { name: "email", label: "E-mail", type: "email", required: true },
  { name: "whatsapp", label: "WhatsApp", type: "tel", required: true, placeholder: "(00) 00000-0000" },
  { name: "guardian_name", label: "Nome do responsável (se menor de idade)", full: true },
  { name: "level", label: "Qual é seu nível de inglês?", type: "select", options: LEVELS, required: true },
  {
    name: "modality",
    label: "Formato preferido (aulas 100% online)",
    type: "select",
    options: ["Online — Individual", "Online — Em dupla / pequeno grupo"],
    required: true,
  },
  { name: "goal", label: "Qual é seu principal objetivo ao aprender inglês?", required: true, full: true },
  {
    name: "availability",
    label: "Qual horário tem disponibilidade?",
    required: true,
    full: true,
    placeholder: "Ex.: terças e quintas à noite",
  },
  { name: "notes", label: "Observações", type: "textarea" },
];

function Trial() {
  return (
    <section id="experimental" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal dir="left">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-ring">Aula experimental</span>
          </Reveal>
          <Reveal dir="left" delay={0.1}>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Que tal experimentar uma aula?</h2>
          </Reveal>
          <Reveal dir="left" delay={0.2}>
            <p className="mt-5 text-lg text-muted-foreground">
              Conheça minha metodologia, descubra como funcionam as aulas e dê o primeiro passo na sua jornada com o
              inglês.
            </p>
          </Reveal>
          <Reveal dir="left" delay={0.3}>
            <ul className="mt-8 space-y-3">
              {["Conversa sobre seus objetivos", "Experiência real da metodologia", "Sem compromisso"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-ring" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal dir="right">
          <LeadForm
            table="trial_lessons"
            fields={trialFields}
            schema={trialSchema}
            submitLabel="Quero agendar minha aula experimental!"
            successTitle="Solicitação recebida!"
            successText="Em breve entrarei em contato para confirmar o dia e horário da sua aula experimental."
            whatsappMsg="Olá! Acabei de solicitar uma aula experimental pelo site."
          />
        </Reveal>
      </div>
    </section>
  );
}

function PreEnrollment() {
  return (
    <section id="pre-matricula" className="bg-cream py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHead
          kicker="Pré-matrícula"
          title="Comece sua jornada no inglês!"
          text="Preencha seus dados e entraremos em contato para conversar sobre as melhores opções de aulas para você."
        />
        <Reveal>
          <LeadForm
            table="pre_enrollments"
            fields={preFields}
            schema={preEnrollmentSchema}
            submitLabel="Enviar pré-matrícula"
            successTitle="Pré-matrícula enviada!"
            successText="Obrigada pelo interesse! Vou analisar suas informações e entrar em contato em breve."
            whatsappMsg="Olá! Acabei de enviar minha pré-matrícula pelo site."
          />
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    { icon: MessageCircle, label: "WhatsApp", value: "Enviar mensagem", href: whatsappLink() },
    { icon: Instagram, label: "Instagram", value: site.instagramHandle, href: site.instagram },
    { icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <section id="contato" className="py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="overflow-hidden rounded-[2.5rem] border border-white/80 bg-gradient-to-br from-[#FADCE8] via-[#FCE7F1] to-[#EFE2FA] px-5 py-12 text-center text-foreground shadow-lift sm:px-10 sm:py-16 lg:px-16">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-ring">Contato</span>
          <h2 className="mx-auto mt-3 max-w-2xl text-4xl font-semibold sm:text-5xl">
            Ready to start? Vamos conversar!
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Tire suas dúvidas, conte seus objetivos e descubra o plano ideal para você. Será um prazer te ajudar.
          </p>
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-12 grid gap-4 md:grid-cols-3"
          >
            {links.map((l) => (
              <motion.a
                key={l.label}
                variants={staggerChild}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-white/80 bg-white/75 p-6 shadow-soft transition hover:-translate-y-1 hover:bg-white/95"
              >
                <l.icon className="mx-auto h-7 w-7 text-ring transition group-hover:scale-110" />
                <p className="mt-3 font-semibold">{l.label}</p>
                <p className="text-sm text-muted-foreground max-lg:[overflow-wrap:anywhere] lg:truncate">{l.value}</p>
              </motion.a>
            ))}
          </motion.div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-navy px-8 py-4 font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
          >
            <MessageCircle className="h-5 w-5" /> Falar comigo agora
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function WhatsAppFloat() {
  return (
    <motion.a
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp opacity-30 motion-reduce:hidden" />
    </motion.a>
  );
}