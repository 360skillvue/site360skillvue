import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight, Gift } from 'lucide-react';
import { useLanguage } from '../i18n';
import { Link as LocalizedLink } from '../i18n/Link';

/**
 * Accès gratuit évaluateur (décision de Laure du 15/12/2026).
 * Pour les ergonomes, psychologues et professionnels des SPST qui évaluent
 * eux-mêmes : 5 salariés dépistés par mois sans limite de durée pour toute demande faite avant le
 * 31/01/2027 (décision de Laure du 16/12/2026), 1 mois d'accès ensuite, 11 modules
 * prêts à l'emploi modifiables (sans gabarits de rapport). Aucun tarif affiché.
 * Fonctionnement (15/12/2026) : l'équipe garde le compte admin et le responsable
 * de projet (alias Gmail) ; l'internaute reçoit uniquement un compte évaluateur
 * et le lien d'auto-inscription à transmettre à ses salariés.
 * La demande part par Web3Forms (clé dédiée, distincte de la page Aide) : l'équipe est
 * prévenue par e-mail et ouvre l'espace à la main.
 */

// Clé Web3Forms dédiée, créée le 15/12/2026 avec laure.dellamonica@360skillvue.com
const WEB3FORMS_KEY = 'a17554df-c3ea-4a91-a1e5-9f586b13a235';
export const ACCES_GRATUIT_ANCRE = 'acces-gratuit';

type Textes = {
  bouton: string;
  label: string;
  titre: string;
  sousTitre: string;
  quiTitre: string;
  qui: string;
  entreprise: string;
  entrepriseLien: string;
  points: string[];
  champs: {
    prenom: string;
    nom: string;
    email: string;
    structure: string;
    pays: string;
    metier: string;
    telephone: string;
    message: string;
  };
  metiers: string[];
  paysListe: string[];
  aideEmail: string;
  consentement: string;
  envoyer: string;
  envoi: string;
  merciTitre: string;
  merciTexte: string;
  erreur: string;
};

const FR: Textes = {
  bouton: 'Accès gratuit',
  label: 'Accès gratuit évaluateur',
  titre: 'Testez ScanUp côté évaluateur, gratuitement',
  sousTitre:
    "Utilisez ScanUp avec les salariés de vos entreprises clientes ou adhérentes, et réalisez vous-même les analyses, comme évaluateur.",
  quiTitre: 'Qui peut demander cet accès ?',
  qui:
    "Les professionnels capables d'analyser eux-mêmes un dépistage à distance : ergonomes, psychologues du travail, IPRP, médecins et infirmiers en santé au travail, en service de santé au travail, en cabinet ou en indépendant. C'est vous qui regardez les vidéos, écoutez les témoignages et rédigez les rapports : nous n'intervenons pas dans l'analyse.",
  entreprise: "Cet accès vous fait tester ScanUp côté évaluateur. Pour découvrir ce que vit le salarié qui fait son dépistage, il existe aussi un essai côté salarié.",
  entrepriseLien: "Voir l'essai côté salarié",
  points: [
    "5 salariés dépistés par mois, gratuitement et sans limite de durée pour toute demande faite jusqu'au 31 janvier 2027 inclus (ensuite, accès gratuit pendant 1 mois)",
    "11 modules prêts à l'emploi (10 TMS et 1 RPS), que vous pouvez modifier",
    "Un compte évaluateur à votre nom, et un lien d'inscription à transmettre à vos salariés",
    "Les angles de posture sont mesurés sur le téléphone du salarié, puis la vidéo est floutée",
  ],
  champs: {
    prenom: 'Prénom',
    nom: 'Nom',
    email: "E-mail de l'évaluateur",
    structure: 'Structure (service, cabinet, entreprise)',
    pays: 'Pays',
    metier: 'Votre métier',
    telephone: 'Téléphone (facultatif)',
    message: 'Votre projet en quelques mots (facultatif)',
  },
  metiers: [
    'Ergonome',
    'Psychologue du travail',
    'Médecin du travail',
    'Infirmier en santé au travail',
    'IPRP',
    'Autre',
  ],
  paysListe: ['France', 'Suisse'],
  aideEmail: "La personne qui analysera les dépistages : elle reçoit son compte évaluateur à cette adresse.",
  consentement:
    "J'accepte que 360SkillVue utilise ces informations pour ouvrir mon espace et me contacter à ce sujet.",
  envoyer: 'Demander mon accès gratuit',
  envoi: 'Envoi en cours…',
  merciTitre: 'Demande bien reçue',
  merciTexte:
    "Nous préparons votre espace avec les 11 modules prêts à l'emploi, puis nous vous envoyons par e-mail votre compte évaluateur et le lien d'inscription à transmettre à vos salariés.",
  erreur: "L'envoi n'a pas abouti. Réessayez ou écrivez à hello@360skillvue.com.",
};

