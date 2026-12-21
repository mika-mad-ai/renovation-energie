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

const PUBLISHED = '2026-12-21';
const PATH = '/blog/puissance-compteur-electrique-pompe-a-chaleur-abonnement-2026';
const TITLE = "Pompe à chaleur : faut-il augmenter la puissance de son compteur électrique ?";
const DESC =
  "Avant d'installer une pompe à chaleur, vérifiez votre puissance souscrite : comment la choisir, comment la modifier via votre fournisseur, ce que cela coûte et quand passer en triphasé.";

export default function ArticlePuissanceCompteurPac2026() {
  useSeo({
    title: `${TITLE} | RenoHab`,
    description: DESC,
    path: PATH,
    image: '/blog/puissance-compteur-electrique-pompe-a-chaleur-abonnement-2026.jpg',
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
      about: ['Pompe à chaleur', 'Puissance souscrite', 'Compteur Linky', 'Abonnement électricité'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 21 décembre 2026 · Chauffage
          </p>

          <h1>{TITLE}</h1>

          <img
            src="/blog/puissance-compteur-electrique-pompe-a-chaleur-abonnement-2026.jpg"
            alt="Pompe à chaleur installée à l'extérieur d'une maison"
            className="w-full rounded-xl my-6 shadow-card"
            loading="lazy"
          />

          <p className="lead">
            Remplacer une chaudière fossile par une pompe à chaleur (PAC) déplace la consommation
            de chauffage vers l'électricité. Un point est souvent oublié au moment du devis :
            <strong> la puissance souscrite de votre compteur</strong>. Trop basse, le disjoncteur
            peut sauter les jours de grand froid ; trop haute, vous payez un abonnement inutile.
          </p>

          <h2>1. Puissance souscrite : de quoi parle-t-on ?</h2>
          <p>
            La puissance souscrite, exprimée en kVA, est la puissance maximale que votre contrat
            vous permet d'appeler à un instant donné. Elle détermine le calibre du disjoncteur et
            une partie fixe de l'abonnement : plus elle est élevée, plus l'abonnement mensuel
            augmente. Ce n'est pas la même chose que la consommation (en kWh), qui fait varier la
            part variable de la facture.
          </p>

          <h2>2. Pourquoi une PAC change la donne</h2>
          <p>
            Une pompe à chaleur air/eau fonctionne en même temps que d'autres usages : cuisson,
            lave-linge, chauffe-eau, éclairage. Au démarrage du compresseur et lors des
            dégivrages, ou si une résistance d'appoint s'enclenche par grand froid, l'appel de
            puissance peut dépasser ce que votre contrat autorise. Plusieurs guides du secteur
            indiquent qu'une maison équipée d'une PAC nécessite souvent davantage que 6 kVA ; le bon
            niveau dépend toutefois de la puissance de la machine, de la présence d'un appoint
            électrique et de vos habitudes. Il n'existe pas de chiffre universel.
          </p>

          <h2>3. Comment choisir la bonne puissance</h2>
          <ul>
            <li>
              <strong>Demandez l'avis de l'installateur</strong> : la fiche technique de la PAC
              indique l'intensité maximale et la puissance absorbée. Exigez que la puissance
              souscrite recommandée figure dans l'étude ou le devis.
            </li>
            <li>
              <strong>Consultez votre historique</strong> : avec un compteur Linky, votre espace client
              (fournisseur ou Enedis) permet de voir la puissance maximale atteinte sur les derniers
              mois. C'est un meilleur repère que la surface de la maison.
            </li>
            <li>
              <strong>Tenez compte des autres usages</strong> : plaques de cuisson, four, véhicule
              électrique, sèche-linge qui peuvent tourner en même temps que la PAC.
            </li>
            <li>
              <strong>Anticipez les projets</strong> : une borne de recharge ou un chauffe-eau
              thermodynamique ajoutés plus tard pèsent aussi sur la puissance. Voir notre article sur
              la{' '}
              <Link to="/blog/borne-recharge-voiture-electrique-domicile-cee-2027">borne de recharge à domicile</Link>.
            </li>
          </ul>

          <h2>4. Comment modifier sa puissance</h2>
          <h3>Avec un compteur Linky</h3>
          <p>
            La demande se fait <strong>auprès de votre fournisseur d'électricité</strong>, qui la
            transmet au gestionnaire du réseau (Enedis dans la majorité des communes). La
            modification est en principe réalisée à distance, dans un délai court (de l'ordre de
            quelques jours ouvrés au plus). Selon les sites comparateurs consultés, la prestation à
            distance est facturée quelques euros, voire non facturée dans certains cas, par
            exemple peu après la pose du compteur ; le montant exact figure dans le catalogue de
            prestations du gestionnaire de réseau : vérifiez-le avant la demande. Revenir en
            arrière peu après une augmentation peut être facturé différemment.
          </p>
          <h3>Avec un ancien compteur</h3>
          <p>
            Un technicien doit alors intervenir sur place, ce qui rallonge le délai et augmente le
            coût. Ces interventions sont tarifées au catalogue du gestionnaire de réseau.
          </p>

          <h2>5. Monophasé ou triphasé ?</h2>
          <p>
            Si la puissance nécessaire dépasse ce que permet votre branchement monophasé (autour de
            12 kVA au maximum), il faut envisager un passage en <strong>triphasé</strong>. Certaines
            PAC de forte puissance sont d'ailleurs proposées en version triphasée. Ce changement
            implique une intervention sur le réseau et un devis, et la puissance du compteur ne
            suffit pas : l'installation électrique intérieure (tableau, protections) doit aussi être
            adaptée par un électricien. Faites vérifier le tableau avant la pose de la PAC.
          </p>

          <h2>6. Sur le budget : abonnement et option tarifaire</h2>
          <p>
            Passer à une puissance supérieure augmente l'abonnement, mais le surcoût reste en
            général modeste comparé à la facture de chauffage. Pour optimiser la facture, comparez
            aussi les options tarifaires (base, heures creuses, Tempo) adaptées au chauffage
            électrique : voir notre article sur le{' '}
            <Link to="/blog/tarif-tempo-edf-pompe-a-chaleur-hiver-2026">tarif Tempo et la pompe à chaleur</Link>.
          </p>

          <h2>7. Check-list avant la pose</h2>
          <ol>
            <li>Relevez votre puissance souscrite actuelle et votre pic de consommation.</li>
            <li>Demandez à l'installateur l'intensité et la puissance absorbée de la PAC (appoint compris).</li>
            <li>Faites vérifier le tableau électrique et la section des câbles.</li>
            <li>Demandez la modification de puissance à votre fournisseur, avant la mise en service.</li>
            <li>Revérifiez après le premier hiver et ajustez si nécessaire.</li>
          </ol>
          <p>
            Pour dimensionner correctement la machine, lisez notre guide sur le{' '}
            <Link to="/blog/dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026">dimensionnement d'une PAC</Link>,
            découvrez notre page <Link to="/pompe-a-chaleur">pompe à chaleur</Link>, estimez votre
            étiquette avec le <Link to="/dpe-gratuit">DPE gratuit</Link> ou retrouvez tous nos
            conseils dans le <Link to="/blog">blog RenoHab</Link>.
          </p>
          <p className="text-sm text-gray-500">
            Sources : guides et catalogues de prestations publiés par les fournisseurs d'énergie et
            comparateurs (Selectra, Alpiq, Kelwatt, fournisseurs-electricite.com). Les tarifs du
            catalogue du gestionnaire de réseau évoluent : vérifiez-les auprès de votre fournisseur.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Un projet de pompe à chaleur ?</h2>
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
