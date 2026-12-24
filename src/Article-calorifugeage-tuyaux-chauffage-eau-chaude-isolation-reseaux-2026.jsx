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

const PUBLISHED = '2026-12-24';
const PATH = '/blog/calorifugeage-tuyaux-chauffage-eau-chaude-isolation-reseaux-2026';
const TITLE = "Calorifugeage : isoler ses tuyaux de chauffage et d'eau chaude pour ne plus perdre de chaleur";
const DESC =
  "Isoler les tuyaux de chauffage et d'eau chaude qui passent en cave, garage ou combles est un geste simple et peu coûteux. Où isoler, quels isolants, quelles aides et quelles erreurs éviter.";
const IMG = '/blog/calorifugeage-tuyaux-chauffage-eau-chaude-isolation-reseaux-2026.jpg';

export default function ArticleCalorifugeage2026() {
  useSeo({
    title: `${TITLE} | RenoHab`,
    description: DESC,
    path: PATH,
    image: IMG,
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
      about: ['Calorifugeage', 'Isolation des tuyaux', 'Chauffage', 'Eau chaude sanitaire'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 24 décembre 2026 · Chauffage
          </p>

          <h1>{TITLE}</h1>

          <img
            src={IMG}
            alt="Chauffage : isoler les tuyaux de distribution pour limiter les pertes de chaleur"
            className="w-full rounded-xl my-6 shadow-card"
            loading="lazy"
          />

          <p className="lead">
            On pense isolation des murs et des combles, rarement aux tuyaux. Pourtant, un réseau de
            chauffage ou d'eau chaude qui traverse une cave, un garage ou un vide sanitaire non
            chauffé laisse s'échapper une partie de la chaleur produite avant même qu'elle atteigne
            les radiateurs ou les robinets. Le <strong>calorifugeage</strong> — l'isolation des
            canalisations — est l'un des gestes les plus simples et les moins chers à mettre en œuvre.
          </p>

          <h2>1. Qu'est-ce que le calorifugeage ?</h2>
          <p>
            Il consiste à envelopper les canalisations (et parfois les vannes, le ballon ou le
            circulateur) d'un isolant adapté, afin de limiter les déperditions entre la production
            de chaleur et les points d'utilisation. L'intérêt est double : moins de chaleur perdue
            dans des pièces que l'on ne cherche pas à chauffer, et une eau qui arrive plus chaude
            aux robinets, avec moins d'attente.
          </p>

          <h2>2. Quels tuyaux isoler en priorité ?</h2>
          <ul>
            <li><strong>Les tuyaux de chauffage</strong> (départ et retour) qui passent hors du volume chauffé : cave, garage, vide sanitaire, combles, buanderie non chauffée.</li>
            <li><strong>Les canalisations d'eau chaude sanitaire</strong>, surtout sur les longs trajets entre le ballon et les points de puisage.</li>
            <li><strong>Les tuyaux proches de la chaudière ou de la pompe à chaleur</strong>, ainsi que les vannes et raccords, souvent laissés nus.</li>
            <li><strong>Les réseaux exposés au gel</strong> : l'isolation limite aussi les risques en période de grand froid, sans toutefois remplacer un dispositif hors-gel en cas de températures très basses.</li>
          </ul>
          <p>
            À l'inverse, un tuyau qui traverse une pièce déjà chauffée ne perd pas de chaleur « pour
            rien » : la chaleur émise contribue au chauffage du logement. L'isolation y est donc
            beaucoup moins prioritaire.
          </p>

          <h2>3. Quels isolants choisir ?</h2>
          <h3>Les manchons en mousse</h3>
          <p>
            Fendus dans la longueur, ils s'enfilent autour du tuyau. Faciles à poser soi-même, ils
            conviennent bien aux petits diamètres et aux réseaux domestiques.
          </p>
          <h3>Les coquilles et isolants fibreux</h3>
          <p>
            Laine minérale ou coquilles rigides, souvent protégées par un revêtement. Elles sont
            adaptées aux températures plus élevées et aux diamètres plus importants.
          </p>
          <h3>Ce qu'il faut vérifier</h3>
          <ul>
            <li>La <strong>tenue en température</strong> de l'isolant, compatible avec celle de votre réseau.</li>
            <li>La <strong>conductivité thermique</strong> et l'<strong>épaisseur</strong> : plus l'isolant est performant et épais, moins il y a de pertes.</li>
            <li>La <strong>continuité</strong> : un isolant interrompu au niveau des coudes, des vannes ou des supports crée des ponts thermiques.</li>
          </ul>

          <h2>4. Bien poser : les erreurs courantes</h2>
          <ul>
            <li>Laisser des <strong>jonctions ouvertes</strong> entre deux manchons : à fermer avec un adhésif adapté.</li>
            <li>Oublier <strong>coudes, tés et vannes</strong>, qui concentrent les pertes.</li>
            <li>Choisir un isolant <strong>non adapté à la température</strong> du fluide.</li>
            <li>Isoler un tuyau <strong>fuyard ou corrodé</strong> sans le réparer avant : l'humidité piégée sous l'isolant aggrave la corrosion.</li>
            <li>Couvrir des organes qui doivent rester accessibles (purgeurs, robinets d'arrêt) sans prévoir de passage.</li>
          </ul>

          <h2>5. Quelles aides, quel budget ?</h2>
          <p>
            Pour une maison individuelle, le calorifugeage reste généralement un petit budget,
            souvent réalisable en autonomie avec des manchons du commerce. Côté aides, la situation
            est plus nuancée : il existe une fiche de certificats d'économies d'énergie dédiée à
            l'isolation d'un réseau hydraulique de chauffage ou d'eau chaude sanitaire (BAR-TH-160),
            mais elle vise des cas précis — bâtiment résidentiel existant, réseau situé hors du
            volume chauffé, pose par un professionnel, réseau de chauffage collectif maintenu en
            température — et son statut et ses exigences (notamment la classe de l'isolant) ont évolué
            au fil des versions. Des sources divergent sur sa disponibilité actuelle : vérifiez
            auprès d'un professionnel RGE ou d'un conseiller France Rénov' avant d'engager des
            travaux en comptant sur une prime. Le calorifugeage n'est en revanche pas un geste
            isolé finançable par MaPrimeRénov'.
          </p>
          <p>
            En pratique, le plus rentable est de l'intégrer à un projet global : au moment de
            remplacer une chaudière par une <a href="/pompe-a-chaleur">pompe à chaleur</a>, le
            réseau mérite d'être contrôlé et isolé pour que l'investissement donne son plein
            rendement.
          </p>

          <h2>6. Comment s'y prendre, étape par étape</h2>
          <ol>
            <li>Repérez les tuyaux qui traversent des zones non chauffées (cave, garage, combles).</li>
            <li>Vérifiez l'absence de fuite, nettoyez et séchez les canalisations.</li>
            <li>Mesurez les diamètres et choisissez des manchons ou coquilles adaptés.</li>
            <li>Posez l'isolant sans interruption, en traitant coudes et vannes, puis fermez les jonctions.</li>
            <li>Complétez par l'isolation des surfaces voisines (plancher bas, combles) si besoin.</li>
          </ol>
          <p>
            Pour situer le calorifugeage dans votre projet, consultez notre guide sur l'
            <a href="/blog/ordre-travaux-renovation-energetique-2026">ordre des travaux de rénovation énergétique</a>,
            et retrouvez tous nos conseils sur le <a href="/blog">blog RenoHab</a>.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre chauffage perd-il de la chaleur ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Estimez votre DPE gratuitement ou étudiez le remplacement de votre chaudière : RenoHab vous accompagne et monte vos dossiers d'aides.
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
