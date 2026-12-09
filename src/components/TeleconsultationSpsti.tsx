import React from 'react';
import { motion } from 'motion/react';
import { Video } from 'lucide-react';
import { useLanguage, type Lang } from '../i18n';

/**
 * Encadré « Téléconsultation » de la page SPSTI (Laure, 09/12/2026).
 * Conforme à ScanUp : téléconsultation réservée aux salariés dépistés
 * positifs sur un module RPS, avec un compte observateur désigné par le
 * cabinet (psychologue, médecin du travail, infirmier(ère)…). Pas de
 * téléconsultation TMS : ne pas l'annoncer tant qu'elle n'existe pas.
 */
type Texts = { title: string; text: string; alt: string };

const TEXTS: Record<Lang, Texts> = {
  fr: {
    title: 'Une téléconsultation avec le professionnel de santé que vous désignez',
    text: "Après un dépistage RPS positif, le salarié réserve une téléconsultation de 30 minutes avec le professionnel de santé que vous désignez : psychologue, médecin du travail ou infirmier(ère) en santé au travail. Il choisit sa langue, et la visio a lieu dans ScanUp, sur un hébergement HDS.",
    alt: "Espace Téléconsultations de ScanUp : langues de consultation, publication des créneaux et créneaux à venir",
  },
  en: {
    title: 'A teleconsultation with the health professional you designate',
    text: 'After a positive psychosocial risk screening, the employee books a 30-minute teleconsultation with the health professional you designate: psychologist, occupational physician or occupational health nurse. They choose their language, and the video call takes place in ScanUp, on HDS-certified hosting.',
    alt: 'ScanUp Teleconsultations space: consultation languages, publishing slots and upcoming slots',
  },
  de: {
    title: 'Eine Telekonsultation mit der von Ihnen benannten Gesundheitsfachperson',
    text: 'Nach einem positiven Screening auf psychosoziale Risiken bucht die oder der Mitarbeitende eine 30-minütige Telekonsultation mit der von Ihnen benannten Gesundheitsfachperson: Psychologin oder Psychologe, Betriebsärztin oder Betriebsarzt, Pflegefachperson für Arbeitsmedizin. Die Sprache ist frei wählbar, und das Videogespräch findet in ScanUp statt, auf einem HDS-zertifizierten Hosting.',
    alt: 'Bereich Telekonsultationen in ScanUp: Sprachen, Veröffentlichung der Termine und kommende Termine',
  },
  it: {
    title: 'Un teleconsulto con il professionista sanitario che designate',
    text: "Dopo uno screening RPS positivo, il collaboratore prenota un teleconsulto di 30 minuti con il professionista sanitario che designate: psicologo, medico del lavoro o infermiere di medicina del lavoro. Sceglie la propria lingua e la videochiamata si svolge in ScanUp, su un hosting certificato HDS.",
    alt: 'Spazio Teleconsulti di ScanUp: lingue di consultazione, pubblicazione delle fasce orarie e appuntamenti in arrivo',
  },
  es: {
    title: 'Una teleconsulta con el profesional sanitario que usted designe',
    text: 'Tras un cribado de RPS positivo, el empleado reserva una teleconsulta de 30 minutos con el profesional sanitario que usted designe: psicólogo, médico del trabajo o enfermero de salud laboral. Elige su idioma, y la videollamada tiene lugar en ScanUp, en un alojamiento certificado HDS.',
    alt: 'Espacio Teleconsultas de ScanUp: idiomas de consulta, publicación de franjas horarias y próximas citas',
  },
  pt: {
    title: 'Uma teleconsulta com o profissional de saúde que designar',
    text: 'Após um rastreio de RPS positivo, o colaborador marca uma teleconsulta de 30 minutos com o profissional de saúde que designar: psicólogo, médico do trabalho ou enfermeiro de saúde ocupacional. Escolhe a sua língua, e a videochamada decorre na ScanUp, num alojamento certificado HDS.',
    alt: 'Espaço Teleconsultas da ScanUp: línguas de consulta, publicação de horários e próximas marcações',
  },
};

