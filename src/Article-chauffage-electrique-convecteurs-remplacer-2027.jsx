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
        <p className="text-gray-400">Votre Rénovation Énergétique, Simplifiée &amp; Financée.</p>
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

const PUBLISHED = '2026-12-27';
const PATH = '/blog/chauffage-electrique-convecteurs-remplacer-2027';

export default function ArticleChauffageElectriqueConvecteurs2027() {
  useSeo({
    title: "Convecteurs électriques : faut-il les remplacer par une pompe à chaleur ou des radiateurs récents ? | RenoHab",
    description:
      "Chauffage tout électrique : pourquoi les vieux convecteurs coûtent cher, quelles alternatives (radiateurs récents, PAC air/air, PAC air/eau) et ce qu'il faut savoir sur les aides avant de vous décider.",
    path: PATH,
    image: '/blog/chauffage-electrique-convecteurs-remplacer-2027.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: "Convecteurs électriques : faut-il les remplacer par une pompe à chaleur ou des radiateurs récents ?",
      description:
        "Chauffage tout électrique : pourquoi les vieux convecteurs coûtent cher, quelles alternatives (radiateurs récents, PAC air/air, PAC air/eau) et ce qu'il faut savoir sur les aides avant de vous décider.",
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
      about: ['Chauffage électrique', 'Convecteurs', 'Pompe à chaleur', 'Rénovation énergétique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 27 décembre 2026 · Chauffage
          </p>

          <h1>Convecteurs électriques : faut-il les remplacer par une pompe à chaleur ou des radiateurs récents ?</h1>

          <img
            src="/blog/chauffage-electrique-convecteurs-remplacer-2027.jpg"
            alt="Intérieur d'un logement chauffé à l'électricité"
            className="w-full rounded-xl object-cover max-h-80 !mt-6 !mb-8"
            loading="eager"
          />

          <p className="lead">
            Beaucoup de logements, surtout des années 1970 à 2000, sont chauffés par de simples
            convecteurs électriques. Pratiques à installer, ils sont pourtant parmi les systèmes les
            moins efficaces : chaque kilowattheure consommé donne au mieux un kilowattheure de
            chaleur. Avec l'hiver et la facture qui pèse, faut-il les remplacer, et par quoi ?
          </p>

          <h2>Pourquoi les convecteurs coûtent cher à l'usage</h2>
          <p>
            Un convecteur fonctionne par effet Joule : il transforme l'électricité en chaleur à
            raison de 1 pour 1. Une pompe à chaleur, elle, capte de la chaleur dans l'air ou dans
            le sol : l'
            <a href="https://agirpourlatransition.ademe.fr/particuliers/amenager-maison/chauffer/pompe-chaleur" target="_blank" rel="noopener noreferrer">ADEME</a>{' '}
            la présente comme 3 à 4 fois plus efficace qu'un radiateur électrique ou une chaudière,
            à condition qu'elle soit bien dimensionnée, réglée et installée. À cela s'ajoutent les
            défauts classiques des vieux convecteurs : régulation sommaire, chaleur sèche et
            inégale, températures qui varient d'une pièce à l'autre.
          </p>

          <h2>Les trois options principales</h2>
          <h3>1. Des radiateurs électriques récents</h3>
          <p>
            C'est la solution la plus simple et la moins chère à poser, sans travaux lourds.
            <a href="https://france-renov.gouv.fr/renovation/chauffage/electrique-radiateurs-maison" target="_blank" rel="noopener noreferrer"> France Rénov'</a>{' '}
            recommande, si vous gardez un chauffage électrique à effet Joule, des modèles récents à
            régulation performante plutôt que des convecteurs basiques. Le gain reste toutefois
            limité face à une pompe à chaleur : vous continuez à consommer 1 kWh pour 1 kWh de
            chaleur. Pour les détails, lisez notre guide sur les{' '}
            <a href="/blog/radiateurs-inertie-aides-2026">radiateurs à inertie</a>.
          </p>
          <h3>2. Une pompe à chaleur air/air</h3>
          <p>
            Sans réseau d'eau chaude à créer, elle s'installe plus facilement dans un logement
            tout électrique et peut aussi rafraîchir l'été. L'ADEME indique qu'elle convient au
            remplacement d'un chauffage électrique et améliore le rendement de l'installation.
            Attention : elle n'ouvre en principe droit ni à MaPrimeRénov' ni à l'éco-PTZ, mais une
            aide via les certificats d'économies d'énergie (CEE) peut exister selon les
            performances du modèle. Voir notre article sur la{' '}
            <a href="/blog/pompe-a-chaleur-air-air-reversible-aides-2026">PAC air/air réversible</a>.
          </p>
          <h3>3. Une pompe à chaleur air/eau</h3>
          <p>
            Elle chauffe l'eau d'un circuit de chauffage central : il faut donc des radiateurs à
            eau ou un plancher chauffant. Dans un logement équipé seulement de convecteurs, il faut
            créer ce réseau : c'est un chantier plus lourd et plus coûteux, à réserver en général
            à une rénovation d'ampleur ou à une maison où l'on refait les sols et les murs. Elle
            apporte en revanche le meilleur rendement et peut produire l'eau chaude sanitaire.
            Consultez notre page{' '}
            <a href="/pompe-a-chaleur">pompe à chaleur</a> et le guide sur la{' '}
            <a href="/blog/pompe-a-chaleur-air-eau-prix-aides-2026">PAC air/eau : prix et aides</a>.
          </p>

          <h2>Quelle économie espérer ?</h2>
          <p>
            Pour fixer un ordre d'idées, l'ADEME publie un comparatif estimant environ 5 000 kWh
            par an pour un chauffage tout électrique contre environ 2 500 kWh pour une pompe à
            chaleur performante, soit une économie estimée à 500 € par an dans son exemple. Votre
            résultat dépend de la surface, du climat, de l'isolation et de l'usage : ce chiffre est
            une illustration, pas une promesse.
          </p>

          <h2>Isoler avant (ou en même temps)</h2>
          <p>
            Changer de chauffage dans une maison qui fuit revient à remplir un seau percé. Une
            pompe à chaleur se dimensionne sur les déperditions du logement : mieux vaut isoler
            d'abord les combles, les murs et les ouvertures pour retenir une puissance plus
            faible, donc un équipement moins cher et une facture réduite. Voir notre{' '}
            <a href="/blog/ordre-travaux-renovation-energetique-2026">ordre des travaux</a>.
          </p>

          <h2>Les questions à se poser avant de choisir</h2>
          <ul>
            <li>Mon logement dispose-t-il déjà d'un réseau de chauffage à eau ?</li>
            <li>Quelle est ma classe énergétique actuelle ? Un <a href="/dpe-gratuit">DPE gratuit</a> donne un premier repère.</li>
            <li>Puis-je installer une unité extérieure (copropriété, règles d'urbanisme, voisinage) ?</li>
            <li>Mon abonnement et mon compteur sont-ils adaptés à la puissance électrique ?</li>
            <li>Quelles aides s'appliquent à mon cas, et l'artisan est-il RGE ?</li>
          </ul>

          <h2>Aides : vérifiez avant de signer</h2>
          <p>
            Les aides évoluent en ce début 2027 et dépendent du type d'équipement, des revenus et
            de la situation du logement. Ne signez aucun devis avant d'avoir confirmé votre
            éligibilité auprès de France Rénov' ou d'un accompagnateur agréé, car certaines primes
            exigent une demande préalable. Retrouvez nos repères dans l'article{' '}
            <a href="/blog">blog RenoHab</a>.
          </p>
          <p>
            <em>Cet article est informatif : les performances et aides varient selon les
            équipements et les dispositifs en vigueur.</em>
          </p>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Un chauffage électrique à remplacer ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            DPE, bilan de déperditions, choix du système et montage des aides : RenoHab vous accompagne de A à Z.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer mon DPE gratuitement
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
