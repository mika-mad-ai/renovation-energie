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

const PUBLISHED = '2026-12-02';
const PATH = '/blog/isolation-couplage-chauffage-maprimerenov-2027';

export default function ArticleIsolationCopulageChaufMPR2027() {
  useSeo({
    title: "Isolation + chauffage couplés : la nouvelle règle MaPrimeRénov' dès le 1er janvier 2027 | RenoHab",
    description:
      "À partir du 1er janvier 2027, MaPrimeRénov' ne financera plus l'isolation seule en maison individuelle : il faudra coupler les travaux à un changement de chauffage. Ce qui change, les alternatives, et pourquoi agir avant le 31 décembre 2026.",
    path: PATH,
    image: '/blog/isolation-couplage-chauffage-maprimerenov-2027.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Isolation + chauffage couplés : la nouvelle règle MaPrimeRénov' dès le 1er janvier 2027",
      description:
        "À partir du 1er janvier 2027, MaPrimeRénov' ne financera plus l'isolation seule en maison individuelle : il faudra coupler les travaux à un changement de chauffage. Ce qui change, les alternatives, et pourquoi agir avant le 31 décembre 2026.",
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
      about: ['MaPrimeRénov', 'Isolation thermique', 'Rénovation énergétique', 'Chauffage'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 2 décembre 2026 · Aides &amp; financement
          </p>

          <h1>Isolation + chauffage couplés : la nouvelle règle MaPrimeRénov' dès le 1er janvier 2027</h1>

          <img
            src="/blog/isolation-couplage-chauffage-maprimerenov-2027.jpg"
            alt="Artisan posant de l'isolant dans des combles perdus lors d'une rénovation énergétique"
            className="w-full rounded-xl shadow-card mb-8"
            loading="eager"
          />

          <p className="lead">
            Vous prévoyez d'isoler vos combles, vos murs ou votre plancher bas grâce à MaPrimeRénov' ?
            À partir du <strong>1er janvier 2027</strong>, les règles changent profondément pour les
            maisons individuelles : l'isolation seule (geste unique) ne sera plus finançable par
            MaPrimeRénov'. Il faudra obligatoirement coupler ces travaux à un changement de système
            de chauffage éligible. Voici tout ce que vous devez savoir — et pourquoi le mois de
            décembre 2026 est décisif.
          </p>

          <h2>Qu'est-ce que la règle de couplage isolation-chauffage ?</h2>
          <p>
            Jusqu'au 31 décembre 2026, il est possible d'obtenir MaPrimeRénov' pour un seul geste
            d'isolation : isolation des combles perdus, isolation des murs par l'extérieur (ITE) ou
            l'intérieur (ITI), isolation du plancher bas, ou remplacement de fenêtres. Ces travaux
            sont financés indépendamment de tout autre chantier.
          </p>
          <p>
            À partir du <strong>1er janvier 2027</strong>, selon les annonces du gouvernement et les
            textes en cours d'adoption, les <strong>demandes de prime déposées pour des maisons
            individuelles</strong> devront obligatoirement associer l'isolation à au moins un
            équipement de chauffage performant éligible. En d'autres termes : financer l'isolation
            seule via MaPrimeRénov' ne sera plus possible pour ce type de logement.
          </p>
          <p className="text-sm bg-amber-50 border border-amber-200 rounded-lg p-4 not-prose">
            <strong>Important :</strong> cette règle est annoncée dans le cadre du projet de loi de
            finances pour 2027 et d'un décret d'application attendu. Elle n'est pas encore définitivement
            inscrite dans les textes. Vérifiez les mises à jour sur{' '}
            <a href="https://www.maprimerenov.gouv.fr" target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-semibold">maprimerenov.gouv.fr</a>{' '}
            avant tout dépôt de dossier.
          </p>

          <h2>Quels travaux sont concernés ?</h2>
          <p>
            Les gestes d'isolation qui ne seront plus finançables en monogeste en maison individuelle
            dès 2027 sont notamment :
          </p>
          <ul>
            <li>Isolation des combles perdus ou aménagés (sarking)</li>
            <li>Isolation des murs par l'extérieur (ITE) ou par l'intérieur (ITI)</li>
            <li>Isolation du plancher bas ou du vide sanitaire</li>
            <li>Isolation de la toiture-terrasse</li>
            <li>Remplacement des fenêtres et portes-fenêtres</li>
          </ul>
          <p>
            Pour continuer à bénéficier de MaPrimeRénov', il faudra coupler ces travaux à au moins
            un équipement de chauffage éligible, parmi lesquels :
          </p>
          <ul>
            <li>Une <a href="/pompe-a-chaleur">pompe à chaleur air/eau ou géothermique</a></li>
            <li>Un chauffe-eau thermodynamique</li>
            <li>Un poêle à granulés ou une chaudière biomasse</li>
            <li>Un système solaire thermique combiné</li>
          </ul>

          <h2>Pourquoi cette nouvelle règle ?</h2>
          <p>
            L'objectif du gouvernement est d'orienter les aides vers des rénovations plus efficaces
            sur le plan énergétique. Isoler un logement sans changer un vieux système de chauffage
            au fioul ou au gaz limite les gains réels sur la facture et les émissions. En couplant
            les deux, on optimise à la fois l'enveloppe du bâtiment et la production de chaleur.
          </p>
          <p>
            Cette logique s'inscrit dans la continuité des réformes engagées depuis septembre 2026,
            qui ont déjà réorienté MaPrimeRénov' vers les rénovations d'ampleur pour les passoires
            thermiques. Le geste unique d'isolation était considéré comme insuffisant pour atteindre
            les objectifs climatiques de la France.
          </p>

          <h2>Quelles alternatives si l'isolation seule est prévue ?</h2>
          <h3>1. Les certificats d'économies d'énergie (CEE / prime énergie)</h3>
          <p>
            Les primes CEE, versées par les fournisseurs d'énergie, restent disponibles pour les
            gestes d'isolation seuls, indépendamment de MaPrimeRénov'. Selon le geste et votre
            profil de revenus, elles peuvent couvrir une partie significative du coût des travaux.
            Ces primes sont cumulables avec l'éco-PTZ.
          </p>

          <h3>2. L'éco-PTZ (prêt à taux zéro)</h3>
          <p>
            L'éco-PTZ reste accessible pour financer un geste unique d'isolation jusqu'à 15 000 €
            (jusqu'à 50 000 € pour un bouquet de travaux), sans condition de ressources. Il se
            rembourse sur 15 à 20 ans sans intérêts et est cumulable avec les CEE.
          </p>

          <h3>3. La TVA à 5,5 %</h3>
          <p>
            Quelle que soit la réforme des aides, la TVA réduite à 5,5 % s'applique à tous les
            travaux de rénovation énergétique réalisés par un artisan RGE dans une résidence
            principale ou secondaire. C'est un avantage systématique qui représente en moyenne
            12 à 15 % d'économie sur la main-d'œuvre et les fournitures.
          </p>

          <h2>Que faire avant le 31 décembre 2026 ?</h2>
          <p>
            Si votre projet porte uniquement sur de l'isolation et que vous ne souhaitez pas (encore)
            changer de système de chauffage, <strong>déposer votre dossier MaPrimeRénov' avant le
            31 décembre 2026</strong> vous permet de rester soumis aux règles actuelles, plus
            souples. Les dossiers déposés avant cette date conservent les conditions d'attribution
            en vigueur en 2026.
          </p>
          <p>
            Pour cela, il faut :
          </p>
          <ul>
            <li>Vérifier votre éligibilité avec un <a href="/dpe-gratuit">DPE à jour</a></li>
            <li>Choisir un artisan certifié RGE (Reconnu Garant de l'Environnement)</li>
            <li>Obtenir un devis signé avant le dépôt du dossier</li>
            <li>
              Soumettre la demande en ligne sur{' '}
              <a href="https://www.maprimerenov.gouv.fr" target="_blank" rel="noopener noreferrer">
                maprimerenov.gouv.fr
              </a>{' '}
              <em>avant</em> le début des travaux
            </li>
          </ul>
          <p>
            Le délai de traitement par l'Anah étant de plusieurs semaines, ne tardez plus : avec les
            fêtes de fin d'année, les artisans et les conseillers France Rénov' sont très sollicités
            en décembre.
          </p>

          <h2>Et si je veux coupler isolation et chauffage dès maintenant ?</h2>
          <p>
            C'est en réalité la stratégie la plus rentable. Un projet combinant isolation et pompe
            à chaleur air/eau, par exemple, peut atteindre des aides de 40 à 60 % du coût total
            pour un ménage aux revenus intermédiaires, grâce au cumul MaPrimeRénov' + CEE. Et les
            économies sur la facture de chauffage peuvent dépasser 70 % par an pour un logement
            sortant d'un fioul ou d'un gaz de ville énergivore.
          </p>
          <p>
            Découvrez <a href="/pompe-a-chaleur">toutes les options de pompe à chaleur éligibles</a> ou
            consultez notre <a href="/blog">bibliothèque d'articles</a> pour comparer les solutions
            (granulés bois, chauffe-eau thermodynamique, VMC double flux…).
          </p>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Agir avant le 31 décembre 2026</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab monte votre dossier MaPrimeRénov' et coordonne un artisan RGE — pour que vos
            travaux d'isolation soient financés aux conditions actuelles.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer mon DPE gratuitement
            </a>
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Explorer les PAC éligibles
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
