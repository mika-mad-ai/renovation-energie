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

const PUBLISHED = '2026-12-03';
const PATH = '/blog/cet-prime-cee-x7-fin-decembre-2026';

export default function ArticleCetPrimeCeeX7FinDecembre2026() {
  useSeo({
    title: "Chauffe-eau thermodynamique : la prime CEE × 7 s'arrête le 31 décembre 2026 | RenoHab",
    description:
      "La bonification CEE × 7 pour le chauffe-eau thermodynamique ferme le 31 décembre 2026. Montants, conditions, démarches : tout ce qu'il faut savoir pour signer avant la date limite.",
    path: PATH,
    image: '/blog/cet-prime-cee-x7-fin-decembre-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Chauffe-eau thermodynamique : la prime CEE × 7 s'arrête le 31 décembre 2026",
      description:
        "La bonification CEE × 7 pour le chauffe-eau thermodynamique ferme le 31 décembre 2026. Montants, conditions, démarches : tout ce qu'il faut savoir pour signer avant la date limite.",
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
      about: ['Chauffe-eau thermodynamique', 'Prime CEE', 'Rénovation énergétique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 3 décembre 2026 · Aides &amp; financement
          </p>

          <h1>Chauffe-eau thermodynamique : la prime CEE × 7 s'arrête le 31 décembre 2026</h1>

          <img
            src="/blog/cet-prime-cee-x7-fin-decembre-2026.jpg"
            alt="Chauffe-eau thermodynamique installé dans une buanderie — prime CEE multipliée par 7 jusqu'au 31 décembre 2026"
            className="rounded-xl w-full object-cover max-h-80"
            loading="eager"
          />

          <p className="lead">
            Depuis le 1er septembre 2026, une bonification exceptionnelle multiplie par <strong>7</strong> la prime CEE pour
            l'installation d'un chauffe-eau thermodynamique (CET) dans les ménages modestes, et par{' '}
            <strong>4</strong> pour les autres foyers. Cette fenêtre se ferme le{' '}
            <strong>31 décembre 2026</strong>. Si vous envisagez de remplacer votre chauffe-eau électrique ou
            à gaz, la date de signature de votre devis est le seul critère qui compte pour accrocher cette aide.
          </p>

          <h2>Qu'est-ce que la prime CEE pour le chauffe-eau thermodynamique ?</h2>
          <p>
            Les Certificats d'Économies d'Énergie (CEE) financent l'installation d'équipements économes en
            énergie via les fournisseurs d'énergie (EDF, Engie, Total Énergies…). Pour le chauffe-eau
            thermodynamique à accumulation, la fiche d'opération standardisée est la{' '}
            <strong>BAR-TH-148</strong>. Elle attribue un volume de base de <strong>14 700 kWh cumac</strong>{' '}
            par opération, que l'obligé convertit en euros selon la cotation du marché.
          </p>
          <p>
            En conditions normales, la prime résultante oscille entre <strong>80 € et 150 €</strong> selon la
            période et l'obligé choisi — un montant utile mais peu mobilisateur. C'est précisément pour
            accélérer le déploiement de l'eau chaude sanitaire décarbonée que l'arrêté du{' '}
            <strong>17 août 2026</strong> (publié au Journal officiel du 23 août 2026) a créé une bonification
            temporaire et spectaculaire.
          </p>

          <h2>Le bonus × 7 : une fenêtre d'exception ouverte jusqu'au 31 décembre 2026</h2>
          <p>
            L'arrêté prévoit deux niveaux de bonification selon les ressources du ménage :
          </p>
          <ul>
            <li>
              <strong>Ménages modestes et très modestes</strong> (plafonds Anah) : coefficient × 7, soit un
              volume effectif de 102 900 kWh cumac. La prime peut dépasser <strong>700 € à 900 €</strong>{' '}
              selon la cotation en vigueur.
            </li>
            <li>
              <strong>Ménages intermédiaires et aisés</strong> : coefficient × 4, soit 58 800 kWh cumac. La
              prime est estimée entre <strong>400 € et 600 €</strong>.
            </li>
          </ul>
          <p>
            Ces montants sont indicatifs car ils dépendent de la cotation du marché CEE au moment de
            l'engagement. Obtenez plusieurs devis pour comparer les offres des obligés.
          </p>

          <h3>Quelle est la date limite exacte ?</h3>
          <p>
            La bonification s'applique aux opérations <strong>engagées entre le 1er septembre et le
            31 décembre 2026</strong>. La date d'engagement, c'est la{' '}
            <strong>date de signature du devis ou de l'acceptation de la commande</strong>, et non la date
            d'installation. Vous pouvez donc signer votre devis avant le 31 décembre et planifier la pose
            en janvier 2027.
          </p>

          <h2>Conditions pour bénéficier de la bonification</h2>
          <p>
            Trois conditions cumulatives doivent être réunies :
          </p>
          <ul>
            <li>
              <strong>Artisan RGE qualifié</strong> : l'installateur doit posséder une qualification RGE
              (Reconnu Garant de l'Environnement) couvrant les équipements d'eau chaude sanitaire. Sans
              cette qualification, ni prime CEE ni TVA réduite ne sont accessibles.
            </li>
            <li>
              <strong>Eau chaude 100 % décarbonée après travaux</strong> : le logement ne doit conserver
              aucun équipement fossile (gaz, fioul) dédié à la production d'eau chaude sanitaire. Un
              chauffe-eau à gaz résiduel en appoint fait perdre la bonification.
            </li>
            <li>
              <strong>Devis signé avant le 31 décembre 2026</strong> : c'est la condition la plus
              contraignante. Les délais de rendez-vous et de livraison se resserrent en fin d'année ;
              anticipez dès maintenant.
            </li>
          </ul>
          <p>
            À noter : l'arrêté prévoit des <strong>contrôles sur place pour 20 % des chantiers</strong>.
            Conservez toutes les pièces justificatives (devis signé daté, facture, fiche technique de
            l'appareil, attestation RGE de l'installateur).
          </p>

          <h2>Ce qui change au 1er janvier 2027</h2>
          <p>
            En l'absence de prolongation — aucune n'est annoncée à ce jour — la prime CEE pour la BAR-TH-148
            reviendra à son <strong>niveau de base</strong>, soit 80 € à 150 € environ. Le rapport
            coût / aide sera radicalement différent : le montant HT d'un CET oscille entre 2 000 € et
            3 500 € tout compris, et une prime ×7 couvre une part significative de l'investissement là où
            la prime de base couvre à peine quelques pour-cent.
          </p>
          <p>
            Parallèlement, la réforme de MaPrimeRénov' entrée en vigueur en septembre 2026 a recentré le
            dispositif sur les travaux de chauffage principal (pompe à chaleur air/eau notamment) et les
            rénovations d'ampleur. L'eau chaude sanitaire n'est plus financée en geste isolé par MPR : la
            prime CEE était l'unique aide nationale disponible, et elle disparaît avec la bonification.
          </p>

          <h2>Peut-on cumuler d'autres aides ?</h2>
          <p>
            Oui, dans certaines limites :
          </p>
          <ul>
            <li>
              <strong>TVA à 5,5 %</strong> : applicable sur la fourniture et la pose d'un chauffe-eau
              thermodynamique dans un logement achevé depuis plus de 2 ans. Elle s'applique indépendamment
              de la prime CEE et représente une économie significative sur la facture de l'artisan.
            </li>
            <li>
              <strong>Éco-PTZ</strong> : le prêt à taux zéro écologique peut financer le reste à charge.{' '}
              <a href="/blog">Consultez notre guide sur l'éco-PTZ</a> pour connaître les plafonds et
              conditions en 2026.
            </li>
            <li>
              <strong>Aides locales</strong> : certaines collectivités (régions, intercommunalités) proposent
              des compléments pour les ménages modestes. Renseignez-vous auprès de votre ADIL ou de l'espace
              France Rénov' le plus proche.
            </li>
          </ul>
          <p>
            En revanche, la prime CEE bonifiée n'est pas cumulable avec MaPrimeRénov' sur le même geste (eau
            chaude sanitaire) ; ce cumul était de toute façon peu pertinent car MPR ne finance plus ce
            poste en geste unique depuis septembre 2026.
          </p>

          <h2>Chauffe-eau thermodynamique ou pompe à chaleur : comment choisir ?</h2>
          <p>
            Si vous avez uniquement besoin de remplacer votre production d'eau chaude sanitaire, le CET est
            la solution la plus rapide et la moins coûteuse. En revanche, si votre logement est équipé d'une
            chaudière à gaz ou fioul qu'il faut aussi remplacer, une{' '}
            <a href="/pompe-a-chaleur">pompe à chaleur air/eau</a> couvre à la fois le chauffage et l'eau
            chaude — avec des aides bien plus importantes via MaPrimeRénov' et les primes CEE dédiées au
            chauffage principal.
          </p>
          <p>
            Pour savoir quelle solution est la plus adaptée à votre logement, un{' '}
            <a href="/dpe-gratuit">diagnostic de performance énergétique</a> est le point de départ
            indispensable : il révèle les déperditions prioritaires et conditionne l'accès aux meilleures
            aides.
          </p>

          <h2>Que faire concrètement avant le 31 décembre ?</h2>
          <ol>
            <li>Vérifiez votre tranche de revenus Anah (plafonds disponibles sur anah.fr) pour connaître votre coefficient de bonification (× 4 ou × 7).</li>
            <li>Obtenez au moins <strong>deux devis</strong> auprès d'installateurs RGE, en précisant que vous souhaitez bénéficier de la bonification CEE BAR-TH-148.</li>
            <li>Vérifiez que votre système d'eau chaude sera 100 % décarboné après travaux.</li>
            <li>Signez votre devis <strong>avant le 31 décembre 2026</strong> — la date de pose peut être ultérieure.</li>
            <li>Conservez toutes les pièces : devis signé et daté, facture acquittée, attestation RGE, fiche technique de l'appareil.</li>
          </ol>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Profitez de la prime CEE avant la fermeture</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab monte votre dossier CEE et vous met en relation avec des installateurs RGE qualifiés.
            Ne ratez pas la date limite du 31 décembre 2026.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Obtenir mon DPE gratuit
            </a>
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Étudier une pompe à chaleur
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
