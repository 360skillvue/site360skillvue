import React from 'react';
import { motion } from 'motion/react';
import { Inbox, Plus, MapPin, Check, AlertTriangle } from 'lucide-react';
import { useLanguage, type Lang } from '../i18n';

/**
 * « ScanUp et l'ergonome : ce que permet l'évaluation à distance ».
 * Section partagée par les pages SPSTI et Cabinets de santé au travail.
 */
type Bloc = { title: string; items: string[] };
type Restitution = { title: string; text: string; alt: string };
type Texts = { label: string; title: string; recoit: Bloc; apporte: Bloc; visite: Bloc; resumeTitle: string; resume: string; restitution: Restitution };

const TEXTS: Record<Lang, Texts> = {
  fr: {
    label: 'Évaluation à distance',
    title: "ScanUp et l'ergonome : ce que permet l'évaluation à distance",
    recoit: { title: "Ce que l'ergonome reçoit avec ScanUp", items: [
      'Les réponses du salarié au questionnaire : douleurs, ancienneté, horaires, pauses, ressenti.',
      'La vidéo du geste de travail, floutée pour protéger la vie privée.',
      "Les angles de posture (tronc, cou, bras, coude, genou), mesurés image par image sur le téléphone ou l'ordinateur du salarié avant le floutage.",
      "Les scores REBA et RULA calculés automatiquement, que l'ergonome confirme ou corrige.",
      'La cadence du geste, estimée sur la vidéo et déclarée par le salarié.',
      "La charge portée et la durée d'exposition par jour, déclarées par le salarié.",
    ] },
    apporte: { title: "Ce que ScanUp apporte en plus d'une visite", items: [
      "Des angles mesurés de façon objective, plus précis qu'une estimation à l'œil.",
      'Des gestes plus naturels : le salarié se filme sans être observé.',
      'Beaucoup plus de salariés évalués, avec les mêmes questions pour tous, ce qui permet de comparer les postes, les métiers et les sites.',
    ] },
    visite: { title: 'Ce que seule une visite sur place permet', items: [
      'Voir le poste en trois dimensions : torsions, inclinaisons sur le côté et poignets restent difficiles à juger sur une vidéo filmée avec une seule caméra.',
      'Observer toute la journée : la vidéo montre environ une minute de travail, pas les tâches rares ni la fatigue de fin de poste.',
      'Mesurer le poste : hauteurs, distances, poids réel des pièces, force exercée sur un outil.',
      "Ressentir l'environnement : froid, bruit, vibrations, état du sol.",
      "Voir l'écart entre la consigne et le travail réel, et en parler sur le moment avec le salarié et l'équipe.",
    ] },
    resumeTitle: 'En résumé',
    resume: "ScanUp permet d'évaluer rapidement un grand nombre de salariés, avec des mesures objectives. L'ergonome peut ainsi repérer les postes à risque, puis réserver ses visites aux situations qui demandent une analyse sur place.",
    restitution: { title: "Quand le distanciel ne suffit pas ou n'est pas possible", text: "L'ergonome restitue le dossier au médecin du travail avec une note motivée. Le dossier apparaît en tête de sa liste, signalé « Restitué pour décision » : la décision lui revient, par exemple une visite sur place.", alt: "Espace du médecin du travail dans ScanUp : un dossier signalé « Restitué pour décision » en tête de la liste des rapports individuels" },
  },
  en: {
    label: 'Remote assessment',
    title: 'ScanUp and the ergonomist: what remote assessment makes possible',
    recoit: { title: 'What the ergonomist receives with ScanUp', items: [
      "The employee's questionnaire answers: pain, length of service, working hours, breaks, how they feel.",
      'The video of the work movement, blurred to protect privacy.',
      "Posture angles (trunk, neck, arm, elbow, knee), measured frame by frame on the employee's phone or computer before blurring.",
      'REBA and RULA scores calculated automatically, which the ergonomist confirms or corrects.',
      'The pace of the movement, estimated from the video and reported by the employee.',
      'The load carried and the daily exposure time, reported by the employee.',
    ] },
    apporte: { title: 'What ScanUp adds to a site visit', items: [
      'Angles measured objectively, more precise than an estimate by eye.',
      'More natural movements: employees film themselves without being observed.',
      'Many more employees assessed, with the same questions for everyone, so that workstations, jobs and sites can be compared.',
    ] },
    visite: { title: 'What only a site visit allows', items: [
      'Seeing the workstation in three dimensions: twisting, side bending and wrists remain hard to judge on a video filmed with a single camera.',
      'Observing the whole day: the video shows about one minute of work, not rare tasks or end-of-shift fatigue.',
      'Measuring the workstation: heights, distances, actual weight of parts, force applied to a tool.',
      'Feeling the environment: cold, noise, vibration, floor condition.',
      'Seeing the gap between instructions and real work, and discussing it on the spot with the employee and the team.',
    ] },
    resumeTitle: 'In short',
    resume: 'ScanUp makes it possible to assess a large number of employees quickly, with objective measurements. The ergonomist can identify the workstations at risk, then keep site visits for the situations that require on-site analysis.',
    restitution: { title: "When remote assessment is not enough or not possible", text: "The ergonomist returns the file to the occupational physician with a reasoned note. The file appears at the top of their list, flagged “Returned for decision”: the decision is theirs, for example a site visit.", alt: "Occupational physician's space in ScanUp: a file flagged “Returned for decision” at the top of the list of individual reports" },
  },
  de: {
    label: 'Beurteilung aus der Ferne',
    title: 'ScanUp und die Ergonomie: was die Beurteilung aus der Ferne ermöglicht',
    recoit: { title: 'Was die Ergonomin oder der Ergonom mit ScanUp erhält', items: [
      'Die Antworten der Mitarbeitenden im Fragebogen: Schmerzen, Dienstalter, Arbeitszeiten, Pausen, Befinden.',
      'Das Video des Arbeitsablaufs, zum Schutz der Privatsphäre unkenntlich gemacht.',
      'Die Haltungswinkel (Rumpf, Nacken, Arm, Ellbogen, Knie), Bild für Bild auf dem Telefon oder Computer der Mitarbeitenden vor der Unkenntlichmachung gemessen.',
      'Die automatisch berechneten REBA- und RULA-Werte, die die Fachperson bestätigt oder korrigiert.',
      'Die Taktung der Bewegung, aus dem Video geschätzt und von den Mitarbeitenden angegeben.',
      'Die getragene Last und die tägliche Expositionsdauer, von den Mitarbeitenden angegeben.',
    ] },
    apporte: { title: 'Was ScanUp zusätzlich zu einem Besuch bietet', items: [
      'Objektiv gemessene Winkel, genauer als eine Schätzung nach Augenmass.',
      'Natürlichere Bewegungen: Die Mitarbeitenden filmen sich, ohne beobachtet zu werden.',
      'Deutlich mehr beurteilte Mitarbeitende, mit denselben Fragen für alle, sodass Arbeitsplätze, Berufe und Standorte vergleichbar werden.',
    ] },
    visite: { title: 'Was nur ein Besuch vor Ort ermöglicht', items: [
      'Den Arbeitsplatz dreidimensional sehen: Verdrehungen, seitliche Neigungen und Handgelenke sind auf einem mit einer einzigen Kamera gefilmten Video schwer zu beurteilen.',
      'Den ganzen Tag beobachten: Das Video zeigt etwa eine Minute Arbeit, weder seltene Tätigkeiten noch die Ermüdung am Schichtende.',
      'Den Arbeitsplatz vermessen: Höhen, Abstände, tatsächliches Gewicht der Teile, Kraft auf ein Werkzeug.',
      'Die Umgebung erfassen: Kälte, Lärm, Vibrationen, Zustand des Bodens.',
      'Die Abweichung zwischen Vorgabe und tatsächlicher Arbeit sehen und direkt mit den Mitarbeitenden und dem Team besprechen.',
    ] },
    resumeTitle: 'Zusammengefasst',
    resume: 'Mit ScanUp lassen sich viele Mitarbeitende schnell und mit objektiven Messungen beurteilen. Die Fachperson erkennt so die Arbeitsplätze mit Risiko und reserviert ihre Besuche für die Situationen, die eine Analyse vor Ort erfordern.',
    restitution: { title: "Wenn die Beurteilung aus der Ferne nicht ausreicht oder nicht möglich ist", text: "Die Fachperson gibt die Akte mit einer begründeten Notiz an die Betriebsärztin oder den Betriebsarzt zurück. Die Akte erscheint oben in der Liste, markiert als „Zur Entscheidung zurückgegeben“: Die Entscheidung liegt bei der Ärztin oder dem Arzt, zum Beispiel ein Besuch vor Ort.", alt: "Bereich der Betriebsärztin oder des Betriebsarztes in ScanUp: eine als „Zur Entscheidung zurückgegeben“ markierte Akte oben in der Liste der Einzelberichte" },
  },
  it: {
    label: 'Valutazione a distanza',
    title: "ScanUp e l'ergonomo: cosa permette la valutazione a distanza",
    recoit: { title: "Cosa riceve l'ergonomo con ScanUp", items: [
      'Le risposte del collaboratore al questionario: dolori, anzianità, orari, pause, vissuto.',
      'Il video del gesto lavorativo, sfocato per proteggere la privacy.',
      "Gli angoli posturali (tronco, collo, braccio, gomito, ginocchio), misurati fotogramma per fotogramma sul telefono o sul computer del collaboratore prima della sfocatura.",
      "I punteggi REBA e RULA calcolati automaticamente, che l'ergonomo conferma o corregge.",
      'La cadenza del gesto, stimata sul video e dichiarata dal collaboratore.',
      'Il carico sollevato e la durata di esposizione giornaliera, dichiarati dal collaboratore.',
    ] },
    apporte: { title: 'Cosa aggiunge ScanUp rispetto a una visita', items: [
      "Angoli misurati in modo oggettivo, più precisi di una stima a occhio.",
      'Gesti più naturali: il collaboratore si filma senza essere osservato.',
      'Molti più collaboratori valutati, con le stesse domande per tutti, il che permette di confrontare postazioni, mestieri e sedi.',
    ] },
    visite: { title: 'Cosa permette solo una visita sul posto', items: [
      'Vedere la postazione in tre dimensioni: torsioni, inclinazioni laterali e polsi restano difficili da valutare su un video girato con una sola telecamera.',
      "Osservare tutta la giornata: il video mostra circa un minuto di lavoro, non i compiti rari né la fatica di fine turno.",
      'Misurare la postazione: altezze, distanze, peso reale dei pezzi, forza esercitata su un utensile.',
      "Percepire l'ambiente: freddo, rumore, vibrazioni, stato del pavimento.",
      "Vedere lo scarto tra la consegna e il lavoro reale, e parlarne sul momento con il collaboratore e la squadra.",
    ] },
    resumeTitle: 'In sintesi',
    resume: "ScanUp permette di valutare rapidamente un gran numero di collaboratori, con misure oggettive. L'ergonomo può così individuare le postazioni a rischio e riservare le visite alle situazioni che richiedono un'analisi sul posto.",
    restitution: { title: "Quando la valutazione a distanza non basta o non è possibile", text: "L'ergonomo restituisce il fascicolo al medico del lavoro con una nota motivata. Il fascicolo compare in cima al suo elenco, segnalato «Restituito per decisione»: la decisione spetta al medico, per esempio una visita sul posto.", alt: "Spazio del medico del lavoro in ScanUp: un fascicolo segnalato «Restituito per decisione» in cima all'elenco dei report individuali" },
  },
  es: {
    label: 'Evaluación a distancia',
    title: 'ScanUp y el ergónomo: lo que permite la evaluación a distancia',
    recoit: { title: 'Lo que recibe el ergónomo con ScanUp', items: [
      'Las respuestas del empleado al cuestionario: dolores, antigüedad, horarios, pausas, vivencia.',
      'El vídeo del gesto de trabajo, difuminado para proteger la privacidad.',
      'Los ángulos posturales (tronco, cuello, brazo, codo, rodilla), medidos fotograma a fotograma en el teléfono o el ordenador del empleado antes del difuminado.',
      'Las puntuaciones REBA y RULA calculadas automáticamente, que el ergónomo confirma o corrige.',
      'La cadencia del gesto, estimada en el vídeo y declarada por el empleado.',
      'La carga manipulada y la duración de exposición diaria, declaradas por el empleado.',
    ] },
    apporte: { title: 'Lo que ScanUp aporta además de una visita', items: [
      'Ángulos medidos de forma objetiva, más precisos que una estimación a ojo.',
      'Gestos más naturales: el empleado se graba sin ser observado.',
      'Muchos más empleados evaluados, con las mismas preguntas para todos, lo que permite comparar puestos, oficios y centros.',
    ] },
    visite: { title: 'Lo que solo permite una visita in situ', items: [
      'Ver el puesto en tres dimensiones: torsiones, inclinaciones laterales y muñecas siguen siendo difíciles de valorar en un vídeo grabado con una sola cámara.',
      'Observar toda la jornada: el vídeo muestra alrededor de un minuto de trabajo, no las tareas poco frecuentes ni la fatiga de final de turno.',
      'Medir el puesto: alturas, distancias, peso real de las piezas, fuerza ejercida sobre una herramienta.',
      'Percibir el entorno: frío, ruido, vibraciones, estado del suelo.',
      'Ver la diferencia entre la consigna y el trabajo real, y hablarlo en el momento con el empleado y el equipo.',
    ] },
    resumeTitle: 'En resumen',
    resume: 'ScanUp permite evaluar rápidamente a un gran número de empleados, con mediciones objetivas. Así, el ergónomo puede detectar los puestos de riesgo y reservar sus visitas para las situaciones que requieren un análisis in situ.',
    restitution: { title: "Cuando la evaluación a distancia no basta o no es posible", text: "El ergónomo devuelve el expediente al médico del trabajo con una nota motivada. El expediente aparece al principio de su lista, señalado como «Devuelto para decisión»: la decisión le corresponde, por ejemplo una visita in situ.", alt: "Espacio del médico del trabajo en ScanUp: un expediente señalado como «Devuelto para decisión» al principio de la lista de informes individuales" },
  },
  pt: {
    label: 'Avaliação à distância',
    title: 'A ScanUp e o ergonomista: o que a avaliação à distância permite',
    recoit: { title: 'O que o ergonomista recebe com a ScanUp', items: [
      'As respostas do colaborador ao questionário: dores, antiguidade, horários, pausas, perceção.',
      'O vídeo do gesto de trabalho, desfocado para proteger a privacidade.',
      'Os ângulos posturais (tronco, pescoço, braço, cotovelo, joelho), medidos imagem a imagem no telemóvel ou no computador do colaborador antes da desfocagem.',
      'As pontuações REBA e RULA calculadas automaticamente, que o ergonomista confirma ou corrige.',
      'A cadência do gesto, estimada no vídeo e declarada pelo colaborador.',
      'A carga transportada e a duração de exposição diária, declaradas pelo colaborador.',
    ] },
    apporte: { title: 'O que a ScanUp acrescenta a uma visita', items: [
      'Ângulos medidos de forma objetiva, mais precisos do que uma estimativa a olho.',
      'Gestos mais naturais: o colaborador filma-se sem ser observado.',
      'Muitos mais colaboradores avaliados, com as mesmas perguntas para todos, o que permite comparar postos, profissões e locais.',
    ] },
    visite: { title: 'O que só uma visita no local permite', items: [
      'Ver o posto em três dimensões: torções, inclinações laterais e pulsos continuam difíceis de avaliar num vídeo filmado com uma única câmara.',
      'Observar o dia inteiro: o vídeo mostra cerca de um minuto de trabalho, não as tarefas raras nem o cansaço do fim do turno.',
      'Medir o posto: alturas, distâncias, peso real das peças, força exercida numa ferramenta.',
      'Sentir o ambiente: frio, ruído, vibrações, estado do piso.',
      'Ver a diferença entre a instrução e o trabalho real, e falar sobre isso no momento com o colaborador e a equipa.',
    ] },
    resumeTitle: 'Em resumo',
    resume: 'A ScanUp permite avaliar rapidamente um grande número de colaboradores, com medições objetivas. O ergonomista pode assim identificar os postos de risco e reservar as visitas para as situações que exigem uma análise no local.',
    restitution: { title: "Quando a avaliação à distância não basta ou não é possível", text: "O ergonomista devolve o processo ao médico do trabalho com uma nota fundamentada. O processo aparece no topo da sua lista, assinalado como «Devolvido para decisão»: a decisão cabe ao médico, por exemplo uma visita no local.", alt: "Espaço do médico do trabalho na ScanUp: um processo assinalado como «Devolvido para decisão» no topo da lista de relatórios individuais" },
  },
};

