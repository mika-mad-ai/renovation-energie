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

const PUBLISHED = '2026-12-30';
const PATH = '/blog/cop-scop-etas-pompe-a-chaleur-lire-fiche-technique-2026';
const TITLE = "COP, SCOP, ETAS : lire la fiche technique d'une pompe à chaleur avant de signer le devis";
const DESC =
  "COP, SCOP, ETAS : trois sigles, trois mesures différentes. Apprenez à lire la fiche technique d'une pompe à chaleur et à vérifier les seuils d'éligibilité aux aides.";

export default function ArticleCopScopEtas() {
  useSeo({
    title: `${TITLE} | RenoHab`,
    description: DESC,
    path: PATH,
    image: '/blog/cop-scop-etas-pompe-a-chaleur-lire-fiche-technique-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: TITLE,
      description: DESC,
      image: 'https://renohab.fr/blog/cop-scop-etas-pompe-a-chaleur-lire-fiche-technique-2026.jpg',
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
      about: ['Pompe à chaleur', 'COP', 'SCOP', 'ETAS', 'Fiche technique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <img
            src="/blog/cop-scop-etas-pompe-a-chaleur-lire-fiche-technique-2026.jpg"
            alt="Unité extérieure d'une pompe à chaleur air/eau installée sur une maison"
            className="w-full rounded-2xl shadow-card !mt-0 mb-6"
          />
          <p className="text-sm text-gray-500 !mb-2">Publié le 30 décembre 2026 · Chauffage</p>

          <h1>{TITLE}</h1>

          <p className="lead">
            Sur un devis ou une brochure de pompe à chaleur (PAC), on croise des « COP de 4,5 », des « SCOP de 3,4 »
            et des « ETAS de 135 % ». Ces chiffres ne mesurent pas la même chose, et seul l'un d'eux compte vraiment
            pour savoir si l'équipement est éligible aux aides. Voici comment s'y retrouver.
          </p>

          <h2>Le COP : une photographie à un instant donné</h2>
          <p>
            Le <strong>COP</strong> (coefficient de performance) est le rapport entre la chaleur produite et
            l'électricité consommée, mesuré dans des conditions précises : une température extérieure donnée et une
            température d'eau de départ donnée. Un COP de 4 signifie que 1 kWh d'électricité restitue 4 kWh de chaleur
            dans ces conditions-là.
          </p>
          <p>
            Il n'existe donc pas « un » COP par machine : il varie avec le froid extérieur et la température de
            l'eau. Les COP mis en avant dans les brochures sont souvent les plus flatteurs (air doux, eau tiède).
            Ils sont utiles pour comparer deux machines mesurées dans les mêmes conditions, pas pour prévoir votre
            facture.
          </p>

          <h2>Le SCOP : la performance sur toute une saison de chauffe</h2>
          <p>
            Le <strong>SCOP</strong> (« S » pour saisonnier) moyenne la performance sur une saison de chauffe de
            référence, en tenant compte des variations de température extérieure. C'est un indicateur bien plus
            représentatif de ce que vous consommerez réellement, même s'il reste calculé pour un climat de référence
            et non pour votre région.
          </p>
          <ul>
            <li>Plus le SCOP est élevé, moins la PAC consomme d'électricité pour une même quantité de chaleur.</li>
            <li>Le SCOP dépend de la température de l'eau : à 35 °C (plancher chauffant), il est meilleur qu'à 55 °C (radiateurs existants).</li>
            <li>Vérifiez toujours <strong>à quelle température d'eau</strong> le SCOP annoncé a été mesuré.</li>
          </ul>

          <h2>L'ETAS : le chiffre qui compte pour les aides</h2>
          <p>
            L'<strong>ETAS</strong> (efficacité énergétique saisonnière, notée ηs) exprime le rendement saisonnier en
            énergie primaire, en pourcentage, selon le règlement européen 813/2013. Il est lié au SCOP par un
            coefficient de conversion de l'électricité (2,5) et quelques points de correction. C'est cette valeur,
            et non le COP, qui sert de seuil dans les fiches d'opérations standardisées des certificats d'économies
            d'énergie (CEE).
          </p>
          <p>
            Pour une PAC air/eau (fiche BAR-TH-171), les seuils d'ETAS généralement cités sont de
            <strong> 111 %</strong> pour une installation en moyenne ou haute température et de
            <strong> 126 %</strong> en basse température. Ces seuils peuvent évoluer d'une version de fiche à
            l'autre : le texte officiel de la fiche en vigueur à la date d'engagement des travaux fait foi.
          </p>

          <h2>Comment lire concrètement la fiche technique</h2>
          <ol>
            <li><strong>Repérez l'ETAS</strong> pour la température d'eau correspondant à votre installation (35 °C ou 55 °C).</li>
            <li><strong>Comparez-le au seuil</strong> de la fiche CEE applicable à votre cas.</li>
            <li><strong>Regardez l'étiquette énergie</strong> : elle reprend la classe d'efficacité et le niveau sonore de l'unité.</li>
            <li><strong>Vérifiez la référence exacte</strong> : marque, modèle et référence des unités intérieure et extérieure doivent figurer sur le devis et correspondre à la fiche.</li>
            <li><strong>Demandez les conditions de mesure</strong> de tout COP ou SCOP affiché.</li>
          </ol>

          <h2>Les pièges à éviter</h2>
          <ul>
            <li>Un <strong>COP de brochure</strong> présenté comme une performance annuelle.</li>
            <li>Un SCOP mesuré à 35 °C alors que votre maison a des radiateurs fonctionnant à 55 °C.</li>
            <li>Un devis sans référence précise du matériel : impossible de contrôler l'ETAS.</li>
            <li>Une promesse de « consommation divisée par 4 » : la performance réelle dépend du dimensionnement, de la régulation et de l'état du logement.</li>
          </ul>

          <h2>La performance réelle dépend aussi de l'installation</h2>
          <p>
            Une PAC à fort ETAS mal dimensionnée ou mal réglée n'atteindra jamais ses performances annoncées. Faites
            réaliser un bilan de déperditions (voir notre article sur{' '}
            <a href="/blog/dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026">le dimensionnement d'une pompe à chaleur</a>)
            et comparez bien vos offres (voir{' '}
            <a href="/blog/lire-comparer-devis-renovation-energetique-mentions-pieges-2026">comment lire et comparer un devis</a>).
            Pour découvrir le fonctionnement et les aides, consultez notre page{' '}
            <a href="/pompe-a-chaleur">pompe à chaleur</a>, estimez votre point de départ avec le{' '}
            <a href="/dpe-gratuit">DPE gratuit</a> et retrouvez tous nos conseils sur le <a href="/blog">blog RenoHab</a>.
          </p>

          <h2>À retenir</h2>
          <ul>
            <li>COP = performance ponctuelle ; SCOP = performance sur une saison ; ETAS = rendement saisonnier en pourcentage, utilisé pour les aides.</li>
            <li>Le seuil d'éligibilité se vérifie sur l'ETAS, à la bonne température d'eau.</li>
            <li>Exigez la référence exacte du matériel sur le devis.</li>
          </ul>
          <p className="text-sm text-gray-500">
            Sources : règlement européen 813/2013 (écoconception des chauffages), fiches d'opérations standardisées
            CEE BAR-TH-171 (ministère de la Transition écologique), guides techniques de professionnels du secteur.
            Vérifiez les seuils sur la version en vigueur de la fiche.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Où en est votre logement ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Estimez votre DPE gratuitement, puis laissez RenoHab, Accompagnateur Rénov', monter votre plan de travaux et vos aides.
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
