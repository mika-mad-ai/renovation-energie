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

const PUBLISHED = '2026-12-26';
const PATH = '/blog/ramonage-entretien-chaudiere-obligations-attestation-2026';

export default function ArticleRamonageEntretienChaudiere2026() {
  useSeo({
    title: "Ramonage et entretien de chaudière : obligations, fréquence et attestation en 2026 | RenoHab",
    description:
      "Entretien annuel de la chaudière, ramonage, attestation à conserver, amende possible et assurance : ce que la réglementation impose aux propriétaires et aux locataires.",
    path: PATH,
    image: '/blog/ramonage-entretien-chaudiere-obligations-attestation-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: "Ramonage et entretien de chaudière : obligations, fréquence et attestation en 2026",
      description:
        "Entretien annuel de la chaudière, ramonage, attestation à conserver, amende possible et assurance : ce que la réglementation impose aux propriétaires et aux locataires.",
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
      about: ['Entretien chaudière', 'Ramonage', 'Sécurité', 'Chauffage'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 26 décembre 2026 · Chauffage
          </p>

          <h1>Ramonage et entretien de chaudière : obligations, fréquence et attestation en 2026</h1>

          <img
            src="/blog/ramonage-entretien-chaudiere-obligations-attestation-2026.jpg"
            alt="Chaudière dans une maison, prête pour l'entretien annuel"
            className="w-full rounded-xl object-cover max-h-80 !mt-6 !mb-8"
            loading="eager"
          />

          <p className="lead">
            En plein hiver, la chaudière tourne à plein régime. C'est aussi la saison où les risques
            liés à une installation mal entretenue (intoxication au monoxyde de carbone, feu de
            cheminée) sont les plus élevés. Entretien annuel, ramonage, attestation : voici les
            obligations à connaître et les bons réflexes pour rester en règle.
          </p>

          <h2>Entretien annuel de la chaudière : une obligation</h2>
          <p>
            L'entretien d'une chaudière par un professionnel qualifié est obligatoire et doit être
            effectué <strong>chaque année</strong>, comme le rappelle l'
            <a href="https://agirpourlatransition.ademe.fr/particuliers/amenager-maison/chauffer/quand-faire-entretien-chaudiere" target="_blank" rel="noopener noreferrer">ADEME</a>.
            Lors de la visite, le technicien vérifie la combustion, nettoie les éléments
            encrassés, contrôle les organes de sécurité et la bonne évacuation des fumées.
          </p>
          <ul>
            <li>La responsabilité incombe à l'occupant du logement, locataire comme propriétaire occupant.</li>
            <li>Les contrats d'entretien incluent généralement la visite annuelle et le dépannage.</li>
            <li>Un entretien régulier aide aussi à conserver un bon rendement : une chaudière encrassée consomme davantage.</li>
          </ul>

          <h2>Ramonage : quelle fréquence ?</h2>
          <p>
            Pour une chaudière individuelle à combustible gazeux, liquide ou solide, le conduit de
            fumée doit être ramoné <strong>au moins une fois par an</strong>. Attention : des arrêtés
            du préfet ou du maire peuvent imposer une fréquence plus élevée selon les territoires. Le
            règlement sanitaire départemental de votre département fait foi : renseignez-vous auprès
            de votre mairie ou de votre préfecture.
          </p>
          <h3>Cas des chaudières à ventouse</h3>
          <p>
            Pour une chaudière étanche raccordée par ventouse, le ramonage n'est en principe pas
            requis. Le professionnel doit en revanche, lors de l'entretien, vérifier l'étanchéité du
            conduit et nettoyer le conduit de raccordement.
          </p>
          <h3>Poêles, inserts et cheminées</h3>
          <p>
            Si vous utilisez aussi un poêle à bois ou un insert en appoint, le conduit concerné doit
            également être ramoné. Pour choisir un appareil performant et connaître les aides, lisez
            notre guide sur les <a href="/blog/poele-a-bois-insert-chemine-aides-2026">poêles à bois, inserts et cheminées</a>.
          </p>

          <h2>L'attestation : à demander et à conserver</h2>
          <p>
            Le professionnel doit vous remettre une attestation d'entretien ou de ramonage. Le Code
            de la santé publique prévoit sa remise dans un délai de quinze jours ouvrés après
            l'opération (article R. 1331-23, à vérifier sur 
            <a href="https://www.legifrance.gouv.fr" target="_blank" rel="noopener noreferrer">Légifrance</a>).
            Gardez-la précieusement :
          </p>
          <ul>
            <li>votre assureur peut vous la demander après un sinistre ;</li>
            <li>un propriétaire bailleur peut la réclamer à son locataire ;</li>
            <li>elle facilite la revente et prouve le bon suivi du logement.</li>
          </ul>

          <h2>Que risque-t-on sans entretien ?</h2>
          <ul>
            <li><strong>Sécurité :</strong> un appareil mal réglé ou un conduit obstrué peut produire du monoxyde de carbone, gaz incolore et inodore. Un détecteur de monoxyde est un complément utile, pas un substitut à l'entretien.</li>
            <li><strong>Assurance :</strong> en cas de sinistre, l'assureur peut réduire, voire refuser, l'indemnisation si l'entretien n'est pas justifié.</li>
            <li><strong>Amende :</strong> l'absence de ramonage peut être sanctionnée par une contravention pouvant aller jusqu'à 450 € (plafond des contraventions de 3<sup>e</sup> classe).</li>
          </ul>

          <h2>Locataire ou propriétaire : qui paie ?</h2>
          <p>
            L'entretien courant de la chaudière et le ramonage sont en principe à la charge du
            locataire, qui doit pouvoir justifier de la visite annuelle. Le remplacement d'une
            chaudière hors d'usage relève, lui, du propriétaire. Pour les situations de location
            difficiles, consultez notre article sur les 
            <a href="/blog/locataire-passoire-thermique-droits-recours-2026">droits du locataire en passoire thermique</a>.
          </p>

          <h2>Chaudière ancienne : réparer ou remplacer ?</h2>
          <p>
            Si votre chaudière a plus de 15 ans, multiplie les pannes ou consomme beaucoup, comparez
            le coût des réparations à celui d'un remplacement. Une 
            <a href="/pompe-a-chaleur">pompe à chaleur</a> peut remplacer une chaudière fioul ou gaz
            et réduire la facture de chauffage ; les aides évoluent début 2027, donc faites chiffrer
            votre projet sans attendre. Notre dossier sur le 
            <a href="/blog/chaudiere-gaz-2026-remplacement-cout">remplacement d'une chaudière gaz</a> 
            détaille les coûts, et celui sur l'
            <a href="/blog/entretien-pompe-a-chaleur-pac-2026">entretien d'une pompe à chaleur</a> 
            vous montre ce que change l'électrification du chauffage.
          </p>

          <h2>Checklist rapide</h2>
          <ul>
            <li>Programmer la visite annuelle avant le pic de froid (idéalement à l'automne).</li>
            <li>Faire ramoner le conduit selon la fréquence imposée localement.</li>
            <li>Demander et archiver l'attestation.</li>
            <li>Installer ou tester un détecteur de monoxyde de carbone.</li>
            <li>Faire évaluer la performance globale du logement si la chaudière vieillit.</li>
          </ul>
          <p>
            <em>Cet article est informatif ; en cas de doute sur la règle applicable chez vous,
            rapprochez-vous de votre mairie ou de votre professionnel du chauffage.</em>
          </p>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre chaudière vieillit ? Évaluez les bonnes options</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            DPE, audit énergétique, plan de travaux et montage des aides : RenoHab vous accompagne de A à Z pour rénover intelligemment.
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
