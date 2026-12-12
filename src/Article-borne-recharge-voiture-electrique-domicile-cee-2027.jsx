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

const PUBLISHED = '2026-12-12';
const PATH = '/blog/borne-recharge-voiture-electrique-domicile-cee-2027';

export default function ArticleBorneRechargeVE2027() {
  useSeo({
    title: "Borne de recharge à domicile 2027 : prime CEE 500 € et TVA réduite — le guide | RenoHab",
    description:
      "Dès janvier 2027, une prime CEE de 500 € sera versée pour toute borne de recharge pilotable installée en maison individuelle. TVA à 5,5 % dès aujourd'hui : découvrez comment en profiter.",
    path: PATH,
    image: '/blog/borne-recharge-voiture-electrique-domicile-cee-2027.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Borne de recharge à domicile en 2027 : 500 € de prime CEE et TVA réduite — le guide complet",
      description:
        "Dès janvier 2027, une prime CEE de 500 € sera versée pour toute borne de recharge pilotable installée en maison individuelle. TVA à 5,5 % dès aujourd'hui : découvrez comment en profiter.",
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
      about: ['Borne de recharge', 'IRVE', 'Prime CEE', 'Voiture électrique', 'Rénovation énergétique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 12 déc. 2026 · Équipement électrique
          </p>

          <h1>Borne de recharge à domicile en 2027 : 500 € de prime CEE et TVA réduite — le guide complet</h1>

          <img
            src="/blog/borne-recharge-voiture-electrique-domicile-cee-2027.jpg"
            alt="Maison individuelle moderne équipée d'une borne de recharge pour voiture électrique"
            className="w-full rounded-2xl shadow-card mb-8"
            loading="lazy"
          />

          <p className="lead">
            Avec plus de 2 millions de voitures électriques en circulation en France fin 2026, la recharge
            à domicile est devenue un enjeu central. Bonne nouvelle : dès le 1er janvier 2027, une
            prime de <strong>500 €</strong> sera versée pour toute borne pilotable installée en maison
            individuelle, via le dispositif des Certificats d'Économies d'Énergie (CEE). Et la TVA
            à 5,5 % s'applique dès aujourd'hui. Tour d'horizon de tout ce qu'il faut savoir avant
            de se lancer.
          </p>

          <h2>Pourquoi équiper sa maison d'une borne de recharge ?</h2>
          <p>
            Recharger sa voiture électrique à domicile coûte deux à trois fois moins cher qu'en borne
            publique rapide. En heures creuses ou grâce à l'autoconsommation solaire, le kWh rechargé
            peut descendre en dessous de 0,15 €. Sur l'année, l'économie par rapport à un réseau
            public atteint facilement <strong>300 à 500 €</strong> pour un conducteur parcourant
            15 000 km.
          </p>
          <p>
            Au-delà du coût, le confort est incomparable : vous repartez chaque matin avec un véhicule
            chargé, sans détour ni attente. Et contrairement à une simple prise domestique (3,7 kW
            maximum, risque de surchauffe), une <strong>Wallbox homologuée</strong> délivre de 7 à
            22 kW en toute sécurité.
          </p>

          <h2>Borne standard ou borne pilotable : quelle différence ?</h2>
          <p>
            Une borne <em>pilotable</em> (ou « intelligente ») peut moduler sa puissance à distance,
            communiquer avec le réseau électrique et s'adapter aux signaux tarifaires (heures creuses,
            tarif Tempo, injection solaire). C'est précisément ce type de borne qui ouvre droit à la
            prime CEE de 500 € annoncée pour 2027.
          </p>
          <ul>
            <li><strong>Borne standard :</strong> recharge à puissance fixe, sans gestion intelligente — moins chère à l'achat, mais non éligible à la nouvelle prime.</li>
            <li><strong>Borne pilotable :</strong> recharge modulable, éligible à la prime CEE 2027, compatible avec un tarif heures creuses ou une PAC en autoconsommation.</li>
          </ul>
          <p>
            Si vous installez une <a href="/pompe-a-chaleur">pompe à chaleur</a> en parallèle, une
            borne pilotable permet d'optimiser l'ensemble des usages électriques du foyer et de lisser
            la consommation aux heures les moins chères.
          </p>

          <h2>Les aides disponibles dès 2026</h2>
          <h3>TVA à 5,5 % sur la fourniture et la pose</h3>
          <p>
            En maison individuelle de plus de deux ans, l'installation d'une borne de recharge par un
            électricien qualifié <strong>IRVE</strong> (Infrastructure de Recharge pour Véhicules
            Électriques) bénéficie de la TVA réduite à <strong>5,5 %</strong> au lieu de 20 %.
            Sur une installation facturée 1 200 €, l'économie atteint environ 174 €. Cette TVA
            réduite est applicable dès aujourd'hui, sans condition de revenus.
          </p>
          <h3>Programme ADVENIR pour les copropriétés</h3>
          <p>
            Si vous habitez en appartement ou en résidence collective, le programme <strong>ADVENIR</strong>
            prend en charge 50 % du coût hors taxe de l'installation, plafonné à 1 000 € par point
            de recharge individuel. La démarche est initiée par le syndic ou le conseil syndical.
          </p>

          <h2>La prime CEE de 500 € dès janvier 2027</h2>
          <p>
            Le gouvernement a annoncé le <strong>15 octobre 2026</strong>, dans le cadre du plan
            national d'électrification, une aide complémentaire de <strong>500 €</strong> pour toute
            borne pilotable installée en maison individuelle. Cette aide sera financée par les
            fournisseurs d'énergie via le mécanisme des CEE (mesure 6 du plan), et prendra la forme
            d'un complément à la prime « Coup de pouce Véhicules particuliers électriques ».
          </p>
          <p>
            <strong>Ce qu'on sait déjà :</strong>
          </p>
          <ul>
            <li>Montant : 500 € par borne pilotable installée en maison individuelle.</li>
            <li>Entrée en vigueur : 1er janvier 2027.</li>
            <li>Condition : la borne doit être de type pilotable (norme IEC 61851 ou équivalent).</li>
            <li>Installateur : un électricien qualifié IRVE est requis.</li>
          </ul>
          <p>
            <em>Important :</em> le texte réglementaire (fiche CEE) n'était pas encore publié
            au Journal officiel à la date de parution de cet article. Les conditions précises
            d'éligibilité restent à confirmer. Renseignez-vous auprès de votre installateur ou
            d'un conseiller <a href="/#simulateur">France Rénov'</a> avant de signer un devis.
          </p>

          <h2>Borne de recharge et pompe à chaleur : une synergie efficace</h2>
          <p>
            Associer une borne pilotable à une <a href="/pompe-a-chaleur">pompe à chaleur air/eau</a>
            crée une véritable stratégie de maîtrise des consommations électriques. Les deux
            équipements peuvent être pilotés simultanément pour :
          </p>
          <ul>
            <li>Recharger le véhicule et chauffer l'eau sanitaire pendant les heures creuses (nuit).</li>
            <li>Profiter de l'autoconsommation solaire en journée si des panneaux photovoltaïques
              sont installés.</li>
            <li>Réduire l'appel de puissance instantané et éviter une hausse du kVA du compteur.</li>
          </ul>
          <p>
            Pour un foyer équipé d'une PAC et d'un VE, ce pilotage intelligent peut réduire la
            facture d'électricité annuelle de <strong>15 à 25 %</strong> par rapport à une
            utilisation non optimisée.
          </p>

          <h2>Combien coûte l'installation d'une borne à domicile ?</h2>
          <p>
            En maison individuelle, le coût total (borne + câblage + pose) varie selon la complexité
            du chantier :
          </p>
          <ul>
            <li><strong>Installation simple</strong> (tableau électrique proche, départ dédié existant) : 700 à 1 100 € TTC avec TVA à 5,5 %.</li>
            <li><strong>Installation complexe</strong> (câble à tirer sur plus de 10 m, ajout d'un disjoncteur différentiel) : 1 200 à 2 000 € TTC.</li>
          </ul>
          <p>
            Avec la prime CEE de 500 € applicable dès janvier 2027, le reste à charge d'une borne
            pilotable en installation simple descend donc à <strong>200–600 € nets</strong>.
          </p>

          <h2>Comment procéder ?</h2>
          <ol>
            <li>Vérifiez votre installation électrique : un tableau récent et un disjoncteur d'au moins 30 A sont souvent nécessaires.</li>
            <li>Choisissez un installateur certifié <strong>IRVE</strong> (obligatoire pour la TVA à 5,5 % et les primes CEE).</li>
            <li>Optez pour une borne pilotable si vous souhaitez bénéficier de la prime 2027.</li>
            <li>Vérifiez les conditions de la prime CEE auprès de votre fournisseur d'énergie ou sur le site de l'ADEME.</li>
            <li>Faites vérifier votre <a href="/dpe-gratuit">DPE</a> : un logement rénové et électrifié peut gagner des classes et se valoriser davantage.</li>
          </ol>

          <p>
            La borne de recharge s'inscrit dans une démarche plus large d'électrification du foyer :
            pompe à chaleur, panneaux solaires, pilotage intelligent. Consultez notre{' '}
            <a href="/blog">blog rénovation</a> pour découvrir comment financer et orchestrer ces
            travaux grâce aux aides disponibles en 2027.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Électrifiez votre foyer avec RenoHab</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Pompe à chaleur, borne de recharge, panneaux solaires : RenoHab vous accompagne pour
            monter vos dossiers d'aides et coordonner artisans RGE et installateurs IRVE.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer mon DPE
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