/** Variante « Cabinets » (Laure, 09/12/2026) : activée client par client. */
const TEXTS_CABINET: Record<Lang, Texts> = {
  fr: {
    title: 'Une téléconsultation avec le professionnel que vous désignez',
    text: "Après un dépistage RPS positif, le salarié réserve une téléconsultation de 30 minutes avec le professionnel de santé que vous désignez, par exemple un psychologue de votre cabinet. Vous l'activez client par client. Le salarié choisit sa langue, et la visio a lieu dans ScanUp, sur un hébergement HDS.",
    alt: "Espace Téléconsultations de ScanUp : langues de consultation, publication des créneaux et créneaux à venir",
  },
  en: {
    title: 'A teleconsultation with the professional you designate',
    text: 'After a positive psychosocial risk screening, the employee books a 30-minute teleconsultation with the health professional you designate, for example a psychologist from your firm. You activate it client by client. The employee chooses their language, and the video call takes place in ScanUp, on HDS-certified hosting.',
    alt: 'ScanUp Teleconsultations space: consultation languages, publishing slots and upcoming slots',
  },
  de: {
    title: 'Eine Telekonsultation mit der von Ihnen benannten Fachperson',
    text: 'Nach einem positiven Screening auf psychosoziale Risiken bucht die oder der Mitarbeitende eine 30-minütige Telekonsultation mit der von Ihnen benannten Gesundheitsfachperson, zum Beispiel einer Psychologin oder einem Psychologen Ihrer Firma. Sie aktivieren sie Kunde für Kunde. Die Sprache ist frei wählbar, und das Videogespräch findet in ScanUp statt, auf einem HDS-zertifizierten Hosting.',
    alt: 'Bereich Telekonsultationen in ScanUp: Sprachen, Veröffentlichung der Termine und kommende Termine',
  },
  it: {
    title: 'Un teleconsulto con il professionista che designate',
    text: "Dopo uno screening RPS positivo, il collaboratore prenota un teleconsulto di 30 minuti con il professionista sanitario che designate, per esempio uno psicologo del vostro studio. Lo attivate cliente per cliente. Il collaboratore sceglie la propria lingua e la videochiamata si svolge in ScanUp, su un hosting certificato HDS.",
    alt: 'Spazio Teleconsulti di ScanUp: lingue di consultazione, pubblicazione delle fasce orarie e appuntamenti in arrivo',
  },
  es: {
    title: 'Una teleconsulta con el profesional que usted designe',
    text: 'Tras un cribado de RPS positivo, el empleado reserva una teleconsulta de 30 minutos con el profesional sanitario que usted designe, por ejemplo un psicólogo de su gabinete. Usted la activa cliente por cliente. El empleado elige su idioma, y la videollamada tiene lugar en ScanUp, en un alojamiento certificado HDS.',
    alt: 'Espacio Teleconsultas de ScanUp: idiomas de consulta, publicación de franjas horarias y próximas citas',
  },
  pt: {
    title: 'Uma teleconsulta com o profissional que designar',
    text: 'Após um rastreio de RPS positivo, o colaborador marca uma teleconsulta de 30 minutos com o profissional de saúde que designar, por exemplo um psicólogo do seu gabinete. Ativa-a cliente a cliente. O colaborador escolhe a sua língua, e a videochamada decorre na ScanUp, num alojamento certificado HDS.',
    alt: 'Espaço Teleconsultas da ScanUp: línguas de consulta, publicação de horários e próximas marcações',
  },
};

export default function TeleconsultationSpsti({ cible = 'spsti' }: { cible?: 'spsti' | 'cabinet' }) {
  const { lang } = useLanguage();
  const textes = cible === 'cabinet' ? TEXTS_CABINET : TEXTS;
  const t = textes[lang] ?? textes.fr;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="mt-6"
    >
      <div className="rounded-[20px] bg-white border border-black/[0.06] text-scanup-navy p-6 md:p-8 grid md:grid-cols-5 gap-6 items-center">
        <div className="md:col-span-2">
          <span className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-scanup-blue/10 text-scanup-blue"><Video size={19} /></span>
          <h3 className="text-[19px] font-bold leading-snug mb-3">{t.title}</h3>
          <p className="text-[15px] text-scanup-graytext leading-relaxed">{t.text}</p>
        </div>
        <img
          src="/scanup-teleconsultations.webp"
          alt={t.alt}
          width={1890}
          height={985}
          loading="lazy"
          className="md:col-span-3 w-full h-auto rounded-xl border border-black/[0.06] shadow-lg shadow-black/10"
        />
      </div>
    </motion.div>
  );
}
