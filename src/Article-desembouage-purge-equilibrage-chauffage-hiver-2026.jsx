import React from 'react';
import { Link } from 'react-router-dom';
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

const PUBLISHED = '2026-12-20';
const PATH = '/blog/desembouage-purge-equilibrage-chauffage-hiver-2026';
const TITLE = "Radiateurs froids en bas : purge, désembouage ou équilibrage ? Le guide avant de payer un chauffagiste";
const DESC =
  "Radiateur tiède, eau noire à la purge, pièces inégalement chauffées : comment distinguer purge, désembouage et équilibrage, combien cela coûte et pourquoi c'est une étape clé avant une pompe à chaleur.";

export default function ArticleDesembouagePurgeEquilibrage2026() {
  useSeo({
    title: `${TITLE} | RenoHab`,
    description: DESC,
    path: PATH,
    image: '/blog/desembouage-purge-equilibrage-chauffage-hiver-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: TITLE,
      description: DESC,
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
      about: ['Désembouage', 'Purge des radiateurs', 'Équilibrage hydraulique', 'Chauffage central'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 20 décembre 2026 · Chauffage
          </p>

          <h1>{TITLE}</h1>

          <img
            src="/blog/desembouage-purge-equilibrage-chauffage-hiver-2026.jpg"
            alt="Radiateur de chauffage central dans un salon en hiver"
            className="w-full rounded-xl my-6 shadow-card"
            loading="lazy"
          />

          <p className="lead">
            En plein hiver, un radiateur qui chauffe mal est vite source d'inquiétude. Avant de
            changer de chaudière ou de payer un dépannage, trois opérations distinctes sont à
            connaître : la <strong>purge</strong>, le <strong>désembouage</strong> et
            l'<strong>équilibrage</strong>. Elles ne règlent pas le même problème, et ne coûtent pas
            le même prix.
          </p>

          <h2>1. Diagnostiquer : quel symptôme, quelle cause ?</h2>
          <ul>
            <li>
              <strong>Radiateur froid en haut, chaud en bas</strong> : de l'air est emprisonné.
              C'est le cas de la <strong>purge</strong>.
            </li>
            <li>
              <strong>Radiateur chaud en haut, froid ou tiède en bas</strong>, eau noire à la purge,
              gargouillis : le circuit est probablement <strong>embou&eacute;</strong> (boues,
              particules de corrosion). C'est le cas du <strong>désembouage</strong>.
            </li>
            <li>
              <strong>Pièces proches de la chaudière trop chaudes, pièces éloignées trop froides</strong>,
              alors que chaque radiateur est propre et purgé : le circuit est mal{' '}
              <strong>équilibré</strong>.
            </li>
          </ul>

          <h2>2. La purge : simple, gratuite, à faire chaque saison</h2>
          <p>
            Purger consiste à évacuer l'air accumulé dans les radiateurs avec la clé de purge. On
            la pratique généralement en début de saison de chauffe, chauffage éteint puis rallumé
            après l'opération, en commençant par les radiateurs les plus proches de la chaudière
            ou de la pompe. Pensez à vérifier ensuite la <strong>pression</strong> du circuit sur le
            manomètre de la chaudière et à la remonter si nécessaire en suivant la notice de
            votre appareil.
          </p>
          <p>
            Si le radiateur reste froid en bas après purge, la cause n'est plus l'air : il faut
            regarder du côté des boues.
          </p>

          <h2>3. Le désembouage : nettoyer tout le circuit</h2>
          <h3>Pourquoi un circuit s'embou&eacute;</h3>
          <p>
            Avec le temps, la corrosion des radiateurs en acier et des tuyauteries libère des
            particules qui forment des boues. Elles se déposent en bas des radiateurs et peuvent
            réduire la circulation de l'eau, donc la puissance délivrée.
          </p>
          <h3>Comment ça se passe</h3>
          <ul>
            <li>
              <strong>Méthode chimique</strong> : un produit dispersant est injecté dans le circuit,
              circule plusieurs heures à quelques jours, puis le circuit est rincé.
            </li>
            <li>
              <strong>Méthode hydrodynamique</strong> : le circuit est nettoyé par balayage d'eau
              pulsée avec une machine dédiée ; c'est la plus utilisée par les professionnels.
            </li>
          </ul>
          <p>
            L'opération concerne <strong>l'ensemble du circuit</strong>, pas un seul radiateur. Elle
            est généralement complétée par la pose d'un <strong>filtre magnétique</strong> et d'un
            inhibiteur de corrosion pour ralentir le retour des boues.
          </p>
          <h3>Quel budget ?</h3>
          <p>
            Les tarifs publiés par les professionnels varient selon le nombre de radiateurs, la
            méthode et la région : on rencontre couramment des fourchettes de l'ordre de
            <strong> 400 à 900 € pour une maison</strong>, un appartement revenant moins cher.
            Demandez un devis détaillé (méthode, produits, filtre, remise en pression) et comparez-en
            plusieurs.
          </p>
          <p>
            Côté économies, les chiffres avancés (souvent 10 à 25 %) proviennent surtout de sites
            de professionnels et dépendent fortement de l'état initial du circuit : considérez-les
            comme un ordre de grandeur, pas comme une promesse.
          </p>

          <h2>4. L'équilibrage hydraulique : répartir la chaleur</h2>
          <p>
            Équilibrer, c'est régler le débit de chaque radiateur (au moyen de réglages sur les
            robinets ou des organes d'équilibrage) pour que chaque pièce reçoive la bonne quantité
            d'eau chaude. Le chauffagiste ajuste les réglages jusqu'à obtenir des températures
            homogènes sans surchauffer les pièces proches de la production de chaleur. Cette
            opération est particulièrement utile quand les écarts entre pièces sont importants et
            durables, et lorsqu'on ajoute des robinets thermostatiques ou une régulation : voir
            notre article sur le{' '}
            <Link to="/blog/thermostat-programmable-regulation-chauffage-2026">thermostat programmable et la régulation</Link>.
          </p>

          <h2>5. Avant une pompe à chaleur : une étape à ne pas sauter</h2>
          <p>
            Si vous remplacez votre chaudière par une pompe à chaleur air/eau en conservant vos
            radiateurs, le circuit existant doit être sain. Les boues peuvent gêner la circulation
            de l'eau et salir le nouvel équipement : le désembouage fait donc souvent partie des
            travaux associés, et doit apparaître clairement sur le devis. Nos articles sur la{' '}
            <Link to="/blog/pompe-a-chaleur-haute-temperature-radiateurs-2026">PAC haute température et les radiateurs existants</Link>{' '}
            et sur le{' '}
            <Link to="/blog/dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026">dimensionnement d'une PAC</Link>{' '}
            détaillent le reste du projet.
          </p>

          <h2>6. En copropriété et en location</h2>
          <ul>
            <li>
              <strong>Chauffage collectif</strong> : le désembouage de la boucle collective se décide
              en assemblée générale et relève du syndic, pas d'un copropriétaire isolé.
            </li>
            <li>
              <strong>Locataire</strong> : signalez le problème au bailleur ; l'entretien du
              circuit et des équipements de chauffage fait partie des échanges à clarifier selon le
              contrat et la nature de l'intervention.
            </li>
          </ul>

          <h2>7. Les bons réflexes en résumé</h2>
          <ol>
            <li>Purgez chaque début de saison, puis contrôlez la pression.</li>
            <li>Radiateur froid en bas ou eau noire : faites établir un diagnostic avant tout désembouage.</li>
            <li>Choisissez un professionnel qualifié et demandez un devis détaillé.</li>
            <li>Faites équilibrer si les écarts entre pièces persistent.</li>
            <li>Projet de PAC : intégrez le désembouage dès la demande de devis.</li>
          </ol>
          <p>
            Pour mesurer l'impact de votre logement sur la facture, estimez votre étiquette avec le{' '}
            <Link to="/dpe-gratuit">DPE gratuit</Link>, découvrez notre page{' '}
            <Link to="/pompe-a-chaleur">pompe à chaleur</Link> ou retrouvez tous nos conseils dans le{' '}
            <Link to="/blog">blog RenoHab</Link>.
          </p>
          <p className="text-sm text-gray-500">
            Sources : guides de professionnels du chauffage (méthodes et fourchettes de prix
            constatées), recommandations d'entretien publiées par l'ADEME. Les prix et économies
            varient selon le logement : demandez des devis avant de vous engager.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Un projet de chauffage ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab, Accompagnateur Rénov' agréé, vous aide à définir les travaux utiles et à
            sécuriser vos aides.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Étudier ma PAC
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
