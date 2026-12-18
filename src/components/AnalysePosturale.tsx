import React from 'react';
import { motion } from 'motion/react';
import { Activity, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { useLanguage, type Lang } from '../i18n';

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

/** Section « mesure objective des postures » (scores REBA et RULA). */
type PosturesTexts = {
  label: string; title: string; intro: string; listIntro: string; list: [string, string, string];
  complete: string; confTitle: string; conf: string; dpa: string;
  cap1: string; cap2: string; alt1: string; alt2: string;
};
const POSTURES: Record<Lang, PosturesTexts> = {
  fr: {
    label: 'Mesure objective des postures',
    title: 'Des scores REBA et RULA calculés automatiquement',
    intro: "Pour chaque vidéo de situation de travail, ScanUp mesure les angles articulaires (tronc, cou, bras, avant-bras, jambes) et calcule les scores REBA et RULA, les deux méthodes de référence des ergonomes, image par image.",
    listIntro: "L'ergonome dispose ainsi :",
    list: [
      "du score retenu et du niveau d'action correspondant (grilles officielles REBA et RULA) ;",
      "de la répartition du temps passé à chaque niveau de risque ;",
      "des épisodes de postures contraignantes (tronc fléchi, bras levé, cou fléchi) et de leur fréquence estimée par heure.",
    ],
    complete: "Il complète ce que la vidéo ne peut pas voir (charge manipulée, qualité de prise, torsion, répétitivité) et les scores se recalculent aussitôt. L'analyse reste une aide : c'est l'ergonome qui interprète et conclut.",
    confTitle: 'Confidentialité',
    conf: "Lorsque le salarié filme dans ScanUp, les mesures sont faites sur son propre appareil, sur l'image nette, avant le floutage. Le floutage est activé par défaut et peut être imposé par le module : la vidéo est alors floutée sur l'appareil avant l'envoi. Les données sont hébergées en France, chez un hébergeur certifié HDS, et l'analyse ne fait appel à aucun service extérieur.",
    dpa: 'Voir notre accord de traitement des données (DPA)',
    cap1: 'Scores retenus, évolution image par image et temps passé à chaque niveau de risque.',
    cap2: "Angles articulaires, postures contraignantes et éléments complétés par l'ergonome.",
    alt1: "Capture de ScanUp : analyse posturale REBA et RULA d'une vidéo de situation de travail",
    alt2: "Capture de ScanUp : tableau des angles et des postures contraignantes, et éléments à renseigner par l'ergonome",
  },
  en: {
    label: 'Objective posture measurement',
    title: 'REBA and RULA scores calculated automatically',
    intro: 'For each video of a work situation, ScanUp measures joint angles (trunk, neck, upper arms, forearms, legs) and calculates REBA and RULA scores, the two reference methods used by ergonomists, frame by frame.',
    listIntro: 'The ergonomist therefore has:',
    list: [
      'the score retained and the corresponding action level (official REBA and RULA grids);',
      'the breakdown of time spent at each risk level;',
      'episodes of awkward postures (bent trunk, raised arm, bent neck) and their estimated frequency per hour.',
    ],
    complete: 'They add what the video cannot show (load handled, grip quality, twisting, repetitiveness) and the scores are recalculated immediately. The analysis remains an aid: the ergonomist interprets and concludes.',
    confTitle: 'Confidentiality',
    conf: 'When employees film in ScanUp, measurements are taken on their own device, on the sharp image, before blurring. Blurring is on by default and can be made mandatory by the module: the video is then blurred on the device before it is sent. Data is hosted in France by an HDS-certified health data host, and the analysis uses no external service.',
    dpa: 'See our data processing agreement (DPA)',
    cap1: 'Scores retained, frame-by-frame trend and time spent at each risk level.',
    cap2: 'Joint angles, awkward postures and items added by the ergonomist.',
    alt1: 'ScanUp screenshot: REBA and RULA posture analysis of a work situation video',
    alt2: 'ScanUp screenshot: table of joint angles and awkward postures, and items completed by the ergonomist',
  },
  de: {
    label: 'Objektive Messung der Körperhaltungen',
    title: 'Automatisch berechnete REBA- und RULA-Werte',
    intro: 'Für jedes Video einer Arbeitssituation misst ScanUp die Gelenkwinkel (Rumpf, Nacken, Oberarme, Unterarme, Beine) und berechnet Bild für Bild die REBA- und RULA-Werte, die beiden Referenzmethoden der Ergonomie.',
    listIntro: 'Die Ergonomin oder der Ergonom erhält so:',
    list: [
      'den massgeblichen Wert und die entsprechende Handlungsstufe (offizielle REBA- und RULA-Raster);',
      'die Verteilung der Zeit auf die einzelnen Risikostufen;',
      'die Episoden belastender Haltungen (gebeugter Rumpf, angehobener Arm, gebeugter Nacken) und ihre geschätzte Häufigkeit pro Stunde.',
    ],
    complete: 'Sie ergänzen, was das Video nicht zeigen kann (gehandhabte Last, Griffqualität, Verdrehung, Wiederholungen), und die Werte werden sofort neu berechnet. Die Analyse bleibt eine Hilfe: Interpretation und Schlussfolgerung liegen bei der Fachperson.',
    confTitle: 'Vertraulichkeit',
    conf: 'Wenn Mitarbeitende in ScanUp filmen, erfolgen die Messungen auf ihrem eigenen Gerät, am scharfen Bild, vor der Unkenntlichmachung. Die Unkenntlichmachung ist standardmässig aktiviert und kann vom Modul vorgeschrieben werden: Das Video wird dann vor dem Versand auf dem Gerät unkenntlich gemacht. Die Daten werden in Frankreich bei einem HDS-zertifizierten Anbieter gehostet, und die Analyse nutzt keinen externen Dienst.',
    dpa: 'Unsere Auftragsverarbeitungsvereinbarung (DPA) ansehen',
    cap1: 'Massgebliche Werte, Verlauf Bild für Bild und Zeitanteil je Risikostufe.',
    cap2: 'Gelenkwinkel, belastende Haltungen und Ergänzungen durch die Fachperson.',
    alt1: 'ScanUp-Bildschirmfoto: REBA- und RULA-Haltungsanalyse eines Arbeitsvideos',
    alt2: 'ScanUp-Bildschirmfoto: Gelenkwinkel, belastende Haltungen und Ergänzungen der Fachperson',
  },
  it: {
    label: 'Misura oggettiva delle posture',
    title: 'Punteggi REBA e RULA calcolati automaticamente',
    intro: "Per ogni video di situazione di lavoro, ScanUp misura gli angoli articolari (tronco, collo, braccia, avambracci, gambe) e calcola i punteggi REBA e RULA, i due metodi di riferimento degli ergonomi, fotogramma per fotogramma.",
    listIntro: "L'ergonomo dispone così:",
    list: [
      "del punteggio considerato e del livello di azione corrispondente (griglie ufficiali REBA e RULA);",
      "della ripartizione del tempo trascorso a ciascun livello di rischio;",
      "degli episodi di posture incongrue (tronco flesso, braccio sollevato, collo flesso) e della loro frequenza stimata all'ora.",
    ],
    complete: "Completa ciò che il video non può mostrare (carico movimentato, qualità della presa, torsione, ripetitività) e i punteggi vengono ricalcolati subito. L'analisi resta un supporto: è l'ergonomo che interpreta e conclude.",
    confTitle: 'Riservatezza',
    conf: "Quando il collaboratore filma in ScanUp, le misure vengono effettuate sul suo dispositivo, sull'immagine nitida, prima della sfocatura. La sfocatura è attiva per impostazione predefinita e può essere imposta dal modulo: il video viene allora sfocato sul dispositivo prima dell'invio. I dati sono ospitati in Francia presso un hosting certificato HDS e l'analisi non ricorre ad alcun servizio esterno.",
    dpa: 'Vedi il nostro accordo sul trattamento dei dati (DPA)',
    cap1: 'Punteggi considerati, andamento fotogramma per fotogramma e tempo trascorso a ciascun livello di rischio.',
    cap2: "Angoli articolari, posture incongrue ed elementi completati dall'ergonomo.",
    alt1: 'Schermata di ScanUp: analisi posturale REBA e RULA di un video di situazione di lavoro',
    alt2: "Schermata di ScanUp: angoli articolari, posture incongrue ed elementi completati dall'ergonomo",
  },
  es: {
    label: 'Medición objetiva de las posturas',
    title: 'Puntuaciones REBA y RULA calculadas automáticamente',
    intro: 'Para cada vídeo de situación de trabajo, ScanUp mide los ángulos articulares (tronco, cuello, brazos, antebrazos, piernas) y calcula las puntuaciones REBA y RULA, los dos métodos de referencia de los ergónomos, fotograma a fotograma.',
    listIntro: 'El ergónomo dispone así:',
    list: [
      'de la puntuación retenida y del nivel de acción correspondiente (tablas oficiales REBA y RULA);',
      'del reparto del tiempo pasado en cada nivel de riesgo;',
      'de los episodios de posturas forzadas (tronco flexionado, brazo elevado, cuello flexionado) y de su frecuencia estimada por hora.',
    ],
    complete: 'Completa lo que el vídeo no puede mostrar (carga manipulada, calidad del agarre, torsión, repetitividad) y las puntuaciones se recalculan al instante. El análisis es una ayuda: es el ergónomo quien interpreta y concluye.',
    confTitle: 'Confidencialidad',
    conf: 'Cuando el empleado graba en ScanUp, las mediciones se realizan en su propio dispositivo, sobre la imagen nítida, antes del difuminado. El difuminado está activado por defecto y el módulo puede imponerlo: el vídeo se difumina entonces en el dispositivo antes del envío. Los datos se alojan en Francia, en un proveedor certificado HDS, y el análisis no recurre a ningún servicio externo.',
    dpa: 'Ver nuestro acuerdo de tratamiento de datos (DPA)',
    cap1: 'Puntuaciones retenidas, evolución fotograma a fotograma y tiempo pasado en cada nivel de riesgo.',
    cap2: 'Ángulos articulares, posturas forzadas y elementos completados por el ergónomo.',
    alt1: 'Captura de ScanUp: análisis postural REBA y RULA de un vídeo de situación de trabajo',
    alt2: 'Captura de ScanUp: ángulos articulares, posturas forzadas y elementos completados por el ergónomo',
  },
  pt: {
    label: 'Medição objetiva das posturas',
    title: 'Pontuações REBA e RULA calculadas automaticamente',
    intro: 'Para cada vídeo de situação de trabalho, a ScanUp mede os ângulos articulares (tronco, pescoço, braços, antebraços, pernas) e calcula as pontuações REBA e RULA, os dois métodos de referência dos ergonomistas, imagem a imagem.',
    listIntro: 'O ergonomista dispõe assim:',
    list: [
      'da pontuação retida e do nível de ação correspondente (grelhas oficiais REBA e RULA);',
      'da repartição do tempo passado em cada nível de risco;',
      'dos episódios de posturas penosas (tronco fletido, braço levantado, pescoço fletido) e da sua frequência estimada por hora.',
    ],
    complete: 'Completa o que o vídeo não consegue mostrar (carga manipulada, qualidade da pega, torção, repetitividade) e as pontuações são recalculadas de imediato. A análise é uma ajuda: é o ergonomista quem interpreta e conclui.',
    confTitle: 'Confidencialidade',
    conf: 'Quando o colaborador filma na ScanUp, as medições são feitas no seu próprio aparelho, sobre a imagem nítida, antes da desfocagem. A desfocagem está ativada por defeito e pode ser imposta pelo módulo: o vídeo é então desfocado no aparelho antes do envio. Os dados são alojados em França, num alojamento certificado HDS, e a análise não recorre a nenhum serviço externo.',
    dpa: 'Ver o nosso acordo de tratamento de dados (DPA)',
    cap1: 'Pontuações retidas, evolução imagem a imagem e tempo passado em cada nível de risco.',
    cap2: 'Ângulos articulares, posturas penosas e elementos completados pelo ergonomista.',
    alt1: 'Captura da ScanUp: análise postural REBA e RULA de um vídeo de situação de trabalho',
    alt2: 'Captura da ScanUp: ângulos articulares, posturas penosas e elementos completados pelo ergonomista',
  },
};


/** Section partagée par les pages SPSTI et Cabinets de santé au travail. */
export default function AnalysePosturale({ className = 'bg-scanup-graylight' }: { className?: string }) {
  const { lang } = useLanguage();
  const pt = POSTURES[lang] ?? POSTURES.fr;
  return (
    <section className={`py-24 ${className}`}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1.4fr_1fr] gap-10 md:gap-14 items-start">
        <FadeIn>
          <div className="flex items-center gap-2 mb-4 text-scanup-blue">
            <Activity size={18} />
            <span className="text-[12px] uppercase tracking-widest font-semibold">{pt.label}</span>
          </div>
          <h2 className="text-[28px] md:text-[40px] font-bold mb-5 tracking-tight">{pt.title}</h2>
          <p className="text-[17px] text-scanup-graytext leading-relaxed mb-6">{pt.intro}</p>
          <p className="text-[16px] font-semibold text-scanup-navy mb-3">{pt.listIntro}</p>
          <ul className="space-y-3 mb-6">
            {pt.list.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[15px] text-scanup-graytext leading-relaxed">
                <Check size={16} className="text-scanup-blue mt-1 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-[15px] text-scanup-graytext leading-relaxed">{pt.complete}</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="rounded-[20px] bg-white border border-black/[0.06] p-7 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-xl bg-scanup-blue/10 text-scanup-blue flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={20} />
              </span>
              <h3 className="text-[18px] font-bold text-scanup-navy">{pt.confTitle}</h3>
            </div>
            <p className="text-[15px] text-scanup-graytext leading-relaxed mb-6">{pt.conf}</p>
            <a href="https://scanup.360skillvue.com/dpa" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-scanup-blue hover:underline">
              {pt.dpa} <ArrowRight size={15} />
            </a>
          </div>
        </FadeIn>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-12 grid md:grid-cols-2 gap-6">
        {[
          { src: '/scanup-reba-rula-scores.webp', w: 1400, h: 935, alt: pt.alt1, cap: pt.cap1 },
          { src: '/scanup-reba-rula-angles.webp', w: 1400, h: 780, alt: pt.alt2, cap: pt.cap2 },
        ].map((im, i) => (
          <FadeIn key={im.src} delay={i * 0.08}>
            <figure className="rounded-[20px] bg-white border border-black/[0.06] p-3 shadow-[0_14px_34px_-20px_rgba(28,36,75,0.25)]">
              <a href={im.src} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
                <img src={im.src} width={im.w} height={im.h} alt={im.alt} loading="lazy" decoding="async" className="w-full h-auto rounded-xl" />
              </a>
              <figcaption className="px-2 pt-3 pb-1 text-[13px] text-scanup-graytext leading-relaxed">{im.cap}</figcaption>
            </figure>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
