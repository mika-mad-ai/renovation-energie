import React from 'react';
import useSeo from './useSeo';

// En-tête et pied de page locaux, alignés sur le style du reste du site.
function ArticleHeader() {
  return (
    <header className="w-full bg-white shadow-soft sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          <a href="/" aria-label="Accueil RenoHab">
            <img src="/RenoHabLogo.webp" alt="RenoHab" className="h-24 md:h-28 w-auto" />
          </a>
          <a
            href="/"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-soft hover:shadow-glow transition-all"
          >
            ← Accueil
          </a>
        </div>
      </div>
    </header>
  );
}

function ArticleFooter() {
  return (
    <footer className="w-full bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8 text-center">
        <img src="/RenoHabLogo.webp" alt="RenoHab" className="h-28 w-auto mx-auto mb-3" loading="lazy" />
        <p className="text-gray-400">Votre Rénovation Énergétique, Simplifiée & Financée.</p>
        <p className="mt-6 text-sm text-gray-500">© {new Date().getFullYear()} RenoHab. Tous droits réservés.</p>
        <p className="mt-3 text-sm text-gray-500">
          <a href="/mentions-legales" className="hover:text-emerald-300 transition-colors">Mentions légales</a>
          <span className="mx-2 opacity-60">·</span>
          <a href="/confidentialite" className="hover:text-emerald-300 transition-colors">Politique de confidentialité</a>
        </p>
      </div>
    </footer>
  );
}

const PUBLISHED = '2026-12-22';
const PATH = '/blog/pret-travaux-action-logement-salaries-renovation-energetique-2026';
const IMAGE = '/blog/pret-travaux-action-logement-salaries-renovation-energetique-2026.jpg';
const TITLE = "Prêt travaux Action Logement : 10 000 € à 1,5 % pour rénover quand on est salarié";
const DESCRIPTION =
  "Salarié du privé et propriétaire occupant ? Le prêt travaux d'Action Logement finance jusqu'à 10 000 € de travaux énergétiques à 1,5 % sur 10 ans maximum. Conditions, travaux éligibles et démarches.";