/**
 * Variante « Cabinets » de l'encadré de restitution (Laure, 09/12/2026) :
 * le dossier est restitué au professionnel qui suit le salarié pour le
 * client (accès observateur), qui décide des suites.
 */
const RESTITUTION_CABINET: Record<Lang, Restitution> = {
  fr: { title: "Quand le distanciel ne suffit pas ou n'est pas possible", text: "Votre ergonome restitue le dossier avec une note motivée au professionnel qui suit le salarié pour le client, par exemple son médecin du travail. Le dossier apparaît en tête de sa liste, signalé « Restitué pour décision » : la décision lui revient, par exemple une intervention sur place de votre cabinet.", alt: "Espace observateur de ScanUp : un dossier signalé « Restitué pour décision » en tête de la liste des rapports individuels" },
  en: { title: "When remote assessment is not enough or not possible", text: "Your ergonomist returns the file with a reasoned note to the professional who follows the employee for the client, for example their occupational physician. The file appears at the top of their list, flagged “Returned for decision”: the decision is theirs, for example an on-site intervention by your firm.", alt: "ScanUp observer space: a file flagged “Returned for decision” at the top of the list of individual reports" },
  de: { title: "Wenn die Beurteilung aus der Ferne nicht ausreicht oder nicht möglich ist", text: "Ihre Ergonomin oder Ihr Ergonom gibt die Akte mit einer begründeten Notiz an die Fachperson zurück, die die Mitarbeitenden für den Kunden betreut, zum Beispiel die Betriebsärztin oder den Betriebsarzt. Die Akte erscheint oben in der Liste, markiert als „Zur Entscheidung zurückgegeben“: Die Entscheidung liegt bei dieser Fachperson, zum Beispiel ein Einsatz Ihrer Firma vor Ort.", alt: "Beobachterbereich in ScanUp: eine als „Zur Entscheidung zurückgegeben“ markierte Akte oben in der Liste der Einzelberichte" },
  it: { title: "Quando la valutazione a distanza non basta o non è possibile", text: "Il vostro ergonomo restituisce il fascicolo con una nota motivata al professionista che segue il collaboratore per il cliente, per esempio il medico del lavoro. Il fascicolo compare in cima al suo elenco, segnalato «Restituito per decisione»: la decisione spetta a lui, per esempio un intervento sul posto del vostro studio.", alt: "Spazio osservatore di ScanUp: un fascicolo segnalato «Restituito per decisione» in cima all'elenco dei report individuali" },
  es: { title: "Cuando la evaluación a distancia no basta o no es posible", text: "Su ergónomo devuelve el expediente con una nota motivada al profesional que sigue al empleado por cuenta del cliente, por ejemplo su médico del trabajo. El expediente aparece al principio de su lista, señalado como «Devuelto para decisión»: la decisión le corresponde, por ejemplo una intervención in situ de su gabinete.", alt: "Espacio de observador de ScanUp: un expediente señalado como «Devuelto para decisión» al principio de la lista de informes individuales" },
  pt: { title: "Quando a avaliação à distância não basta ou não é possível", text: "O seu ergonomista devolve o processo com uma nota fundamentada ao profissional que acompanha o colaborador por conta do cliente, por exemplo o médico do trabalho. O processo aparece no topo da sua lista, assinalado como «Devolvido para decisão»: a decisão cabe-lhe, por exemplo uma intervenção no local do seu gabinete.", alt: "Espaço de observador da ScanUp: um processo assinalado como «Devolvido para decisão» no topo da lista de relatórios individuais" },
};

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

