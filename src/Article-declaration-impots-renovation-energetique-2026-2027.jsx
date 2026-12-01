import React from 'react';
import useSeo from './useSeo';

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

const PUBLISHED = '2026-12-01';
const PATH = '/blog/declaration-impots-renovation-energetique-2026-2027';

export default function ArticleDeclarationImpotsRenovation20262027() {
  useSeo({
    title: "Rénovation énergétique et impôts 2026-2027 : quoi déclarer, quoi optimiser avant le 31 décembre | RenoHab",
    description:
      "Déficit foncier doublé à 21 400 €, aides non imposables, TVA 5,5 % : le guide complet pour optimiser votre déclaration fiscale après des travaux de rénovation énergétique et ce que vous devez faire avant le 31 décembre 2026.",
    path: PATH,
    image: '/blog/declaration-impots-renovation-energetique-2026-2027.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Rénovation énergétique et impôts 2026-2027 : quoi déclarer, quoi optimiser avant le 31 décembre",
      description:
        "Déficit foncier doublé à 21 400 €, aides non imposables, TVA 5,5 % : le guide complet pour optimiser votre déclaration fiscale après des travaux de rénovation énergétique.",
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
      about: ['Rénovation énergétique', 'Déficit foncier', 'Fiscalité immobilière', 'Impôts 2027'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 1er déc. 2026 · Fiscalité
          </p>

          <h1>Rénovation énergétique et impôts 2026-2027 : quoi déclarer, quoi optimiser avant le 31 décembre</h1>

          <img
            src="/blog/declaration-impots-renovation-energetique-2026-2027.jpg"
            alt="Propriétaire consultant ses documents fiscaux et factures de travaux de rénovation énergétique"
            className="w-full rounded-2xl my-6 object-cover"
            style={{ maxHeight: '420px' }}
            loading="lazy"
          />

          <p className="lead">
            Vous avez fait des travaux de rénovation énergétique en 2026 ? Décembre est le mois
            clé : certaines démarches fiscales doivent être finalisées avant le 31 décembre pour
            s'appliquer à votre déclaration de revenus de 2027 (revenus 2026). Ce guide vous
            explique ce que vous devez faire maintenant, ce que vous n'avez pas à déclarer — et
            les avantages fiscaux réels auxquels vous avez droit.
          </p>

          <h2>Propriétaires bailleurs : le déficit foncier doublé à 21 400 € — agissez avant le 31 décembre</h2>
          <p>
            C'est l'avantage fiscal le plus puissant de 2026 pour les propriétaires qui mettent
            leur logement en location. Le déficit foncier permet de <strong>déduire les dépenses de
            travaux de votre revenu global</strong>, dans la limite normalement fixée à 10 700 €/an.
            Mais depuis 2023, ce plafond a été <strong>temporairement doublé à 21 400 €/an</strong>
            pour les travaux de rénovation énergétique, et ce dispositif a été{' '}
            <strong>prolongé jusqu'au 31 décembre 2027</strong> par la loi de finances 2026.
          </p>

          <h3>Conditions à remplir pour le plafond doublé</h3>
          <ul>
            <li>Le logement doit être classé <strong>E, F ou G</strong> avant travaux.</li>
            <li>Après travaux, il doit atteindre au moins la classe <strong>D</strong> (et idéalement A, B ou C).</li>
            <li>Un <strong>DPE réalisé avant les travaux</strong> et un autre <strong>après les travaux</strong> sont obligatoires pour justifier l'amélioration.</li>
            <li>Vous devez être soumis au <strong>régime réel</strong> des revenus fonciers (et non au micro-foncier).</li>
            <li>Les travaux doivent être <strong>payés avant le 31 décembre 2026</strong> pour être imputés sur les revenus 2026.</li>
          </ul>

          <p>
            Ce dernier point est crucial : si votre chantier est terminé mais que vous n'avez pas
            encore réglé les factures, faites-le avant la fin du mois. La date qui compte, c'est
            celle du paiement effectif, pas celle de la facture ni de la fin des travaux.
          </p>

          <h3>Comment le déclarer : le formulaire 2044</h3>
          <p>
            Lors de votre déclaration de revenus 2027 (sur les revenus 2026), vous remplirez le{' '}
            <strong>formulaire n°2044</strong> (déclaration des revenus fonciers — régime réel).
            Les dépenses de travaux de rénovation énergétique s'inscrivent dans la rubrique
            «{' '}dépenses de travaux{' '}». Si vos charges dépassent vos loyers, vous
            constatez un déficit foncier, imputable sur votre revenu global dans la limite du
            plafond applicable (10 700 € en règle générale, 21 400 € si les conditions DPE sont
            réunies).
          </p>
          <p>
            Pour bénéficier du plafond doublé, conservez précieusement :{' '}
            les <strong>DPE avant et après travaux</strong>, toutes les <strong>factures
            acquittées</strong>, et les <strong>attestations RGE</strong> de vos artisans.
          </p>

          <h2>Ce que vous n'avez PAS à déclarer comme revenus</h2>
          <p>
            Une idée reçue fréquente : les primes perçues pour vos travaux seraient imposables.
            C'est faux dans la quasi-totalité des cas.
          </p>
          <ul>
            <li>
              <strong>MaPrimeRénov'</strong> : non imposable. La prime versée par l'Anah est
              exonérée d'impôt sur le revenu, qu'il s'agisse de la résidence principale ou d'un
              logement locatif.
            </li>
            <li>
              <strong>Primes CEE</strong> (Certificats d'Économies d'Énergie) : non imposables
              pour les particuliers (ni IR ni cotisations sociales).
            </li>
            <li>
              <strong>Chèque énergie</strong> : non imposable, versé automatiquement.
            </li>
            <li>
              <strong>Éco-PTZ</strong> : c'est un prêt sans intérêts, pas un revenu — aucune
              incidence sur votre déclaration.
            </li>
          </ul>
          <p>
            En revanche, si vous êtes propriétaire bailleur, les primes MaPrimeRénov' et CEE
            reçues pour un bien locatif doivent être <strong>retranchées du montant des travaux</strong>{' '}
            déductibles (vous ne pouvez pas déduire la partie déjà financée par une aide).
          </p>

          <h2>Résidence principale : pas de déduction, mais une TVA réduite sans démarche</h2>
          <p>
            Pour votre résidence principale, il n'existe plus de crédit d'impôt spécifique sur les
            travaux de rénovation énergétique depuis la suppression du CITE (Crédit d'Impôt
            Transition Énergétique) fin 2020. Les travaux réalisés ne sont donc pas déductibles de
            votre impôt sur le revenu.
          </p>
          <p>
            En revanche, la <strong>TVA à 5,5 %</strong> (au lieu de 10 % ou 20 %) s'applique
            directement sur vos factures d'artisan, sans démarche fiscale de votre part. Vous avez
            déjà bénéficié de cet avantage si votre devis a été établi avec le taux réduit. Aucune
            ligne à remplir dans votre déclaration de revenus.
          </p>

          <h2>Propriétaires bailleurs : Loc'Avantages, un complément méconnu</h2>
          <p>
            Si vous avez signé une <strong>convention Anah</strong> (dans le cadre de
            «{' '}Loc'Avantages{' '}») pour louer votre bien à un loyer inférieur au marché,
            vous bénéficiez d'une <strong>déduction fiscale supplémentaire de 15 à 65 %</strong>
            sur vos revenus locatifs, selon le niveau de loyer pratiqué. Ce dispositif se cumule
            avec le déficit foncier et avec MaPrimeRénov' bailleur. Les conventions signées en 2026
            ouvrent droit à la déduction dès la déclaration 2027.
          </p>

          <h2>Exonération de taxe foncière : dernière chance pour certains logements</h2>
          <p>
            Certaines communes accordent une <strong>exonération partielle ou totale de taxe
            foncière</strong> (jusqu'à 100 % pendant 3 ans) aux propriétaires ayant réalisé des
            travaux d'économies d'énergie. Pour en bénéficier dès 2027, vous devez en faire la
            demande auprès de votre centre des impôts <strong>avant le 1er janvier 2027</strong>.
            Renseignez-vous rapidement auprès de votre service des impôts local — toutes les
            communes n'appliquent pas ce dispositif, mais là où il existe, il peut représenter
            plusieurs centaines d'euros d'économies.
          </p>

          <h2>Checklist avant le 31 décembre 2026</h2>
          <ul>
            <li>✅ Régler toutes les factures de travaux de rénovation énergétique (pour imputer le déficit foncier en 2026).</li>
            <li>✅ Vérifier que vous avez bien un DPE avant travaux et en commander un après travaux si le chantier est terminé.</li>
            <li>✅ Conserver les attestations RGE de vos artisans.</li>
            <li>✅ Contacter votre centre des impôts pour l'exonération de taxe foncière si vous êtes éligible.</li>
            <li>✅ Vérifier si votre régime foncier (micro-foncier ou réel) est adapté à votre situation — un propriétaire avec beaucoup de charges a souvent intérêt à opter pour le régime réel.</li>
          </ul>

          <p>
            En tant qu'<a href="/blog/renovation-ampleur-2026-accompagnateur-renov">Accompagnateur Rénov' agréé</a>,
            RenoHab vous aide à constituer votre dossier de travaux, à optimiser le montage des
            aides et à produire les documents nécessaires (DPE, attestations) pour sécuriser votre
            situation fiscale. N'hésitez pas à utiliser notre{' '}
            <a href="/#simulateur">simulateur d'aides</a> pour estimer le montant des primes
            auxquelles vous avez droit.
          </p>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Optimisez vos aides avant le 31 décembre</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Audit énergétique, montage des dossiers MaPrimeRénov' et CEE, DPE post-travaux :
            RenoHab vous accompagne pour maximiser vos aides et sécuriser votre fiscalité 2026.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer mon DPE
            </a>
            <a href="/#simulateur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Simuler mes aides
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
