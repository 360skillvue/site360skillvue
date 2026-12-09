import React from 'react';
import { motion } from 'motion/react';
import { Inbox, Plus, Minus, Check, AlertTriangle } from 'lucide-react';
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
    apporte: { title: "Les atouts de l'étude à distance", items: [
      "Pas d'échantillonnage : tous les salariés du poste peuvent être vus, avec les mêmes questions pour tous, ce qui permet de comparer les postes, les métiers et les sites.",
      "Atteindre des situations qu'on ne peut pas visiter.",
      "Voir le geste réel, dans les conditions réelles : le salarié se filme sans être observé.",
      "Des scores REBA et RULA calculés à partir des angles mesurés, plus précis qu'une estimation à l'œil, et vérifiés par l'ergonome.",
      "Couvrir plusieurs sites sans déplacement.",
    ] },
    visite: { title: "Les limites de l'étude à distance", items: [
      "Les torsions, les inclinaisons sur le côté et les poignets restent difficiles à juger sur une vidéo filmée avec une seule caméra.",
      "On ne ressent pas la température du site.",
      "On ne voit pas les relations avec l'équipe et le manager.",
      "On ne vit pas l'ambiance de travail réelle.",
      "On ne voit qu'une séquence, pas toute la journée ; le questionnaire recueille les horaires, les pauses, les charges et la durée d'exposition.",
    ] },
    resumeTitle: 'En résumé',
    resume: "Quand le présentiel n'est pas possible, l'étude à distance permet d'évaluer quand même, en tenant compte de ses limites. Quand il est possible, elle permet de voir tous les salariés d'un poste et de cibler les visites.",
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
    apporte: { title: "The strengths of remote assessment", items: [
      "No sampling: every employee in the role can be seen, with the same questions for everyone, so that workstations, jobs and sites can be compared.",
      "Reaching situations that cannot be visited.",
      "Seeing the real movement, in real conditions: employees film themselves without being observed.",
      "REBA and RULA scores calculated from measured angles, more precise than an estimate by eye, and checked by the ergonomist.",
      "Covering several sites without travelling.",
    ] },
    visite: { title: "The limits of remote assessment", items: [
      "Twisting, side bending and wrists remain hard to judge on a video filmed with a single camera.",
      "You cannot feel the temperature on site.",
      "You do not see relationships with the team and the manager.",
      "You do not experience the real working atmosphere.",
      "You only see one sequence, not the whole day; the questionnaire collects working hours, breaks, loads and exposure time.",
    ] },
    resumeTitle: 'In short',
    resume: "When an on-site visit is not possible, remote assessment still makes an evaluation possible, taking its limits into account. When a visit is possible, it lets you see every employee in a role and target your visits.",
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
    apporte: { title: "Die Stärken der Beurteilung aus der Ferne", items: [
      "Keine Stichprobe: Alle Mitarbeitenden eines Arbeitsplatzes können gesehen werden, mit denselben Fragen für alle, sodass Arbeitsplätze, Berufe und Standorte vergleichbar werden.",
      "Situationen erreichen, die sich nicht besuchen lassen.",
      "Die tatsächliche Bewegung unter realen Bedingungen sehen: Die Mitarbeitenden filmen sich, ohne beobachtet zu werden.",
      "REBA- und RULA-Werte, aus gemessenen Winkeln berechnet, genauer als eine Schätzung nach Augenmass und von der Fachperson geprüft.",
      "Mehrere Standorte ohne Reisen abdecken.",
    ] },
    visite: { title: "Die Grenzen der Beurteilung aus der Ferne", items: [
      "Verdrehungen, seitliche Neigungen und Handgelenke sind auf einem mit einer einzigen Kamera gefilmten Video schwer zu beurteilen.",
      "Man spürt die Temperatur vor Ort nicht.",
      "Man sieht die Beziehungen zum Team und zur Führungskraft nicht.",
      "Man erlebt die tatsächliche Arbeitsatmosphäre nicht.",
      "Man sieht nur eine Sequenz, nicht den ganzen Tag; der Fragebogen erfasst Arbeitszeiten, Pausen, Lasten und Expositionsdauer.",
    ] },
    resumeTitle: 'Zusammengefasst',
    resume: "Wenn ein Besuch vor Ort nicht möglich ist, ermöglicht die Beurteilung aus der Ferne dennoch eine Bewertung, unter Berücksichtigung ihrer Grenzen. Wenn er möglich ist, lassen sich alle Mitarbeitenden eines Arbeitsplatzes sehen und die Besuche gezielt planen.",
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
    apporte: { title: "I punti di forza della valutazione a distanza", items: [
      "Nessun campionamento: tutti i collaboratori della postazione possono essere visti, con le stesse domande per tutti, il che permette di confrontare postazioni, mestieri e sedi.",
      "Raggiungere situazioni che non si possono visitare.",
      "Vedere il gesto reale, nelle condizioni reali: il collaboratore si filma senza essere osservato.",
      "Punteggi REBA e RULA calcolati a partire dagli angoli misurati, più precisi di una stima a occhio, e verificati dall'ergonomo.",
      "Coprire più sedi senza spostamenti.",
    ] },
    visite: { title: "I limiti della valutazione a distanza", items: [
      "Torsioni, inclinazioni laterali e polsi restano difficili da valutare su un video girato con una sola telecamera.",
      "Non si percepisce la temperatura del sito.",
      "Non si vedono le relazioni con la squadra e con il responsabile.",
      "Non si vive l'atmosfera di lavoro reale.",
      "Si vede solo una sequenza, non tutta la giornata; il questionario raccoglie orari, pause, carichi e durata di esposizione.",
    ] },
    resumeTitle: 'In sintesi',
    resume: "Quando la presenza non è possibile, la valutazione a distanza permette comunque di valutare, tenendo conto dei suoi limiti. Quando è possibile, permette di vedere tutti i collaboratori di una postazione e di mirare le visite.",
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
    apporte: { title: "Los puntos fuertes de la evaluación a distancia", items: [
      "Sin muestreo: se puede ver a todos los empleados del puesto, con las mismas preguntas para todos, lo que permite comparar puestos, oficios y centros.",
      "Llegar a situaciones que no se pueden visitar.",
      "Ver el gesto real, en las condiciones reales: el empleado se graba sin ser observado.",
      "Puntuaciones REBA y RULA calculadas a partir de los ángulos medidos, más precisas que una estimación a ojo, y verificadas por el ergónomo.",
      "Cubrir varios centros sin desplazamientos.",
    ] },
    visite: { title: "Los límites de la evaluación a distancia", items: [
      "Las torsiones, las inclinaciones laterales y las muñecas siguen siendo difíciles de valorar en un vídeo grabado con una sola cámara.",
      "No se percibe la temperatura del centro.",
      "No se ven las relaciones con el equipo y con el responsable.",
      "No se vive el ambiente de trabajo real.",
      "Solo se ve una secuencia, no toda la jornada; el cuestionario recoge horarios, pausas, cargas y duración de exposición.",
    ] },
    resumeTitle: 'En resumen',
    resume: "Cuando la presencia no es posible, la evaluación a distancia permite evaluar igualmente, teniendo en cuenta sus límites. Cuando es posible, permite ver a todos los empleados de un puesto y orientar las visitas.",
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
    apporte: { title: "Os pontos fortes da avaliação à distância", items: [
      "Sem amostragem: todos os colaboradores do posto podem ser vistos, com as mesmas perguntas para todos, o que permite comparar postos, profissões e locais.",
      "Chegar a situações que não podem ser visitadas.",
      "Ver o gesto real, nas condições reais: o colaborador filma-se sem ser observado.",
      "Pontuações REBA e RULA calculadas a partir dos ângulos medidos, mais precisas do que uma estimativa a olho, e verificadas pelo ergonomista.",
      "Cobrir vários locais sem deslocações.",
    ] },
    visite: { title: "Os limites da avaliação à distância", items: [
      "As torções, as inclinações laterais e os pulsos continuam difíceis de avaliar num vídeo filmado com uma única câmara.",
      "Não se sente a temperatura do local.",
      "Não se veem as relações com a equipa e com a chefia.",
      "Não se vive o ambiente de trabalho real.",
      "Só se vê uma sequência, não o dia inteiro; o questionário recolhe horários, pausas, cargas e duração de exposição.",
    ] },
    resumeTitle: 'Em resumo',
    resume: "Quando a presença não é possível, a avaliação à distância permite avaliar na mesma, tendo em conta os seus limites. Quando é possível, permite ver todos os colaboradores de um posto e direcionar as visitas.",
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
    { bloc: t.recoit, Mark: Check, Icon: Inbox, card: 'bg-white border border-black/[0.06]', icon: 'bg-scanup-blue/10 text-scanup-blue', check: 'text-scanup-blue' },
    { bloc: t.apporte, Mark: Check, Icon: Plus, card: 'bg-white border border-black/[0.06]', icon: 'bg-scanup-turquoise/20 text-scanup-navy', check: 'text-scanup-success' },
    { bloc: t.visite, Mark: Minus, Icon: Minus, card: 'bg-scanup-graylight border border-black/[0.04]', icon: 'bg-scanup-navy/10 text-scanup-navy', check: 'text-scanup-graytext' },
  ];
  return (
    <section className={`py-24 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="max-w-3xl mb-12">
          <span className="text-[12px] uppercase tracking-widest font-semibold text-scanup-blue">{t.label}</span>
          <h2 className="mt-4 text-[28px] md:text-[40px] font-bold tracking-tight leading-tight">{t.title}</h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-5">
          {blocs.map(({ bloc, Mark, Icon, card, icon, check }, i) => (
            <FadeIn key={bloc.title} delay={i * 0.08}>
              <div className={`h-full rounded-[20px] p-6 md:p-7 ${card}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${icon}`}><Icon size={19} /></span>
                <h3 className="text-[17px] font-bold text-scanup-navy leading-snug mb-4">{bloc.title}</h3>
                <ul className="space-y-3">
                  {bloc.items.map((it, k) => (
                    <li key={k} className="flex items-start gap-2.5 text-[14px] text-scanup-graytext leading-relaxed">
                      <Mark size={15} className={`mt-1 flex-shrink-0 ${check}`} />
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