export default function ErgonomeDistance({ className = 'bg-white', avecRestitution = false, cible = 'spsti' }: { className?: string; avecRestitution?: boolean; cible?: 'spsti' | 'cabinet' }) {
  const { lang } = useLanguage();
  const t = TEXTS[lang] ?? TEXTS.fr;
  const restitution = cible === 'cabinet' ? (RESTITUTION_CABINET[lang] ?? RESTITUTION_CABINET.fr) : t.restitution;
  const blocs = [
    { bloc: t.recoit, Icon: Inbox, card: 'bg-white border border-black/[0.06]', icon: 'bg-scanup-blue/10 text-scanup-blue', check: 'text-scanup-blue' },
    { bloc: t.apporte, Icon: Plus, card: 'bg-white border border-black/[0.06]', icon: 'bg-scanup-turquoise/20 text-scanup-navy', check: 'text-scanup-success' },
    { bloc: t.visite, Icon: MapPin, card: 'bg-scanup-graylight border border-black/[0.04]', icon: 'bg-scanup-navy/10 text-scanup-navy', check: 'text-scanup-graytext' },
  ];
  return (
    <section className={`py-24 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="max-w-3xl mb-12">
          <span className="text-[12px] uppercase tracking-widest font-semibold text-scanup-blue">{t.label}</span>
          <h2 className="mt-4 text-[28px] md:text-[40px] font-bold tracking-tight leading-tight">{t.title}</h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-5">
          {blocs.map(({ bloc, Icon, card, icon, check }, i) => (
            <FadeIn key={bloc.title} delay={i * 0.08}>
              <div className={`h-full rounded-[20px] p-6 md:p-7 ${card}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${icon}`}><Icon size={19} /></span>
                <h3 className="text-[17px] font-bold text-scanup-navy leading-snug mb-4">{bloc.title}</h3>
                <ul className="space-y-3">
                  {bloc.items.map((it, k) => (
                    <li key={k} className="flex items-start gap-2.5 text-[14px] text-scanup-graytext leading-relaxed">
                      <Check size={15} className={`mt-1 flex-shrink-0 ${check}`} />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
        {avecRestitution && (
          <FadeIn delay={0.16} className="mt-6">
            <div className="rounded-[20px] border border-amber-300 bg-amber-50/60 p-6 md:p-8 grid md:grid-cols-5 gap-6 items-center">
              <div className="md:col-span-2">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-amber-100 text-amber-700"><AlertTriangle size={19} /></span>
                <h3 className="text-[19px] font-bold text-scanup-navy leading-snug mb-3">{restitution.title}</h3>
                <p className="text-[15px] text-scanup-graytext leading-relaxed">{restitution.text}</p>
              </div>
              <img
                src="/scanup-restitue-pour-decision.webp"
                alt={restitution.alt}
                width={1890}
                height={730}
                loading="lazy"
                className="md:col-span-3 w-full h-auto rounded-xl border border-black/[0.06] shadow-lg shadow-scanup-navy/5"
              />
            </div>
          </FadeIn>
        )}
        <FadeIn delay={0.2} className="mt-6">
          <div className="rounded-[20px] bg-scanup-navy text-white p-6 md:p-8">
            <p className="text-[13px] uppercase tracking-widest font-semibold text-scanup-turquoise mb-2">{t.resumeTitle}</p>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-white/90">{t.resume}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
