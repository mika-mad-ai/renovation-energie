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

const PUBLISHED = '2026-11-29';
const PATH = '/blog/plan-electrification-pac-guichet-unique-2027';

export default function ArticlePlanElectrificationPac2027() {
  useSeo({
    title: "Plan d'électrification phase 2 : guichet unique PAC et nouvelles aides 2027 | RenoHab",
    description:
      "À partir du 1er janvier 2027, un guichet unique CEE remplace MaPrimeRénov' pour les pompes à chaleur. Montants (4 200 à 11 500 €), offre intégrée, territoires prioritaires : tout ce qui change.",
    path: PATH,
    image: '/blog/plan-electrification-pac-guichet-unique-2027.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Plan d'électrification phase 2 : guichet unique PAC et nouvelles aides au chauffage en 2027",
      description:
        "À partir du 1er janvier 2027, un guichet unique CEE remplace MaPrimeRénov' pour les pompes à chaleur. Montants (4 200 à 11 500 €), offre intégrée, territoires prioritaires : tout ce qui change.",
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
      about: [
        'Plan d\'électrification',
        'Pompe à chaleur',
        'CEE guichet unique',
        'MaPrimeRénov\' 2027',
        'Aides chauffage',
      ],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">

          <p className="text-sm text-gray-500 !mb-2">
            Publié le 29 novembre 2026 · Aides &amp; financement
          </p>

          <h1>Plan d'électrification phase 2 : guichet unique PAC et nouvelles aides au chauffage en 2027</h1>

          <img
            src="/blog/plan-electrification-pac-guichet-unique-2027.jpg"
            alt="Pompe à chaleur air/eau installée sur une maison individuelle — plan d'électrification 2027"
            className="w-full rounded-xl shadow-card mb-8"
            loading="lazy"
          />

          <p className="lead">
            Le gouvernement a officialisé en octobre 2026 la phase 2 de son plan d'électrification
            des usages. Conséquence directe sur votre chauffage : à partir du 1er janvier 2027,{' '}
            <strong>MaPrimeRénov' cesse de financer les pompes à chaleur installées seules</strong>.
            Un guichet unique CEE prend le relais, avec des montants révisés et un processus
            simplifié. Ce que vous devez savoir avant de lancer votre projet.
          </p>

          <h2>Pourquoi ce changement : la bascule vers les CEE</h2>
          <p>
            Depuis plusieurs années, deux dispositifs coexistaient pour financer une{' '}
            <a href="/pompe-a-chaleur">pompe à chaleur air/eau</a> : MaPrimeRénov' (géré par l'Anah)
            et les primes énergie CEE (versées par les fournisseurs d'énergie). Le projet de loi de
            finances 2027, en cours d'examen au Parlement, prévoit de concentrer MaPrimeRénov' sur
            les <strong>rénovations globales</strong> (parcours d'ampleur) et de confier aux seuls
            CEE le financement des gestes uniques comme l'installation d'une PAC.
          </p>
          <p>
            Ce transfert n'est pas une suppression des aides, mais un changement d'outil. Les
            fournisseurs d'énergie, obligés par la 6e période CEE (2026-2030) à financer la
            transition énergétique des ménages, reprennent intégralement ce rôle pour les PAC en
            geste unique.
          </p>
          <p className="text-sm bg-amber-50 border border-amber-200 rounded-lg p-4 !mt-4 !mb-4">
            <strong>Point d'attention :</strong> le texte définitif dépend du vote du PLF 2027.
            Les modalités peuvent évoluer d'ici au 1er janvier. Vérifiez les conditions à jour sur
            le site officiel <strong>france-renov.gouv.fr</strong> avant de signer un devis.
          </p>

          <h2>Le guichet unique CEE : comment ça marche ?</h2>
          <p>
            Le nouveau dispositif s'appuie sur les opérations standardisées CEE déjà existantes
            (notamment BAR-TH-171 pour les PAC air/eau). Il prend la forme d'un <em>guichet
            unique</em> : vous passez par un seul interlocuteur — l'installateur ou un mandataire
            CEE — qui se charge de valoriser la prime directement auprès du fournisseur d'énergie.
          </p>

          <h3>Montants attendus pour 2027</h3>
          <p>
            Selon les informations disponibles au moment de la rédaction, les montants de prime
            varient selon les revenus du foyer et le type de PAC :
          </p>
          <ul>
            <li><strong>Ménages très modestes :</strong> environ 9 000 à 11 500 €</li>
            <li><strong>Ménages modestes :</strong> environ 6 000 à 8 500 €</li>
            <li><strong>Ménages intermédiaires et aisés :</strong> environ 4 200 à 6 000 €</li>
          </ul>
          <p>
            Ces montants sont indicatifs et dépendent de la puissance de la PAC, de la zone
            climatique et du volume CEE valorisé. À titre de comparaison, MaPrimeRénov' par geste
            offrait en 2026 un forfait de 3 000 à 5 000 € pour une PAC air/eau.
          </p>

          <h3>Un processus plus rapide</h3>
          <p>
            L'un des avantages mis en avant est la rapidité : sans l'instruction administrative de
            MaPrimeRénov' (généralement 2 à 3 mois), la prime CEE peut être versée en environ
            4 semaines après la fin des travaux. Le délai de retour sur investissement s'en trouve
            réduit d'autant.
          </p>

          <h2>L'offre intégrée PAC : un package tout compris</h2>
          <p>
            En parallèle du guichet unique, le plan d'électrification phase 2 développe une
            <strong> offre intégrée PAC</strong>, lancée depuis le 17 novembre 2026 pour les
            ménages modestes. Elle combine :
          </p>
          <ul>
            <li>L'installation de la pompe à chaleur par un artisan RGE</li>
            <li>Un contrat de maintenance de 3 ans minimum</li>
            <li>Un tarif d'électricité fixe garanti pendant 3 ans</li>
            <li>Un financement du reste à charge pour les ménages qui en ont besoin</li>
          </ul>
          <p>
            Pour une PAC air/eau avec eau chaude sanitaire, le volume CEE valorisé atteint
            environ 875 000 kWh cumac, ce qui correspond à une prime d'environ 15 000 € pour
            les foyers très modestes. Pour le chauffage seul (sans ECS), le volume est de
            760 000 kWh cumac.
          </p>
          <p>
            Pour accéder à l'offre intégrée, rapprochez-vous d'un installateur ou d'un
            Accompagnateur Rénov' qui peut comparer les offres des différents fournisseurs d'énergie
            (EDF, Engie, TotalEnergies, etc.).
          </p>

          <h2>Les 109 territoires prioritaires d'électrification</h2>
          <p>
            Le plan d'électrification phase 2 identifie <strong>109 territoires prioritaires</strong>
            {' '}où la concentration de logements chauffés au fioul ou au gaz est la plus forte.
            Dans ces zones, les ménages bénéficient d'un accompagnement renforcé et de conditions
            légèrement plus favorables.
          </p>
          <p>
            Une <strong>prime de sortie du gaz</strong> (jusqu'à 1 000 €) est également prévue
            dès janvier 2027 dans certains territoires pour les foyers qui abandonnent leur
            chaudière à gaz au profit d'une PAC. Cette prime est cumulable avec la prime CEE
            principale.
          </p>

          <h2>Et MaPrimeRénov' ampleur : elle reste ouverte aux PAC</h2>
          <p>
            Il est important de ne pas confondre les deux parcours. Si vous engagez une{' '}
            <strong>rénovation globale</strong> (passage d'au moins deux classes DPE, avec{' '}
            <a href="/blog/renovation-ampleur-2026-accompagnateur-renov">un Accompagnateur Rénov'</a>
            ), l'installation d'une PAC reste bien éligible à MaPrimeRénov' ampleur. C'est
            uniquement le <em>geste isolé</em> (PAC seule, sans autres travaux) qui bascule vers
            les CEE.
          </p>
          <p>
            Pour un propriétaire dont le logement est classé E, F ou G et qui envisage une
            rénovation complète (isolation + PAC + VMC), le parcours d'ampleur reste le plus
            avantageux financièrement en 2027.
          </p>

          <h2>Que faire concrètement avant le 1er janvier 2027 ?</h2>
          <ul>
            <li>
              <strong>Dossier MaPrimeRénov' déjà déposé :</strong> si vous avez reçu votre
              décision d'octroi avant le 31 décembre 2026, vous conservez le barème 2026.
            </li>
            <li>
              <strong>Projet en cours de préparation :</strong> il n'est plus utile de se
              précipiter si vous passez par le CEE uniquement — les montants 2027 peuvent être
              comparables ou supérieurs à MaPrimeRénov'.
            </li>
            <li>
              <strong>Rénovation globale envisagée :</strong> faites réaliser un{' '}
              <a href="/dpe-gratuit">DPE ou un audit énergétique</a> dès maintenant pour
              évaluer votre éligibilité au parcours d'ampleur.
            </li>
          </ul>

          <h2>L'essentiel à retenir</h2>
          <ul>
            <li>
              À partir du 1er janvier 2027 (sous réserve du vote du PLF), <strong>MaPrimeRénov'
              par geste ne finance plus les PAC seules</strong>.
            </li>
            <li>
              Un <strong>guichet unique CEE</strong> prend le relais, avec des montants de
              4 200 à 11 500 € selon les revenus.
            </li>
            <li>
              L'<strong>offre intégrée PAC</strong> (installation + maintenance + électricité)
              est déjà disponible pour les ménages modestes depuis novembre 2026.
            </li>
            <li>
              MaPrimeRénov' ampleur <strong>reste ouverte</strong> pour les projets de
              rénovation globale incluant une PAC.
            </li>
            <li>
              109 territoires prioritaires bénéficient de conditions renforcées, dont une
              prime de sortie du gaz de 1 000 €.
            </li>
          </ul>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre pompe à chaleur en 2027 : on vous guide</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            CEE, offre intégrée, rénovation d'ampleur… RenoHab compare les dispositifs et monte
            votre dossier pour obtenir la meilleure aide disponible.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Simuler mon projet PAC
            </a>
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Évaluer mon DPE
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