export default function ArticlePretActionLogement2026() {
  useSeo({
    title: `${TITLE} | RenoHab`,
    description: DESCRIPTION,
    path: PATH,
    image: `https://renohab.fr${IMAGE}`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: TITLE,
      description: DESCRIPTION,
      image: `https://renohab.fr${IMAGE}`,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'fr-FR',
      mainEntityOfPage: { '@type': 'WebPage', '@id': `https://renohab.fr${PATH}` },
      author: { '@type': 'Organization', name: 'RenoHab', url: 'https://renohab.fr/' },
      publisher: {
        '@type': 'Organization',
        name: 'RenoHab',
        logo: { '@type': 'ImageObject', url: 'https://renohab.fr/logo192-renohab.png' },
      },
      about: ['Action Logement', 'Prêt travaux', 'Rénovation énergétique', 'Financement'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">Publié le 22 décembre 2026 · Aides</p>

          <h1>{TITLE}</h1>

          <img
            src={IMAGE}
            alt="Financer des travaux de rénovation énergétique avec un prêt à taux réduit"
            className="w-full rounded-xl my-6 shadow-card"
            loading="lazy"
          />

          <p className="lead">
            Alors que MaPrimeRénov' se recentre sur les rénovations d'ampleur et que les travaux
            isolés dépendent désormais surtout des certificats d'économie d'énergie (CEE), la
            question du reste à charge devient centrale. Un outil reste méconnu des salariés : le
            prêt travaux d'Action Logement, à taux réduit, pour financer des travaux de
            performance énergétique.
          </p>

          <h2>Le prêt en bref</h2>
          <p>
            D'après la page officielle d'Action Logement consacrée à ce prêt, ses caractéristiques
            sont les suivantes :
          </p>
          <ul>
            <li><strong>Montant maximum :</strong> 10 000 €.</li>
            <li><strong>Taux :</strong> fixe, 1,5 % hors assurance facultative.</li>
            <li><strong>Durée :</strong> libre, dans la limite de 10 ans.</li>
            <li>
              <strong>Justificatif :</strong> les travaux doivent faire l'objet d'une attestation de
              conformité à l'éco-PTZ.
            </li>
          </ul>
          <p>
            Le prêt est accordé dans la limite de l'enveloppe disponible, sous conditions, et sous
            réserve de l'accord du prêteur. Les conditions peuvent évoluer : vérifiez-les auprès
            d'Action Logement au moment de votre demande.
          </p>

          <h2>Qui peut en bénéficier ?</h2>
          <p>Le prêt « performance énergétique » s'adresse aux personnes qui cumulent :</p>
          <ul>
            <li>un statut de <strong>salarié d'une entreprise du secteur privé non agricole d'au moins 10 salariés</strong> ;</li>
            <li>la qualité de <strong>propriétaire de leur résidence principale</strong>.</li>
          </ul>
          <p>
            Les salariés du secteur agricole relèvent d'un autre produit, le prêt Agri-Travaux, dont
            le plafond est plus élevé. Pour les autres situations (retraité, bailleur, locataire,
            entreprise de moins de 10 salariés), les sources consultées ne permettent pas de
            conclure : renseignez-vous directement auprès d'Action Logement avant de bâtir votre
            plan de financement.
          </p>

          <h2>Quels travaux peut-on financer ?</h2>
          <p>Les travaux finançables couvrent les grandes familles de la rénovation énergétique :</p>
          <ul>
            <li>l'<strong>isolation thermique</strong> (combles, murs, planchers, toiture) ;</li>
            <li>l'installation ou le remplacement d'un <strong>système de chauffage</strong>, par exemple une <a href="/pompe-a-chaleur">pompe à chaleur</a> ;</li>
            <li>l'amélioration de la <strong>ventilation</strong> ;</li>
            <li>certains équipements d'<strong>eau chaude renouvelable</strong>.</li>
          </ul>
          <p>
            Comme pour l'éco-PTZ, la logique est celle de travaux réalisés par des professionnels
            qualifiés : un devis détaillé, établi par une entreprise RGE, est la base de tout
            dossier sérieux.
          </p>

          <h2>Comment faire la demande ?</h2>
          <ol>
            <li>
              <strong>Définissez vos travaux</strong> : faites établir un ou plusieurs devis RGE.
              Si vous hésitez sur les priorités, commencez par un{' '}
              <a href="/dpe-gratuit">diagnostic de votre logement</a>.
            </li>
            <li>
              <strong>Vérifiez votre éligibilité</strong> auprès d'Action Logement (employeur,
              statut de propriétaire occupant).
            </li>
            <li>
              <strong>Déposez votre demande</strong> avec les devis avant de lancer les travaux.
            </li>
            <li>
              <strong>Réalisez les travaux</strong> puis fournissez les justificatifs demandés,
              dont l'attestation de conformité.
            </li>
          </ol>
          <p>
            Prévoyez ce calendrier en amont : une demande déposée trop tard peut retarder le
            démarrage du chantier.
          </p>

          <h2>Prêt Action Logement, éco-PTZ, CEE : comment les articuler ?</h2>
          <p>
            Le prêt Action Logement est avant tout un outil de <strong>trésorerie</strong> : il ne
            réduit pas le prix des travaux mais celui du crédit. Il s'envisage donc en complément
            des aides qui, elles, diminuent la facture :
          </p>
          <ul>
            <li>les <strong>primes CEE</strong>, qui restent le levier principal pour les gestes isolés ;</li>
            <li>la <strong>TVA à 5,5 %</strong> sur les travaux éligibles ;</li>
            <li>l'<strong>éco-PTZ</strong>, prêt sans intérêts, à comparer avant de choisir.</li>
          </ul>
          <p>
            Selon une source consultée, le total des prêts travaux ne peut pas dépasser 10 000 € par
            bénéficiaire ; le cumul avec les autres financements est à confirmer au cas par cas
            auprès d'Action Logement et de votre banque. Pour les rénovations d'ampleur, l'
            Accompagnateur Rénov' vous aide à construire un plan de financement cohérent. Voir
            aussi notre sélection d'<a href="/blog">articles sur les aides à la rénovation</a>.
          </p>

          <h2>Les points de vigilance</h2>
          <ul>
            <li>Ne signez pas un devis avant d'avoir la réponse sur le financement.</li>
            <li>Comparez le coût total du crédit, assurance facultative incluse, avec un éco-PTZ ou un prêt bancaire.</li>
            <li>Méfiez-vous des sites tiers qui annoncent d'autres taux ou plafonds : seule la page officielle d'Action Logement fait foi.</li>
            <li>N'empruntez que ce que votre budget permet de rembourser sereinement.</li>
          </ul>

          <h3>À retenir</h3>
          <p>
            Pour un salarié du privé propriétaire occupant, 10 000 € à 1,5 % sur 10 ans maximum
            peuvent compléter utilement CEE et TVA réduite. C'est un coup de pouce de trésorerie
            simple à mobiliser, à condition d'anticiper la demande et de confirmer son éligibilité.
          </p>

          <p className="text-sm text-gray-500">
            Sources : Action Logement (page « Prêt travaux d'amélioration de la performance
            énergétique ») ; guides de vulgarisation consultés au 22 décembre 2026.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Financez vos travaux sans vous tromper</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Aides, prêts, artisans RGE : RenoHab construit avec vous le plan de financement adapté à votre logement.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer mon DPE
            </a>
            <a href="/#simulator" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Simuler mes aides
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
