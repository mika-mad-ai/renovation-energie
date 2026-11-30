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

const PUBLISHED = '2026-11-30';
const PATH = '/blog/deficit-foncier-21400-decret-novembre-2026-conditions-dpe';

export default function ArticleDeficitFoncierDecretNovembre2026() {
  useSeo({
    title: "Déficit foncier 21 400 € : le décret du 20 novembre 2026 précise les conditions DPE | RenoHab",
    description:
      "Le décret n° 2026-1062 du 17 novembre 2026 détaille les conditions précises du plafond doublé à 21 400 € : deux DPE obligatoires, saut de classe requis et risque de reprise fiscale en cas de non-respect.",
    path: PATH,
    image: '/blog/deficit-foncier-21400-decret-novembre-2026-conditions-dpe.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Déficit foncier 21 400 € : ce que change le décret du 20 novembre 2026 pour les propriétaires bailleurs",
      description:
        "Le décret n° 2026-1062 du 17 novembre 2026 détaille les conditions précises du plafond doublé à 21 400 € : deux DPE obligatoires, saut de classe requis et risque de reprise fiscale en cas de non-respect.",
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
      about: ['Déficit foncier', 'Rénovation énergétique', 'DPE', 'Fiscalité immobilière'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 30 nov. 2026 · Fiscalité
          </p>

          <h1>Déficit foncier 21 400 € : ce que change le décret du 20 novembre 2026 pour les propriétaires bailleurs</h1>

          <img
            src="/blog/deficit-foncier-21400-decret-novembre-2026-conditions-dpe.jpg"
            alt="Propriétaire bailleur consultant un DPE et des documents fiscaux pour la rénovation énergétique"
            className="w-full rounded-xl my-6"
            loading="lazy"
          />

          <p className="lead">
            Publié au Journal officiel le 20 novembre 2026, le décret n° 2026-1062 du 17 novembre
            apporte les précisions réglementaires attendues sur le plafond de déficit foncier majoré
            à 21 400 €. Ce texte est crucial pour tous les propriétaires bailleurs qui envisagent
            des travaux de rénovation énergétique : il fixe les conditions exactes à respecter pour
            bénéficier du doublement du plafond déductible, et encadre le risque de reprise fiscale.
          </p>

          <h2>Rappel : le déficit foncier majoré, c'est quoi ?</h2>
          <p>
            Le déficit foncier permet à un propriétaire bailleur de déduire de son revenu global les
            charges liées à son bien locatif lorsqu'elles dépassent les loyers encaissés. En régime
            de droit commun, ce déficit imputable est plafonné à <strong>10 700 € par an</strong>.
          </p>
          <p>
            Depuis la loi de finances pour 2024, ce plafond est <strong>doublé à 21 400 €</strong>
            {' '}pour les dépenses de rénovation énergétique réalisées sur des logements classés E, F
            ou G. L'article 47 de la loi n° 2026-103 du 19 février 2026 a prolongé ce dispositif
            aux dépenses payées jusqu'au <strong>31 décembre 2027</strong>. Le décret du 17 novembre
            2026 est venu préciser les modalités d'application.
          </p>

          <h2>Ce que le décret change concrètement</h2>

          <h3>1. Deux DPE obligatoires : avant et après travaux</h3>
          <p>
            Pour justifier l'application du plafond majoré, le propriétaire doit désormais produire{' '}
            <strong>deux diagnostics de performance énergétique (DPE) réglementaires</strong> :
          </p>
          <ul>
            <li>Un DPE <em>avant travaux</em> attestant que le logement est classé E, F ou G.</li>
            <li>Un DPE <em>après travaux</em> certifiant que le logement a effectivement changé de classe.</li>
          </ul>
          <p>
            Ces deux DPE doivent être réalisés par un diagnostiqueur certifié. Le DPE après travaux
            doit être établi <em>au plus tard le 31 décembre de l'année d'imputation</em> du
            déficit. Si vous ne pouvez pas le produire à temps, le surplus de déduction (au-delà des
            10 700 €) peut être remis en cause par l'administration fiscale.
          </p>
          <p>
            Vous souhaitez connaître la classe énergétique actuelle de votre logement ?{' '}
            <a href="/dpe-gratuit">Réalisez une estimation de votre DPE en quelques minutes</a> ou
            consultez notre guide sur{' '}
            <a href="/blog/audit-energetique-obligatoire-vente-2026">
              l'audit énergétique obligatoire pour la vente
            </a>.
          </p>

          <h3>2. Un saut de classe énergétique impératif</h3>
          <p>
            Le doublement du plafond n'est pas automatique dès lors que les travaux portent sur un
            logement classé E, F ou G. Le décret confirme qu'il faut <strong>obtenir au moins la
            classe D après travaux</strong>. Autrement dit :
          </p>
          <ul>
            <li>Un logement <strong>G → D ou mieux</strong> : plafond majoré applicable.</li>
            <li>Un logement <strong>G → F</strong> (amélioration insuffisante) : seul le plafond ordinaire de 10 700 € s'applique.</li>
          </ul>
          <p>
            Pour les logements F ou E, le saut jusqu'à la classe D ou C est également requis. Cette
            exigence incite à une <strong>rénovation énergétique complète</strong> plutôt qu'à des
            travaux ponctuels peu performants.
          </p>

          <h3>3. L'obligation de location pendant trois ans</h3>
          <p>
            Le logement doit rester affecté à la location jusqu'au{' '}
            <strong>31 décembre de la troisième année suivant l'imputation</strong> du déficit.
            Exemple : si vous imputez le déficit sur vos revenus 2026 (déclaration en 2027), le bien
            doit rester loué jusqu'au 31 décembre 2029.
          </p>
          <p>
            En cas de vente, de mise en résidence principale ou de vacance prolongée avant cette
            échéance, l'administration peut procéder à une <strong>reprise fiscale</strong> : les
            déductions accordées au-delà du plafond normal sont réintégrées dans les revenus
            imposables de l'année de rupture.
          </p>

          <h2>Seules les dépenses de rénovation énergétique sont concernées</h2>
          <p>
            Le décret lève aussi une ambiguïté fréquente : le passage à 21 400 € ne concerne{' '}
            <strong>que la fraction du déficit générée par les dépenses de rénovation
            énergétique</strong>. Les autres charges déductibles (entretien courant, gestion,
            intérêts d'emprunt) continuent de s'imputer dans les limites habituelles.
          </p>
          <p>
            En pratique, vous devez distinguer dans votre déclaration :
          </p>
          <ul>
            <li><strong>Dépenses de rénovation énergétique éligibles</strong> (isolation, PAC, VMC, menuiseries…) → imputables jusqu'à 21 400 €.</li>
            <li><strong>Autres charges foncières</strong> → imputables dans la limite des 10 700 € de droit commun.</li>
          </ul>
          <p>
            Il est conseillé de faire établir des devis et factures distinctes pour les postes
            énergétiques et les autres travaux, afin de faciliter la justification devant le fisc.
          </p>

          <h2>Exemple chiffré : un appartement F à Paris</h2>
          <p>
            Un propriétaire bailleur dispose d'un appartement classé <strong>F</strong> à Paris,
            loué 12 000 € de loyers annuels. Il engage 30 000 € de travaux (isolation par
            l'intérieur + remplacement de la chaudière gaz par une pompe à chaleur air/eau), ce qui
            fait passer le logement en <strong>classe C</strong>.
          </p>
          <ul>
            <li>Charges foncières (hors rénovation) : 3 000 €</li>
            <li>Dépenses rénovation énergétique : 30 000 €</li>
            <li>Total des charges : 33 000 €</li>
            <li>Déficit foncier total : 33 000 − 12 000 = <strong>21 000 €</strong></li>
          </ul>
          <p>
            Avec le plafond majoré à 21 400 €, la quasi-totalité du déficit est imputable sur le
            revenu global dès 2026 (les 21 000 € passant sous le plafond de 21 400 €). Sans ce
            dispositif, seuls 10 700 € auraient été déductibles la première année, le solde étant
            reporté sur les revenus fonciers des années suivantes.
          </p>

          <h2>Comment en bénéficier : la checklist en 5 étapes</h2>
          <ol>
            <li>Faire réaliser un <strong>DPE avant travaux</strong> par un diagnostiqueur certifié.</li>
            <li>Lancer des travaux de rénovation énergétique par un artisan <strong>RGE</strong> (obligatoire pour les CEE, conseillé pour justifier la nature des dépenses).</li>
            <li>Vérifier que le logement atteint au moins la <strong>classe D</strong> grâce au DPE après travaux.</li>
            <li>Conserver tous les justificatifs : DPE avant/après, factures détaillées, contrat de bail.</li>
            <li>Reporter le déficit sur votre déclaration de revenus 2026 (formulaire 2044) et vous assurer de maintenir la location jusqu'à fin 2029.</li>
          </ol>
          <p>
            Ce dispositif peut se cumuler avec l'<strong>éco-PTZ</strong> (jusqu'à 50 000 €) pour
            financer les travaux, et avec la <strong>TVA à 5,5 %</strong> sur les prestations des
            artisans RGE. Retrouvez tous les dispositifs cumulables dans notre{' '}
            <a href="/blog">guide complet de la rénovation énergétique</a>.
          </p>

          <h2>Quelle différence avec l'article publié en octobre ?</h2>
          <p>
            Notre{' '}
            <a href="/blog/deficit-foncier-renovation-energetique-2026">
              article d'octobre 2026 sur le déficit foncier
            </a>{' '}
            présentait le cadre général du dispositif. Le décret du 20 novembre 2026 est venu
            préciser trois points jusque-là ambigus : l'obligation de produire <em>deux</em> DPE
            (et non un seul), l'exigence d'atteindre au moins la classe D (et non simplement une
            amélioration quelconque), et le risque explicite de reprise fiscale en cas de remise en
            cause de la location. Ces précisions changent concrètement la façon dont les propriétaires
            doivent structurer leurs travaux et leur documentation.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">
            Faites évaluer votre DPE et vos aides gratuitement
          </h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab accompagne les propriétaires bailleurs dans le montage de leur dossier : DPE,
            plan de travaux, CEE, éco-PTZ et optimisation fiscale du déficit foncier.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/dpe-gratuit"
              className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all"
            >
              Estimer mon DPE
            </a>
            <a
              href="/pompe-a-chaleur"
              className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all"
            >
              Étudier une pompe à chaleur
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
