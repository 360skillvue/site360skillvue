import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight, UserCog, Sparkles, User, Building2, Stethoscope, Smartphone, Video, ClipboardCheck } from 'lucide-react';
import { useLocalizedNavigate as useNavigate } from '../i18n/Link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageMeta from '../components/PageMeta';
import AccesGratuitEvaluateur, { allerAccesGratuit } from '../components/AccesGratuitEvaluateur';
import { useLanguage, type Lang } from '../i18n';

const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children, delay = 0, className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-32px' }}
    transition={{ duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

type Plan = {
  name: string;
  price: string;
  sub: string;
  badge: string;
  items: string[];
  cta: string;
};

const PlanCard: React.FC<{ plan: Plan; featured?: boolean }> = ({ plan, featured = false }) => (
  <motion.div
    whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
    transition={{ duration: 0.25 }}
    className={`rounded-2xl p-7 h-full flex flex-col relative ${
      featured ? 'bg-scanup-navy text-white' : 'bg-white border border-black/[0.07] shadow-sm'
    }`}
  >
    {plan.badge && (
      <div className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold px-3 py-1 rounded-full tracking-wide whitespace-nowrap ${
        featured ? 'bg-scanup-turquoise text-scanup-navy' : 'bg-scanup-blue text-white'
      }`}>
        {plan.badge}
      </div>
    )}
    <div className={`text-[11px] font-semibold uppercase tracking-widest mb-3 ${featured ? 'text-scanup-turquoise' : 'text-scanup-blue'}`}>
      {plan.name}
    </div>
    <div className={`text-[28px] font-bold tracking-tight leading-none mb-1 ${featured ? 'text-white' : 'text-scanup-navy'}`}>
      {plan.price}
    </div>
    <div className={`text-[12px] leading-snug mb-6 ${featured ? 'text-white/40' : 'text-scanup-graytext'}`}>
      {plan.sub}
    </div>
    <ul className="space-y-2.5 flex-grow">
      {plan.items.map((item, j) => (
        <li key={j} className={`flex items-start gap-2 text-[13px] leading-snug ${featured ? 'text-white/70' : 'text-scanup-graytext'}`}>
          <Check size={11} className={`flex-shrink-0 mt-1 ${featured ? 'text-scanup-turquoise' : 'text-scanup-blue'}`} />
          {item}
        </li>
      ))}
    </ul>
  </motion.div>
);


/** Les deux façons d'essayer ScanUp, présentées côte à côte. */
type EssaiTexts = {
  head: string; sub: string;
  t1: string; h1: string; d1: string; c1: string;
  t2: string; h2: string; d2: string; c2: string;
  t3: string; h3: string; d3: string; c3: string;
};
const ESSAIS: Record<Lang, EssaiTexts> = {
  fr: { head: "Trois façons d'essayer, gratuitement", sub: 'Sans carte bancaire, sans engagement.',
    t1: 'Immédiat · 10 minutes', h1: 'Essayer comme un salarié',
    d1: 'Vivez le parcours d\'un salarié : choisissez votre métier, répondez au questionnaire, enregistrez un témoignage audio et filmez une situation de travail. Vous recevez votre lien par e-mail.',
    c1: 'Tester ScanUp gratuitement',
    t2: 'Entreprises · accompagné', h2: 'Un espace d\'essai à votre nom',
    d2: 'Une visio pour cerner vos besoins, puis nous vous ouvrons un espace personnalisé, avec des modules adaptés à vos métiers. Vous y invitez 5 salariés testeurs, nos experts analysent leurs dépistages et vous suivez les résultats en tant que responsable de projet.',
    c2: 'Réserver une visio',
    t3: 'SPSTI, cabinets, assureurs · gratuit', h3: 'Un accès évaluateur à votre nom',
    d3: 'Vous réalisez vous-même les analyses, comme évaluateur : 5 salariés dépistés par mois et 11 modules prêts à l\'emploi (10 TMS et 1 RPS). Sans limite de durée pour toute demande faite jusqu\'au 31 janvier 2027 inclus, puis accès gratuit pendant 1 mois.',
    c3: 'Demander mon accès évaluateur' },
  en: { head: 'Three ways to try ScanUp, for free', sub: 'No credit card, no commitment.',
    t1: 'Instant · 10 minutes', h1: 'Try it as an employee',
    d1: 'Go through the employee journey: choose your job, answer the questionnaire, record an audio testimony and film a work situation. You receive your link by email.',
    c1: 'Try ScanUp for free',
    t2: 'Companies · with our support', h2: 'A trial space in your name',
    d2: 'A video call to understand your needs, then we open a personalised space with modules suited to your jobs. You invite 5 test employees, our experts analyse their screenings and you follow the results as project lead.',
    c2: 'Book a video call',
    t3: 'Health services, consultancies, insurers · free', h3: 'An evaluator access in your name',
    d3: 'You carry out the analyses yourself, as evaluator: 5 employees screened per month and 11 ready-to-use modules (10 MSD and 1 psychosocial risks). No time limit for any request made up to and including 31 January 2027, then free access for 1 month.',
    c3: 'Request my evaluator access' },
  de: { head: 'Drei Wege, ScanUp kostenlos zu testen', sub: 'Ohne Kreditkarte, ohne Verpflichtung.',
    t1: 'Sofort · 10 Minuten', h1: 'Als Mitarbeitende testen',
    d1: 'Durchlaufen Sie den Ablauf der Mitarbeitenden: Beruf wählen, Fragebogen ausfüllen, Audio-Statement aufnehmen und eine Arbeitssituation filmen. Den Link erhalten Sie per E-Mail.',
    c1: 'ScanUp kostenlos testen',
    t2: 'Unternehmen · begleitet', h2: 'Ein Testbereich auf Ihren Namen',
    d2: 'Ein Videogespräch zu Ihrem Bedarf, dann richten wir Ihnen einen persönlichen Bereich mit passenden Modulen ein. Sie laden 5 Test-Mitarbeitende ein, unsere Experten werten ihre Screenings aus und Sie verfolgen die Ergebnisse als Projektverantwortliche.',
    c2: 'Videogespräch buchen',
    t3: 'Arbeitsmedizinische Dienste, Beratungen, Versicherer · kostenlos', h3: 'Ein Bewertungszugang auf Ihren Namen',
    d3: 'Sie führen die Auswertungen selbst durch, als bewertende Person: 5 gescreente Mitarbeitende pro Monat und 11 einsatzbereite Module (10 zu MSE, 1 zu psychosozialen Risiken). Zeitlich unbegrenzt für jede Anfrage bis einschließlich 31. Januar 2027, danach 1 Monat kostenloser Zugang.',
    c3: 'Bewertungszugang anfragen' },
  it: { head: 'Tre modi per provare ScanUp, gratis', sub: 'Senza carta di credito, senza impegno.',
    t1: 'Subito · 10 minuti', h1: 'Provare come un collaboratore',
    d1: 'Vivete il percorso di un collaboratore: scegliete il mestiere, rispondete al questionario, registrate una testimonianza audio e filmate una situazione di lavoro. Ricevete il link per e-mail.',
    c1: 'Prova ScanUp gratis',
    t2: 'Aziende · accompagnati', h2: 'Uno spazio di prova a vostro nome',
    d2: 'Una videochiamata per capire le vostre esigenze, poi vi apriamo uno spazio personalizzato con moduli adatti ai vostri mestieri. Invitate 5 collaboratori tester, i nostri esperti analizzano i loro screening e seguite i risultati come responsabili di progetto.',
    c2: 'Prenota una videochiamata',
    t3: 'Servizi di medicina del lavoro, studi, assicuratori · gratuito', h3: 'Un accesso valutatore a vostro nome',
    d3: 'Realizzate voi stessi le analisi, come valutatori: 5 collaboratori sottoposti a screening al mese e 11 moduli pronti all\'uso (10 DMS e 1 rischi psicosociali). Senza limiti di durata per ogni richiesta fatta entro il 31 gennaio 2027 incluso, poi accesso gratuito per 1 mese.',
    c3: 'Richiedi il mio accesso valutatore' },
  es: { head: 'Tres formas de probar ScanUp, gratis', sub: 'Sin tarjeta bancaria, sin compromiso.',
    t1: 'Inmediato · 10 minutos', h1: 'Probar como un empleado',
    d1: 'Viva el recorrido de un empleado: elija su oficio, responda al cuestionario, grabe un testimonio de audio y grabe una situación de trabajo. Recibe su enlace por correo.',
    c1: 'Probar ScanUp gratis',
    t2: 'Empresas · acompañado', h2: 'Un espacio de prueba a su nombre',
    d2: 'Una videollamada para entender sus necesidades y, después, le abrimos un espacio personalizado con módulos adaptados a sus oficios. Invita a 5 empleados de prueba, nuestros expertos analizan sus cribados y usted sigue los resultados como responsable de proyecto.',
    c2: 'Reservar una videollamada',
    t3: 'Servicios de salud laboral, consultoras, aseguradoras · gratis', h3: 'Un acceso de evaluador a su nombre',
    d3: 'Usted mismo realiza los análisis, como evaluador: 5 empleados cribados al mes y 11 módulos listos para usar (10 TME y 1 riesgos psicosociales). Sin límite de duración para toda solicitud hecha hasta el 31 de enero de 2027 incluido, después acceso gratuito durante 1 mes.',
    c3: 'Solicitar mi acceso de evaluador' },
  pt: { head: 'Três formas de experimentar a ScanUp, grátis', sub: 'Sem cartão bancário, sem compromisso.',
    t1: 'Imediato · 10 minutos', h1: 'Experimentar como um colaborador',
    d1: 'Viva o percurso de um colaborador: escolha a profissão, responda ao questionário, grave um testemunho áudio e filme uma situação de trabalho. Recebe o link por e-mail.',
    c1: 'Testar a ScanUp grátis',
    t2: 'Empresas · acompanhado', h2: 'Um espaço de teste em seu nome',
    d2: 'Uma videochamada para perceber as suas necessidades e, depois, abrimos um espaço personalizado com módulos adaptados às suas profissões. Convida 5 colaboradores de teste, os nossos especialistas analisam os seus rastreios e acompanha os resultados como responsável de projeto.',
    c2: 'Marcar uma videochamada',
    t3: 'Serviços de saúde no trabalho, consultoras, seguradoras · gratuito', h3: 'Um acesso de avaliador em seu nome',
    d3: 'Realiza as análises por si próprio, como avaliador: 5 colaboradores rastreados por mês e 11 módulos prontos a usar (10 LME e 1 riscos psicossociais). Sem limite de duração para qualquer pedido feito até 31 de janeiro de 2027, inclusive, depois acesso gratuito durante 1 mês.',
    c3: 'Pedir o meu acesso de avaliador' },
};

export default function TarifsPage() {
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const tr = t.tarifs;
  const es = ESSAIS[lang] ?? ESSAIS.fr;
  const goEssai = () => navigate('/essai-gratuit');
  const goVisio = () => navigate('/aide-support?sujet=test#contact');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const goContact = () => navigate('/aide-support');

  const TrialBanner = (
    <div className="rounded-2xl bg-gradient-to-br from-scanup-blue/[0.06] to-scanup-turquoise/[0.12] border border-scanup-blue/15 p-5 md:p-7">
      <div className="flex items-center gap-3 mb-5">
        <span className="w-10 h-10 rounded-full bg-scanup-blue/10 text-scanup-blue flex items-center justify-center flex-shrink-0"><Sparkles size={18} /></span>
        <div>
          <div className="text-[17px] font-bold text-scanup-navy">{es.head}</div>
          <p className="text-[13px] text-scanup-graytext">{es.sub}</p>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { Icon: Smartphone, tag: es.t1, title: es.h1, desc: es.d1, cta: es.c1, go: goEssai, primary: true },
          { Icon: Video, tag: es.t2, title: es.h2, desc: es.d2, cta: es.c2, go: goVisio, primary: false },
          { Icon: ClipboardCheck, tag: es.t3, title: es.h3, desc: es.d3, cta: es.c3, go: allerAccesGratuit, primary: false },
        ].map(({ Icon, tag, title, desc, cta, go, primary }) => (
          <div key={title} className="flex flex-col rounded-xl bg-white border border-black/[0.06] p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-9 h-9 rounded-lg bg-scanup-blue/10 text-scanup-blue flex items-center justify-center flex-shrink-0"><Icon size={17} /></span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-scanup-blue">{tag}</span>
            </div>
            <div className="text-[16px] font-bold text-scanup-navy mb-1.5">{title}</div>
            <p className="text-[13px] text-scanup-graytext leading-relaxed flex-grow">{desc}</p>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={go}
              className={`mt-4 self-start py-2.5 px-5 rounded-xl font-bold text-[13px] inline-flex items-center gap-2 transition-all ${primary ? 'bg-scanup-blue text-white hover:brightness-110' : 'border border-scanup-blue/30 text-scanup-blue hover:bg-scanup-blue/5'}`}
            >
              {cta} <ArrowRight size={13} />
            </motion.button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen font-sans text-scanup-navy bg-white flex flex-col">
      <PageMeta
        title={t.meta.tarifs.title}
        description={t.meta.tarifs.description}
        path="/tarifs"
        ogImage="https://360skillvue.com/og-tarifs.png"
      />
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-10 px-6 text-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]"
            style={{ background: 'radial-gradient(ellipse at center top, rgba(0,104,255,0.07) 0%, transparent 65%)' }} />
        </div>
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="inline-flex items-center gap-2 border border-scanup-blue/20 bg-scanup-blue/5 text-scanup-blue text-[12px] font-semibold px-4 py-1.5 rounded-full mb-8 tracking-wide uppercase">
              {tr.badge}
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-[28px] sm:text-[40px] md:text-[52px] font-bold tracking-[-0.02em] leading-[1.1] mb-5">
              {tr.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-scanup-blue to-scanup-turquoise">
                {tr.titleHighlight}
              </span>
            </h1>
          </Reveal>
          {tr.subtitle && (
            <Reveal delay={0.1}>
              <p className="text-[17px] text-scanup-graytext leading-relaxed max-w-xl mx-auto mb-8">{tr.subtitle}</p>
            </Reveal>
          )}
          <Reveal delay={0.15} className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={goEssai}
              className="bg-scanup-blue text-white px-8 py-3.5 rounded-full font-bold text-[15px] hover:brightness-110 transition-all shadow-lg shadow-scanup-blue/25 inline-flex items-center gap-2"
            >
              {es.c1} <ArrowRight size={15} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={goVisio}
              className="text-scanup-navy px-8 py-3.5 rounded-full font-bold text-[15px] border border-black/10 hover:border-scanup-blue hover:text-scanup-blue transition-all inline-flex items-center gap-2"
            >
              {es.c2} <ArrowRight size={15} />
            </motion.button>
          </Reveal>
        </div>
      </section>

      {/* ── TMS et RPS : trois usages des données ───────────── */}
      <section className="px-4 sm:px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-12">
            <h2 className="text-[26px] sm:text-[32px] font-bold tracking-tight mb-2">{tr.step1Title}</h2>
            <p className="text-[15px] text-scanup-graytext max-w-2xl mx-auto">{tr.step2Title}</p>
          </Reveal>
          {([tr.both] as const).map((risk, r) => {
            const uses = [
              { label: tr.step1Label, sub: tr.step1Subtitle },
              { label: tr.step2Label, sub: tr.step2Subtitle },
              { label: tr.step3Label, sub: tr.step3Subtitle },
            ];
            const useIcons = [User, Building2, Stethoscope];
            const UseHead = ({ u, n }: { u: { label: string; sub: string }; n: number }) => {
              const Icon = useIcons[n];
              return (
                <div className="mb-5 lg:min-h-[132px] pt-4 border-t-[3px] border-scanup-blue">
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-10 h-10 rounded-full bg-scanup-blue/10 text-scanup-blue flex items-center justify-center">
                      <Icon size={20} />
                    </span>
                    <div className="text-[20px] sm:text-[22px] font-bold text-scanup-navy tracking-tight leading-tight">{u.label}</div>
                  </div>
                  <div className="text-[14px] text-scanup-graytext leading-snug mt-2">{u.sub}</div>
                </div>
              );
            };
            return (
              <div key={r} className="mb-16 last:mb-10">
                <Reveal className="mb-6 pb-4 border-b border-black/[0.08]">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <div className="text-[24px] font-bold text-scanup-navy tracking-tight">{risk.title}</div>
                    <div className="text-[14px] text-scanup-graytext">{risk.subtitle}</div>
                  </div>
                  <div className="text-[13px] text-scanup-navy/80 mt-1">{risk.collect}</div>
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8">
                  <div className="md:col-span-2 lg:col-span-4 flex flex-col">
                    <UseHead u={uses[0]} n={0} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-grow">
                      {risk.plans.map((plan, i) => (
                        <Reveal key={i} delay={i * 0.07}>
                          <PlanCard plan={plan} featured={i === risk.plans.length - 1} />
                        </Reveal>
                      ))}
                    </div>
                  </div>
                  {risk.options.map((opt, k) => (
                    <div key={k} className="lg:col-span-2 flex flex-col">
                      <UseHead u={uses[k + 1]} n={k + 1} />
                      <Reveal delay={0.14 + k * 0.07} className="flex-grow">
                        <div className="rounded-2xl p-7 h-full flex flex-col bg-white border border-black/[0.07] shadow-sm">
                          <div className="text-[11px] font-semibold uppercase tracking-widest mb-3 text-scanup-blue">{opt.name}</div>
                          <div className="text-[28px] font-bold tracking-tight leading-none mb-1 text-scanup-navy">{opt.price}</div>
                          <div className="text-[12px] leading-snug mb-6 text-scanup-graytext">{opt.sub}</div>
                          <p className="text-[13px] text-scanup-graytext leading-snug flex-grow">{opt.desc}</p>
                        </div>
                      </Reveal>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          <Reveal delay={0.15}>{TrialBanner}</Reveal>
        </div>
      </section>

      {/* ── Exemple chiffré ───────────────────────────────── */}
      <section className="py-16 px-4 sm:px-6 bg-[#f8f9fb]">
        <div className="max-w-5xl mx-auto">
          <Reveal delay={0.1}>
            <div className="max-w-3xl mx-auto rounded-2xl bg-white border border-black/[0.07] shadow-md overflow-hidden">
              <div className="px-6 py-4 bg-scanup-navy text-white text-[14px] font-semibold">{tr.exampleTitle}</div>
              <ul>
                {tr.exampleLines.map((line, i) => (
                  <li key={i} className="flex items-baseline justify-between gap-4 px-6 py-3 text-[13px] border-t border-black/[0.06] first:border-t-0">
                    <span className="text-scanup-graytext">{line.label}</span>
                    <span className="font-semibold text-scanup-navy whitespace-nowrap">{line.amount}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-baseline justify-between gap-4 px-6 py-4 border-t-2 border-black/10 bg-scanup-blue/[0.04]">
                <span className="font-bold text-scanup-navy text-[14px]">{tr.exampleTotalLabel}</span>
                <span className="font-bold text-scanup-blue text-[18px] whitespace-nowrap">{tr.exampleTotal}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Modules de formation sur mesure ─────────────────── */}
      <section className="pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="rounded-2xl bg-white border border-black/[0.07] shadow-md p-7 sm:p-10">
              <div className="text-[12px] font-semibold uppercase tracking-widest text-scanup-blue mb-2">{tr.trainingLabel}</div>
              <h2 className="text-[24px] sm:text-[30px] font-bold tracking-tight mb-3">{tr.trainingTitle}</h2>
              <p className="text-[15px] text-scanup-graytext leading-relaxed mb-6">{tr.trainingDesc}</p>
              <ul className="space-y-2.5 mb-8">
                {tr.trainingItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[14px] leading-snug text-scanup-graytext">
                    <Check size={13} className="flex-shrink-0 mt-1 text-scanup-blue" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="text-[24px] font-bold tracking-tight text-scanup-navy">{tr.trainingPrice}</div>
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={goContact}
                  className="sm:ml-auto py-3 px-6 rounded-xl font-bold text-[13px] bg-scanup-blue text-white hover:brightness-110 transition-all inline-flex items-center gap-2 self-start"
                >
                  {tr.trainingCta} <ArrowRight size={13} />
                </motion.button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Formule en autonomie ─────────────────────────────── */}
      <section className="px-4 sm:px-6 pb-16">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <button
              onClick={goContact}
              className="w-full flex items-start gap-3 text-left rounded-xl border border-black/[0.07] bg-[#f8f9fb] px-5 py-4 hover:border-scanup-blue/40 transition-colors"
            >
              <UserCog size={16} className="text-scanup-blue flex-shrink-0 mt-0.5" />
              <span className="text-[14px] leading-relaxed text-scanup-graytext">{tr.autonomyNote}</span>
              <ArrowRight size={14} className="text-scanup-blue flex-shrink-0 mt-1 ml-auto" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-[#f8f9fb]">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-12">
            <h2 className="text-[26px] sm:text-[36px] font-bold tracking-tight">{tr.faqTitle}</h2>
          </Reveal>
          <div className="border-t border-black/[0.06]">
            {tr.faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <div className="border-b border-black/[0.06]">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex items-center justify-between w-full text-left py-5 gap-6 group"
                  >
                    <span className="text-[15px] font-semibold group-hover:text-scanup-blue transition-colors">{faq.q}</span>
                    <motion.div animate={{ rotate: openFaq === i ? 45 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
                      <div className="w-6 h-6 rounded-full border border-black/15 flex items-center justify-center group-hover:border-scanup-blue group-hover:text-scanup-blue transition-colors text-[18px] leading-none font-light">+</div>
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="pb-5 text-[14px] text-scanup-graytext leading-relaxed">{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AccesGratuitEvaluateur page="/tarifs" />

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-scanup-navy relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-32 w-[400px] h-[400px] rounded-full border border-scanup-turquoise/10" />
          <div className="absolute -left-16 -bottom-16 w-[300px] h-[300px] rounded-full border border-scanup-blue/20" />
        </div>
        <Reveal className="max-w-2xl mx-auto text-center relative">
          <h2 className="text-[26px] sm:text-[38px] font-bold text-white mb-4 tracking-tight">{tr.ctaTitle}</h2>
          <p className="text-[16px] text-white/50 mb-8 leading-relaxed">{tr.ctaSubtitle}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={goContact}
              className="bg-scanup-turquoise text-scanup-navy px-8 py-3.5 rounded-full font-bold text-[15px] hover:brightness-105 transition-all shadow-lg shadow-scanup-turquoise/20 inline-flex items-center gap-2"
            >
              {tr.ctaStart} <ArrowRight size={15} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={goContact}
              className="text-white/70 px-8 py-3.5 rounded-full font-medium text-[15px] border border-white/20 hover:border-white/50 hover:text-white transition-all"
            >
              {tr.ctaDemo}
            </motion.button>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