const EN: Textes = {
  bouton: 'Free access',
  label: 'Free evaluator access',
  titre: 'Try ScanUp from the evaluator side, for free',
  sousTitre:
    'Use ScanUp with the employees of your client or member companies, and carry out the analyses yourself, as the evaluator.',
  quiTitre: 'Who can request this access?',
  qui:
    'Professionals able to analyse a remote screening themselves: ergonomists, occupational psychologists, prevention specialists, occupational physicians and nurses, in an occupational health service, a firm or independent practice. You watch the videos, listen to the testimonies and write the reports: we take no part in the analysis.',
  entreprise: 'This access lets you test ScanUp from the evaluator side. To see what the employee experiences during the screening, there is also an employee-side trial.',
  entrepriseLien: 'See the employee-side trial',
  points: [
    '5 employees screened per month, free of charge with no time limit for any request made up to and including 31 January 2027 (after that date, free access for 1 month)',
    '11 ready-to-use modules (10 MSD and 1 psychosocial risks) that you can edit',
    'An evaluator account in your name, and a registration link to share with your employees',
    "Posture angles are measured on the employee's phone, then the video is blurred",
  ],
  champs: {
    prenom: 'First name',
    nom: 'Last name',
    email: 'Email of the evaluator',
    structure: 'Organisation (service, firm, company)',
    pays: 'Country',
    metier: 'Your profession',
    telephone: 'Phone (optional)',
    message: 'Your project in a few words (optional)',
  },
  metiers: ['Ergonomist', 'Occupational psychologist', 'Occupational physician', 'Occupational health nurse', 'Prevention specialist', 'Other'],
  paysListe: ['France', 'Switzerland'],
  aideEmail: 'The person who will analyse the screenings: their evaluator account is sent to this address.',
  consentement: '360SkillVue may use this information to open my workspace and contact me about it.',
  envoyer: 'Request my free access',
  envoi: 'Sending…',
  merciTitre: 'Request received',
  merciTexte: 'We set up your workspace with the 11 ready-to-use modules, then email you your evaluator account and the registration link to share with your employees.',
  erreur: 'Sending failed. Please try again or write to hello@360skillvue.com.',
};

const DE: Textes = {
  bouton: 'Kostenloser Zugang',
  label: 'Kostenloser Zugang für Bewertende',
  titre: 'Testen Sie ScanUp kostenlos aus Sicht der bewertenden Person',
  sousTitre:
    'Nutzen Sie ScanUp mit den Mitarbeitenden Ihrer Kundenunternehmen und führen Sie die Analysen selbst durch, als bewertende Person.',
  quiTitre: 'Wer kann diesen Zugang anfordern?',
  qui:
    'Fachpersonen, die ein Screening aus der Ferne selbst analysieren können: Ergonominnen und Ergonomen, Arbeitspsychologinnen und Arbeitspsychologen, Sicherheitsfachpersonen, Arbeitsärztinnen und Arbeitsärzte, Pflegefachpersonen der Arbeitsmedizin, in einem Dienst, einem Büro oder selbstständig. Sie sehen die Videos, hören die Aussagen und verfassen die Berichte: Wir wirken an der Analyse nicht mit.',
  entreprise: 'Mit diesem Zugang testen Sie ScanUp aus Sicht der bewertenden Person. Um zu erleben, was die Mitarbeitenden beim Screening sehen, gibt es zusätzlich einen Test aus Sicht der Mitarbeitenden.',
  entrepriseLien: 'Test aus Sicht der Mitarbeitenden ansehen',
  points: [
    '5 gescreente Mitarbeitende pro Monat, kostenlos und zeitlich unbegrenzt für jede Anfrage bis einschließlich 31. Januar 2027 (danach 1 Monat kostenloser Zugang)',
    '11 einsatzbereite Module (10 zu Muskel-Skelett-Erkrankungen, 1 zu psychosozialen Risiken), die Sie anpassen können',
    'Ein Bewertungskonto auf Ihren Namen und ein Anmeldelink für Ihre Mitarbeitenden',
    'Die Haltungswinkel werden auf dem Telefon der Mitarbeitenden gemessen, danach wird das Video verpixelt',
  ],
  champs: {
    prenom: 'Vorname',
    nom: 'Name',
    email: 'E-Mail der bewertenden Person',
    structure: 'Organisation (Dienst, Büro, Unternehmen)',
    pays: 'Land',
    metier: 'Ihr Beruf',
    telephone: 'Telefon (optional)',
    message: 'Ihr Vorhaben in wenigen Worten (optional)',
  },
  metiers: ['Ergonomin / Ergonom', 'Arbeitspsychologin / Arbeitspsychologe', 'Arbeitsärztin / Arbeitsarzt', 'Pflegefachperson Arbeitsmedizin', 'Sicherheitsfachperson', 'Andere'],
  paysListe: ['Frankreich', 'Schweiz'],
  aideEmail: 'Die Person, die die Screenings analysiert: Sie erhält ihr Bewertungskonto an diese Adresse.',
  consentement: '360SkillVue darf diese Angaben nutzen, um meinen Bereich einzurichten und mich dazu zu kontaktieren.',
  envoyer: 'Kostenlosen Zugang anfordern',
  envoi: 'Wird gesendet…',
  merciTitre: 'Anfrage erhalten',
  merciTexte: 'Wir richten Ihren Bereich mit den 11 einsatzbereiten Modulen ein und senden Ihnen dann Ihr Bewertungskonto und den Anmeldelink für Ihre Mitarbeitenden per E-Mail.',
  erreur: 'Das Senden ist fehlgeschlagen. Bitte erneut versuchen oder an hello@360skillvue.com schreiben.',
};

