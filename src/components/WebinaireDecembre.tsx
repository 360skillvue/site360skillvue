import { PlayCircle, ArrowRight, FileDown } from 'lucide-react';
import { useLanguage } from '../i18n';

/** Replay du webinaire du jeudi 3 decembre 2026 (en francais).
 *  Bandeau sur toutes les pages en francais et encadre sur l'accueil, sans date de fin :
 *  pour les retirer, faire renvoyer false a actif(). */
const LIEN = '/webinaire.html';
const DIAPORAMA = '/webinaire-3-decembre-2026-diaporama.pdf';

function actif(lang: string) {
  return lang === 'fr';
}

/** Bandeau fin, sous le bandeau de maintenance, sur toutes les pages en francais. */
export function WebinaireBandeau() {
  const { lang } = useLanguage();
  if (!actif(lang)) return null;
  return (
    <a href={LIEN} className="block w-full bg-scanup-blue hover:bg-[#0057D6] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-center gap-2 text-white text-[12px] sm:text-[13px] font-medium text-center">
        <PlayCircle size={13} className="flex-shrink-0" />
        <span>
          Replay disponible : prévention TMS et RPS, et les salariés qu’on ne voit jamais ?
          <span className="underline underline-offset-2 ml-2 font-semibold">Voir le replay</span>
        </span>
      </div>
    </a>
  );
}

/** Encadre de la page d'accueil. */
export function WebinaireEncadre() {
  const { lang } = useLanguage();
  if (!actif(lang)) return null;
  return (
    <section className="py-12 px-6 bg-white">
      <div className="max-w-6xl mx-auto rounded-2xl border border-scanup-blue/20 bg-[#DBEAFE]/50 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex-1">
          <span className="inline-block text-[12px] font-medium text-scanup-blue bg-white rounded-lg px-3 py-1 mb-3">
            Replay du webinaire du 3 décembre
          </span>
          <h2 className="text-[22px] md:text-[26px] font-semibold text-scanup-navy leading-tight mb-2">
            Prévention TMS et RPS : et les salariés qu’on ne voit jamais ?
          </h2>
          <p className="text-[15px] text-scanup-graytext mb-2">
            Télétravailleurs, salariés des sites protégés, salariés qui interviennent chez un tiers, travailleurs de nuit : leur poste n’est presque jamais vu, et beaucoup n’osent pas parler de ce qu’ils vivent.
            Une heure pour les inclure dans la prévention des TMS et des RPS, avec une ergonome, une psychologue clinicienne, notre responsable qualité et le témoignage d’Ingeos.
          </p>
          <p className="text-[14px] font-semibold text-scanup-navy">56 minutes · accès libre</p>
        </div>
        <div className="flex flex-col sm:flex-row md:flex-col gap-3">
          <a
            href={LIEN}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[10px] bg-scanup-blue hover:bg-[#0057D6] text-white text-[15px] font-semibold whitespace-nowrap transition-colors"
          >
            Voir le replay <ArrowRight size={16} />
          </a>
          <a
            href={DIAPORAMA}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[10px] bg-white border border-scanup-blue/30 hover:border-scanup-blue text-scanup-blue text-[15px] font-semibold whitespace-nowrap transition-colors"
          >
            <FileDown size={16} /> Télécharger le diaporama
          </a>
        </div>
      </div>
    </section>
  );
}
