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

const PUBLISHED = '2026-12-10';
const PATH = '/blog/eco-ptz-2027-financement-renovation-apres-maprimerenov';

export default function ArticleEcoPtz2027FinancementRenovationApresMaprimerenov() {
  useSeo({
    title: "Éco-PTZ 2027 : votre prêt sans intérêts face aux coupes de MaPrimeRénov' | RenoHab",
    description:
      "MaPrimeRénov' par geste réduite, PAC vers les CEE : en 2027, l'éco-PTZ devient le pilier du financement de la rénovation. Jusqu'à 50 000 € sans intérêts, sans conditions de revenus. Guide complet.",
    path: PATH,
    image: '/blog/eco-ptz-2027-financement-renovation-apres-maprimerenov.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Éco-PTZ 2027 : votre prêt sans intérêts face aux coupes de MaPrimeRénov'",
      description:
        "MaPrimeRénov' par geste réduite, PAC vers les CEE : en 2027, l'éco-PTZ devient le pilier du financement de la rénovation. Jusqu'à 50 000 € sans intérêts, sans conditions de revenus. Guide complet.",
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
      about: ['Éco-PTZ', 'Financement rénovation énergétique', 'MaPrimeRénov 2027', 'Prêt à taux zéro'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 10 décembre 2026 · Financement
          </p>

          <h1>Éco-PTZ 2027 : votre prêt sans intérêts face aux coupes de MaPrimeRénov'</h1>

          <img
            src="/blog/eco-ptz-2027-financement-renovation-apres-maprimerenov.jpg"
            alt="Maison rénovée finançée par l'éco-PTZ — prêt à taux zéro rénovation énergétique 2027"
            className="w-full rounded-xl shadow-md mb-8"
            loading="lazy"
          />

          <p>
            Depuis le 1er septembre 2026, MaPrimeRénov' par geste ne finance plus l'isolation, les fenêtres ni la VMC. À partir du 1er janvier 2027, les pompes à chaleur en geste unique basculent vers les primes CEE, avec un budget dédié divisé par trois dans le projet de loi de finances 2027 adopté par le Sénat le 9 décembre 2026. Dans ce contexte de rétrécissement des aides directes, <strong>l'éco-prêt à taux zéro (éco-PTZ) s'impose comme le levier de financement central pour les années à venir.</strong>
          </p>

          <p>
            Contrairement aux subventions qui varient selon les revenus et les travaux éligibles du moment, l'éco-PTZ reste accessible <strong>à tous les propriétaires, sans condition de ressources</strong>, pour financer les travaux que MaPrimeRénov' ne couvre plus. Voici ce qu'il faut savoir pour en profiter efficacement en 2027.
          </p>

          <h2>L'éco-PTZ en bref : jusqu'à 50 000 € sans intérêts</h2>

          <p>
            L'éco-prêt à taux zéro (éco-PTZ) permet de financer des travaux de rénovation énergétique <strong>sans payer d'intérêts</strong>, quelle que soit votre tranche d'imposition. L'État compense les intérêts directement auprès des banques partenaires.
          </p>

          <ul>
            <li><strong>Montant maximum :</strong> 50 000 € pour une rénovation globale (saut d'au moins 2 classes DPE) ; 30 000 € pour 1 ou 2 gestes combinés ; 15 000 € pour un geste unique.</li>
            <li><strong>Durée de remboursement :</strong> jusqu'à 15 ans pour un geste unique, 20 ans pour une rénovation d'ampleur.</li>
            <li><strong>Conditions de revenus :</strong> aucune — l'éco-PTZ est ouvert à tous les propriétaires occupants et bailleurs.</li>
            <li><strong>Logement concerné :</strong> résidence principale ou secondaire, achevée avant le 1er janvier 1990 (ou avant le 1er janvier 2001 dans certains cas).</li>
            <li><strong>Artisan :</strong> obligatoirement certifié <a href="/blog/choisir-artisan-rge-2026">RGE (Reconnu Garant de l'Environnement)</a>.</li>
          </ul>

          <h2>Pourquoi l'éco-PTZ devient indispensable en 2027</h2>

          <h3>MaPrimeRénov' par geste : un périmètre drastiquement réduit</h3>

          <p>
            Jusqu'au 31 août 2026, MaPrimeRénov' par geste finançait une dizaine de types de travaux : isolation des combles, des murs, des fenêtres, VMC double flux, chauffe-eau thermodynamique, poêle à bois, etc. Depuis le 1er septembre 2026, seuls trois gestes restent éligibles au parcours par geste : la pompe à chaleur (PAC), le raccordement à un réseau de chaleur urbain, et l'audit énergétique couplé à un parcours d'ampleur.
          </p>

          <p>
            Et à partir du 1er janvier 2027, le <strong>PLF 2027 — voté par le Sénat le 9 décembre 2026 — retire également les PAC en geste unique de MaPrimeRénov'</strong>, les faisant basculer vers les primes CEE. <a href="/blog/plan-electrification-pac-guichet-unique-2027">Un guichet unique CEE prend le relais</a>, avec des montants de 4 200 à 11 500 € selon les revenus, mais le budget dédié à MaPrimeRénov' par geste tombe à 133 millions d'euros pour 2027, contre plus de 400 millions en 2026.
          </p>

          <h3>L'éco-PTZ couvre précisément ce que MaPrimeRénov' ne finance plus</h3>

          <p>
            C'est là l'atout décisif de l'éco-PTZ : <strong>la liste des travaux éligibles est large et stable</strong>, indépendante des réformes annuelles de MaPrimeRénov'. En 2027, vous pouvez financer via l'éco-PTZ :
          </p>

          <ul>
            <li>L'isolation thermique des murs (ITE ou ITI), des combles, du plancher bas et de la toiture-terrasse</li>
            <li>Le remplacement des fenêtres et portes-fenêtres</li>
            <li>L'installation d'une VMC double flux ou hygroréglable</li>
            <li>L'installation d'une pompe à chaleur ou d'une chaudière biomasse</li>
            <li>Le raccordement à un réseau de chaleur</li>
            <li>Un chauffe-eau thermodynamique ou solaire individuel</li>
            <li>Un système de régulation du chauffage (thermostat programmable)</li>
          </ul>

          <p>
            En d'autres termes : tous les travaux que MaPrimeRénov' par geste ne couvre plus depuis septembre 2026 restent finançables par l'éco-PTZ.
          </p>

          <h2>Comment cumuler l'éco-PTZ avec les autres aides en 2027</h2>

          <h3>Éco-PTZ + primes CEE : la combinaison de base</h3>

          <p>
            L'éco-PTZ et les <a href="/blog/cee-2026-prime-energie-comment-en-profiter">primes CEE</a> se cumulent librement. Concrètement, pour des travaux d'isolation à 10 000 € :
          </p>

          <ul>
            <li>Prime CEE (par un obligé comme EDF ou Engie) : environ 1 500 à 3 000 € selon les revenus</li>
            <li>TVA à 5,5 % : économie d'environ 1 500 € sur la facture</li>
            <li>Éco-PTZ : jusqu'à 15 000 € pour financer le solde restant à zéro intérêt</li>
          </ul>

          <p>
            Résultat : un ménage qui isole ses combles perdus peut ne pas sortir un euro de sa poche la première année, en combinant la prime CEE perçue immédiatement et l'éco-PTZ remboursé sur 15 ans.
          </p>

          <h3>Éco-PTZ + MaPrimeRénov' rénovation d'ampleur : la stratégie maximale</h3>

          <p>
            Pour une <a href="/blog/renovation-ampleur-2026-accompagnateur-renov">rénovation d'ampleur</a> (saut d'au moins 2 classes DPE), il est possible de cumuler MaPrimeRénov' ampleur (jusqu'à 70 000 € pour les ménages très modestes) et un éco-PTZ jusqu'à 50 000 €. Cette combinaison peut couvrir la quasi-totalité d'un chantier global de 60 000 à 80 000 €.
          </p>

          <p>
            Le plafond de dépenses subventionnables pour MaPrimeRénov' ampleur est de 70 000 € TTC. L'éco-PTZ peut financer les travaux non couverts par cette subvention, dans la limite de son propre plafond.
          </p>

          <h3>L'éco-PTZ pour les bailleurs : un avantage fiscal à ne pas négliger</h3>

          <p>
            Les propriétaires bailleurs peuvent également souscrire un éco-PTZ pour rénover leurs logements locatifs. Dans ce cas, les intérêts économisés grâce au taux zéro viennent améliorer la rentabilité locative, en complément des avantages fiscaux du <a href="/blog/deficit-foncier-renovation-energetique-2026">déficit foncier (plafond doublé à 21 400 €)</a> ou de <a href="/blog/loc-avantages-2026-2027-bailleur-impots">Loc'Avantages</a>.
          </p>

          <h2>Comment obtenir un éco-PTZ en 2027 : les étapes</h2>

          <h3>1. Faire établir des devis par un artisan RGE</h3>

          <p>
            Avant tout contact avec votre banque, vous avez besoin d'au moins un devis d'un artisan certifié RGE, précisant la nature des travaux, les matériaux et équipements utilisés, et les caractéristiques techniques.
          </p>

          <h3>2. Déposer la demande auprès d'une banque partenaire</h3>

          <p>
            L'éco-PTZ est distribué par les banques signataires de la convention avec l'État, notamment : Crédit Agricole, Crédit Mutuel, CIC, Caisse d'Epargne, Banque Populaire, BNP Paribas, Société Générale, LCL, Banque Postale. Vous pouvez en faire la demande dans n'importe laquelle, même si vous n'y êtes pas client.
          </p>

          <h3>3. Réaliser les travaux dans les délais</h3>

          <p>
            Les travaux doivent être achevés dans un délai de <strong>3 ans</strong> à compter de l'émission du prêt. Vous devez fournir les factures à votre banque à la fin du chantier.
      </p>

          <h3>4. Cumuler avec l'avance de MaPrimeRénov' (si éligible)</h3>

          <p>
            Si vous bénéficiez également de MaPrimeRénov' ampleur, l'Anah peut verser une avance de 70 % de la prime dès le début des travaux — ce qui réduit encore le besoin de trésorerie pendant le chantier.
          </p>

          <h2>Éco-PTZ ou crédit travaux classique : pourquoi le choix est vite fait</h2>

          <p>
            Avec un taux d'intérêt bancaire qui flirte avec les 4 % à 25 ans début décembre 2026, le gain de l'éco-PTZ est substantiel. Sur un prêt de 30 000 € à 0 % sur 15 ans versus 4 % sur 15 ans, vous économisez environ <strong>10 000 € d'intérêts</strong>. Pour un éco-PTZ de 50 000 € sur 20 ans face à un crédit travaux à 4 %, l'économie dépasse <strong>22 000 €</strong>.
          </p>

          <p>
            La seule contrainte supplémentaire par rapport à un crédit classique est l'obligation de faire appel à un artisan RGE — ce qui est de toute façon indispensable pour accéder aux primes CEE et à la TVA à 5,5 %.
      </p>

          <h2>Ce que confirme le vote du Sénat du 9 décembre 2026</h2>

          <p>
            Le Sénat a adopté le PLF 2027 par 188 voix contre 123 le 9 décembre 2026, confirmant la dotation de l'Anah à 1 233 millions d'euros. Sur l'éco-PTZ, les travaux parlementaires prévoient le maintien du dispositif jusqu'au moins 2030 selon le rapport annexé, avec les mêmes plafonds (50 000 €) et la même durée maximale (20 ans). Une commission mixte paritaire entre Sénat et Assemblée nationale doit finaliser le texte, mais aucune remise en cause de l'éco-PTZ n'était à l'ordre du jour.
          </p>

          <p>
            En revanche, le budget confirme bien <strong>la réduction drastique du MaPrimeRénov' par geste</strong>, avec un budget alloué divisé par trois pour 2027. L'éco-PTZ en sort renforcé dans son rôle de filet de financement universel.
          </p>

          <h2>Conclusion : agir avant le 31 décembre 2026 ou dès janvier 2027 ?</h2>

          <p>
            Si vous avez un projet d'isolation, de VMC ou de remplacement de fenêtres, vous n'avez pas besoin d'attendre : l'éco-PTZ sera disponible en 2027 avec les mêmes conditions qu'en 2026. En revanche, si vous envisagez une <strong>pompe à chaleur</strong>, déposez votre dossier MaPrimeRénov' avant le 31 décembre 2026 pour bénéficier des barèmes actuels — ou préparez votre dossier CEE via le nouveau guichet unique PAC dès janvier 2027.
          </p>

          <p>
            Pour les projets de rénovation globale, combiner dès maintenant l'éco-PTZ (50 000 €), les CEE et MaPrimeRénov' ampleur reste la stratégie la plus puissante, avec un taux de couverture pouvant atteindre 80 à 90 % du montant des travaux pour les ménages modestes.
          </p>

          <div className="mt-10 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
            <h3 className="!mt-0 text-emerald-800">RenoHab vous aide à monter votre dossier éco-PTZ</h3>
            <p className="mb-4">
              En tant qu'Accompagnateur Rénov' agréé, RenoHab vous guide de l'<a href="/dpe-gratuit">audit énergétique gratuit</a> jusqu'au dépôt de votre dossier éco-PTZ, en passant par le choix des travaux et la sélection d'artisans RGE.{' '}
              <a href="/#simulateur">Utilisez notre simulateur</a> pour estimer vos aides en moins de 2 minutes.
            </p>
            <a
              href="/#simulateur"
              className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow hover:shadow-lg transition-all no-underline"
            >
              Estimer mes aides gratuitement →
            </a>
          </div>

          <p className="text-sm text-gray-500 mt-8">
            <strong>Sources :</strong> Ministère de la Transition écologique — éco-PTZ (service-public.fr) ; PLF 2027, rapport annexé, Anah ; Vote du Sénat du 9 décembre 2026 sur le PLF 2027 ; SGPE — rapport sur les aides à la rénovation énergétique 2026-2027.
          </p>
        </article>
      </main>

      <ArticleFooter />
    </div>
  );
}