export function useTextesAccesGratuit(): Textes {
  const { lang } = useLanguage();
  if (lang === 'fr') return FR;
  if (lang === 'de') return DE;
  return EN;
}

/** Fait défiler la page jusqu'au formulaire d'accès gratuit. */
export function allerAccesGratuit() {
  document.getElementById(ACCES_GRATUIT_ANCRE)?.scrollIntoView({ behavior: 'smooth' });
}

const VIDE = { prenom: '', nom: '', email: '', structure: '', pays: '', metier: '', telephone: '', message: '', accord: false };

export default function AccesGratuitEvaluateur({ page }: { page: string }) {
  const t = useTextesAccesGratuit();
  const [form, setForm] = useState(VIDE);
  const [envoi, setEnvoi] = useState(false);
  const [ok, setOk] = useState(false);
  const [erreur, setErreur] = useState(false);

  const maj = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const v = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setForm(prev => ({ ...prev, [name]: v }));
  };

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    setEnvoi(true);
    setErreur(false);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[ScanUp] Accès gratuit évaluateur : ${form.structure} (${form.prenom} ${form.nom})`,
          from_name: 'ScanUp Accès gratuit',
          name: `${form.prenom} ${form.nom}`,
          email: form.email,
          message: [
            'Nouvelle demande d\'accès gratuit évaluateur (demande avant le 01/02/2027 : 5 crédits par mois sans limite de durée ; ensuite : 5 crédits valables 1 mois).',
            `Page : ${page}`,
            `Évaluateur : ${form.prenom} ${form.nom}`,
            `E-mail de l'évaluateur : ${form.email}`,
            `Structure : ${form.structure}`,
            `Pays : ${form.pays}`,
            `Métier : ${form.metier}`,
            `Téléphone : ${form.telephone || 'non renseigné'}`,
            `Projet : ${form.message || 'non renseigné'}`,
            '',
            'À faire (manuel), dans le cabinet partagé n° 245 « Accès gratuit évaluateur (test) » : supprimer son éventuel ancien compte opérateur ; créer l\'organisation cliente (nom selon la règle de date ci-dessous) et l\'organisation évaluatrice « Évaluateurs Prénom Nom », puis rattacher la cliente à l\'évaluatrice ; créer un chef des évaluateurs sur un alias Gmail de Laure et le compte évaluateur de cette personne (jamais chef) ; règle de date, pour toute personne, qu\'elle ait reçu ou non le mailing du 15/12/2026 : demande avant le 01/02/2027, client nommé « Prénom Nom (accès gratuit) » rechargé chaque mois par Make ; demande à partir du 01/02/2027, client nommé « Prénom Nom (accès gratuit 1 mois) » avec 5 crédits expirant 1 mois après l\'ouverture ; créer le lien d\'auto-inscription ; envoyer le compte et le lien (vignettes à QR code sur demande) ; créer l\'affaire dans le CRM (pipeline Évaluateurs en autonomie, étape « Accès ouvert (cabinet 245) »).',
          ].join('\n'),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setOk(true);
        setForm(VIDE);
      } else {
        setErreur(true);
      }
    } catch {
      setErreur(true);
    } finally {
      setEnvoi(false);
    }
  }

  const champ =
    'w-full border border-black/[0.08] rounded-xl px-4 py-3 text-[14px] bg-[#f8f9fb] focus:outline-none focus:border-scanup-blue/40 focus:bg-white transition-all';
  const etiquette = 'block text-[11px] font-semibold text-scanup-navy/70 uppercase tracking-wider mb-2';

  return (
    <section id={ACCES_GRATUIT_ANCRE} className="py-24 bg-scanup-graylight scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-scanup-warning/10 text-scanup-warning text-sm font-medium mb-6 border border-scanup-warning/20">
            <Gift size={16} />
            {t.label}
          </div>
          <h2 className="text-[28px] md:text-[40px] font-bold tracking-tight mb-5">{t.titre}</h2>
          <p className="text-[16px] text-scanup-graytext leading-relaxed mb-8">{t.sousTitre}</p>
          <div className="rounded-[16px] border border-scanup-warning/30 bg-white p-5 mb-8">
            <h3 className="text-[15px] font-bold mb-2 text-scanup-navy">{t.quiTitre}</h3>
            <p className="text-[14px] text-scanup-graytext leading-relaxed">{t.qui}</p>
            <p className="text-[13px] text-scanup-graytext leading-relaxed mt-3">
              {t.entreprise}{' '}
              <LocalizedLink to="/essai-gratuit" className="font-semibold text-scanup-blue hover:underline">
                {t.entrepriseLien}
              </LocalizedLink>
            </p>
          </div>
          <ul className="space-y-4">
            {t.points.map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 shrink-0 w-5 h-5 rounded-full bg-scanup-success/10 flex items-center justify-center">
                  <Check size={13} className="text-scanup-success" />
                </span>
                <span className="text-[15px] text-scanup-navy leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[22px] border border-scanup-graylight bg-white shadow-xl shadow-scanup-navy/5 p-8">
          {ok ? (
            <div className="text-center py-10">
              <div className="mx-auto mb-5 w-12 h-12 rounded-full bg-scanup-success/10 flex items-center justify-center">
                <Check size={22} className="text-scanup-success" />
              </div>
              <h3 className="text-[22px] font-bold mb-3">{t.merciTitre}</h3>
              <p className="text-[15px] text-scanup-graytext leading-relaxed">{t.merciTexte}</p>
            </div>
          ) : (
            <form onSubmit={envoyer} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={etiquette} htmlFor="ag-prenom">{t.champs.prenom}</label>
                  <input id="ag-prenom" name="prenom" required value={form.prenom} onChange={maj} className={champ} />
                </div>
                <div>
                  <label className={etiquette} htmlFor="ag-nom">{t.champs.nom}</label>
                  <input id="ag-nom" name="nom" required value={form.nom} onChange={maj} className={champ} />
                </div>
              </div>
              <div>
                <label className={etiquette} htmlFor="ag-email">{t.champs.email}</label>
                <input id="ag-email" name="email" type="email" required value={form.email} onChange={maj} className={champ} />
                <p className="text-[12px] text-scanup-graytext mt-1.5">{t.aideEmail}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={etiquette} htmlFor="ag-structure">{t.champs.structure}</label>
                  <input id="ag-structure" name="structure" required value={form.structure} onChange={maj} className={champ} />
                </div>
                <div>
                  <label className={etiquette} htmlFor="ag-pays">{t.champs.pays}</label>
                  <select id="ag-pays" name="pays" required value={form.pays} onChange={maj} className={champ}>
                    <option value="" disabled />
                    {t.paysListe.map((p, i) => (
                      <option key={p} value={i === 0 ? 'France' : 'Suisse'}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={etiquette} htmlFor="ag-metier">{t.champs.metier}</label>
                  <select id="ag-metier" name="metier" required value={form.metier} onChange={maj} className={champ}>
                    <option value="" disabled />
                    {t.metiers.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={etiquette} htmlFor="ag-tel">{t.champs.telephone}</label>
                  <input id="ag-tel" name="telephone" type="tel" value={form.telephone} onChange={maj} className={champ} />
                </div>
              </div>
              <div>
                <label className={etiquette} htmlFor="ag-message">{t.champs.message}</label>
                <textarea id="ag-message" name="message" rows={3} value={form.message} onChange={maj} className={champ} />
              </div>
              <label className="flex items-start gap-3 text-[13px] text-scanup-graytext leading-relaxed">
                <input type="checkbox" name="accord" required checked={form.accord} onChange={maj} className="mt-1" />
                {t.consentement}
              </label>
              {erreur && <p className="text-[13px] text-red-600">{t.erreur}</p>}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={envoi}
                className="w-full bg-scanup-warning text-scanup-navy px-8 py-4 rounded-[10px] font-medium hover:bg-amber-500 transition-colors inline-flex items-center justify-center gap-2 shadow-xl shadow-scanup-warning/20 disabled:opacity-60"
              >
                {envoi ? t.envoi : t.envoyer}
                {!envoi && <ArrowRight size={18} />}
              </motion.button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
