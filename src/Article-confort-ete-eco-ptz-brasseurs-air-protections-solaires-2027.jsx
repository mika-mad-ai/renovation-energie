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

const PUBLISHED = '2026-12-25';
const PATH = '/blog/confort-ete-eco-ptz-brasseurs-air-protections-solaires-2027';
const TITLE = "Confort d'été en 2027 : éco-PTZ, brasseurs d'air et protections solaires, ce qui se prépare";
const DESC =
  "Surchauffe estivale : le budget 2027 ouvre l'éco-PTZ aux brasseurs d'air et protections solaires, et MaPrimeRénov' d'ampleur doit intégrer le risque canicule. Ce qui est voté, ce qui reste à confirmer.";

export default function ArticleConfortEte2027() {
  useSeo({
    title: `${TITLE} | RenoHab`,
    description: DESC,
    path: PATH,
    image: '/blog/confort-ete-eco-ptz-brasseurs-air-protections-solaires-2027.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: TITLE,
      description: DESC,
      image: 'https://renohab.fr/blog/confort-ete-eco-ptz-brasseurs-air-protections-solaires-2027.jpg',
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
      about: ["Confort d'été", 'Éco-PTZ', 'MaPrimeRénov', 'Surchauffe estivale'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">Publié le 25 décembre 2026 · Aides</p>

          <img
            src="/blog/confort-ete-eco-ptz-brasseurs-air-protections-solaires-2027.jpg"
            alt="Salon lumineux équipé d'un brasseur d'air au plafond pour rester au frais en été"
            className="w-full rounded-2xl shadow-soft"
          />

          <h1>{TITLE}</h1>

          <p className="lead">
            Après les « passoires thermiques », les pouvoirs publics s'intéressent aux logements
            qui deviennent des fournaises en été. Le budget 2027 prévoit d'ouvrir l'éco-PTZ aux
            équipements de confort d'été, et la rénovation d'ampleur doit intégrer le risque de
            surchauffe. Voici ce qui est annoncé, ce qui reste à confirmer, et comment vous
            préparer sans vous précipiter.
          </p>

          <p>
            <strong>Important :</strong> à la date de rédaction (25 décembre 2026), plusieurs
            de ces mesures dépendent de la promulgation de la loi de finances et de décrets
            d'application. Les détails techniques peuvent encore évoluer : vérifiez toujours les
            textes publiés avant de signer un devis.
          </p>

          <h2>Ce qui est annoncé pour le confort d'été en 2027</h2>
          <h3>L'éco-PTZ ouvert aux brasseurs d'air et aux protections solaires</h3>
          <p>
            Selon les informations relayées par le courtier Cafpi, le budget 2027 prolonge
            l'éco-prêt à taux zéro jusqu'au 31 décembre 2030 et l'étend à deux types
            d'équipements :
          </p>
          <ul>
            <li>les <strong>brasseurs d'air fixes au plafond</strong> ;</li>
            <li>les <strong>protections solaires mobiles</strong> (volets, stores extérieurs…).</li>
          </ul>
          <p>
            Un <strong>décret</strong> doit préciser les caractéristiques exactes des équipements
            éligibles. Le nom commercial d'un produit (« volet anti-chaleur » par exemple) ne
            suffira pas : c'est le critère technique du décret qui comptera. Le gouvernement
            annonce une ouverture au 1er janvier 2027, sous réserve de ces textes.
          </p>

          <h3>MaPrimeRénov' d'ampleur : la surchauffe à prendre en compte</h3>
          <p>
            Le gouvernement prévoit aussi de conditionner, dès le 1er janvier 2027,
            MaPrimeRénov' pour les <strong>rénovations d'ampleur</strong> à la prise en compte du
            risque de surchauffe estivale. Les « Mon Accompagnateur Rénov' » doivent être formés
            à cette question pour orienter les ménages. Là encore, la publication des textes
            réglementaires est attendue pour connaître la forme exacte de l'obligation.
          </p>
          <p>
            Par ailleurs, un arrêté du 3 décembre 2026 crée un second programme « Mon
            Accompagnateur Rénov' 2 » doté de 102 millions d'euros pour 2027, et le programme
            initial est prolongé jusqu'au 31 décembre 2027 : ces budgets financent le suivi des
            projets, pas les travaux eux-mêmes.
          </p>

          <h2>Pourquoi le confort d'été devient un sujet de rénovation</h2>
          <p>
            Isoler pour l'hiver ne suffit pas : en période de canicule, un logement mal protégé du
            soleil peut devenir difficile à vivre, surtout sous les toits et dans les pièces
            exposées plein sud ou ouest. Le confort d'été repose sur trois leviers :
          </p>
          <ul>
            <li><strong>Se protéger du soleil</strong> : stores et volets extérieurs, brise-soleil, vitrages adaptés. C'est le levier le plus efficace, car il bloque la chaleur avant qu'elle n'entre.</li>
            <li><strong>Ventiler intelligemment</strong> : aérer la nuit quand l'air extérieur est plus frais, brasser l'air le jour.</li>
            <li><strong>Isoler</strong> : une bonne isolation des combles et de la toiture limite aussi les apports de chaleur l'été.</li>
          </ul>

          <h2>Que faire avant la publication des décrets ?</h2>
          <ol>
            <li><strong>Identifiez les pièces qui surchauffent</strong> et les orientations en cause (combles aménagés, baies vitrées…).</li>
            <li><strong>Ne signez pas à la hâte un devis « éligible éco-PTZ »</strong> pour un équipement dont les critères ne sont pas publiés : attendez le décret.</li>
            <li><strong>Intégrez le confort d'été dans votre projet global</strong> si vous préparez une rénovation d'ampleur : isolation, menuiseries, protections solaires et chauffage se pensent ensemble.</li>
            <li><strong>Faites-vous accompagner</strong> par un Accompagnateur Rénov' pour vérifier les conditions d'accès aux aides au moment de votre dépôt de dossier.</li>
          </ol>

          <h2>Éco-PTZ : le cadre actuel à ne pas oublier</h2>
          <p>
            Le cadre actuel de l'éco-PTZ continue de s'appliquer, et un éco-PTZ complémentaire
            reste possible jusqu'au 31 décembre 2027, dans les cinq ans qui suivent l'offre du
            prêt initial et sans dépasser le plafond cumulé. Pour comprendre comment le
            mobiliser après les coupes de MaPrimeRénov', consultez notre article sur{' '}
            <a href="/blog/eco-ptz-2027-financement-renovation-apres-maprimerenov">l'éco-PTZ 2027</a>.
          </p>

          <h2>Pour aller plus loin</h2>
          <ul>
            <li>Estimez la performance de votre logement avec le <a href="/dpe-gratuit">DPE gratuit</a>.</li>
            <li>Si votre chauffage est à remplacer, découvrez notre page <a href="/pompe-a-chaleur">pompe à chaleur</a>.</li>
            <li>Retrouvez tous nos conseils sur le <a href="/blog">blog RenoHab</a>.</li>
          </ul>

          <p className="text-sm text-gray-500">
            Sources : Cafpi (budget 2027 et éco-PTZ), Effy, Xpair, Primeo Énergie et Économie
            Matin (arrêté du 3 décembre 2026, Mon Accompagnateur Rénov' 2). Informations à
            vérifier sur Légifrance et France Rénov' avant toute décision.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Préparez votre projet de rénovation</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Confort d'été, isolation, chauffage : RenoHab vous accompagne et monte vos dossiers d'aides.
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
