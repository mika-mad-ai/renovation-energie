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

const PUBLISHED = '2026-12-19';
const PATH = '/blog/lire-comparer-devis-renovation-energetique-mentions-pieges-2026';
const TITLE = "Lire et comparer un devis de rénovation énergétique : mentions à vérifier et pièges à éviter";
const DESC =
  "RGE, décennale, TVA à 5,5 %, marque et référence du matériel, acompte : la checklist pour décrypter un devis de rénovation énergétique et comparer plusieurs offres sur des bases saines.";

export default function ArticleLireComparerDevis2026() {
  useSeo({
    title: `${TITLE} | RenoHab`,
    description: DESC,
    path: PATH,
    image: '/blog/lire-comparer-devis-renovation-energetique-mentions-pieges-2026.jpg',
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
      about: ['Devis travaux', 'Rénovation énergétique', 'Label RGE', 'TVA 5,5 %'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 19 décembre 2026 · Conseils
          </p>

          <h1>{TITLE}</h1>

          <img
            src="/blog/lire-comparer-devis-renovation-energetique-mentions-pieges-2026.jpg"
            alt="Propriétaire examinant un devis de travaux de rénovation énergétique"
            className="w-full rounded-xl my-6 shadow-card"
            loading="lazy"
          />

          <p className="lead">
            Avec la réorientation des aides vers les rénovations d'ampleur et les primes CEE, un
            devis n'est plus un simple prix : c'est la pièce qui conditionne vos aides, votre TVA
            et vos recours en cas de problème. Voici comment le lire, ligne par ligne, et comment
            comparer plusieurs offres sans vous tromper de critère.
          </p>

          <h2>1. L'identité et les garanties de l'entreprise</h2>
          <p>Avant même de regarder le prix, vérifiez que le devis permet d'identifier clairement l'artisan :</p>
          <ul>
            <li>raison sociale, adresse, numéro SIRET et coordonnées de l'entreprise ;</li>
            <li>assurance <strong>décennale</strong> : nom de l'assureur, numéro de contrat et zone géographique couverte ;</li>
            <li>coordonnées du médiateur de la consommation auquel vous pouvez recourir en cas de litige ;</li>
            <li>date d'émission du devis et durée de validité de l'offre.</li>
          </ul>
          <p>
            Demandez l'attestation de décennale à jour : elle doit couvrir l'activité concernée
            (isolation, chauffage, etc.). Notre article sur la{' '}
            <Link to="/blog/garantie-decennale-renovation-energetique-2026">garantie décennale</Link>{' '}
            détaille ce point.
          </p>

          <h2>2. La mention RGE : indispensable pour les aides</h2>
          <p>
            Pour bénéficier de MaPrimeRénov' ou des primes CEE, les travaux doivent être réalisés
            par une entreprise qualifiée <strong>RGE</strong> (Reconnu Garant de l'Environnement)
            pour la catégorie de travaux concernée. Une entreprise non RGE peut intervenir, mais
            vous perdez alors le droit aux aides pour ces travaux.
          </p>
          <ul>
            <li>La qualification doit correspondre au geste (par exemple QualiPAC pour une pompe à chaleur, Qualibat pour l'isolation).</li>
            <li>Notez le numéro de certificat et l'organisme certificateur, puis contrôlez-les sur l'annuaire officiel des professionnels RGE.</li>
            <li>Vérifiez que la qualification est valide à la date prévue des travaux, pas seulement à la date du devis.</li>
          </ul>
          <p>
            Pour aller plus loin, lisez notre guide pour{' '}
            <Link to="/blog/choisir-artisan-rge-2026">choisir un artisan RGE</Link>.
          </p>

          <h2>3. Le détail des travaux et du matériel</h2>
          <p>
            Un devis sérieux décrit précisément ce qui sera posé. Méfiez-vous des lignes vagues
            du type « isolation des combles : forfait ».
          </p>
          <ul>
            <li><strong>Marque, modèle et référence</strong> du matériel (PAC, chauffe-eau, menuiseries…).</li>
            <li><strong>Caractéristiques de performance</strong> exigées par les aides : résistance thermique R pour un isolant, efficacité énergétique saisonnière ou classe pour un équipement, selon la fiche applicable.</li>
            <li><strong>Surfaces et quantités</strong>, épaisseur de l'isolant, puissance de l'appareil.</li>
            <li><strong>Pose, fournitures, main-d'œuvre et évacuation</strong> des anciens équipements, ligne par ligne.</li>
            <li>Le <strong>calendrier</strong> d'intervention : date de début et durée estimée.</li>
          </ul>
          <p>
            Pour une pompe à chaleur, le devis doit s'appuyer sur un calcul des besoins du
            logement : voir notre article sur le{' '}
            <Link to="/blog/dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026">dimensionnement d'une PAC</Link>.
          </p>

          <h2>4. Prix, TVA et acompte</h2>
          <ul>
            <li>Le devis indique les prix <strong>HT</strong>, le taux de TVA appliqué et le <strong>TTC</strong>.</li>
            <li>La TVA à <strong>5,5 %</strong> concerne les travaux d'amélioration de la performance énergétique dans un logement achevé depuis plus de deux ans. Au-delà de ces cas, le taux peut être de 10 % ou 20 %. Un taux de 20 % sur des travaux qui devraient être à 5,5 % mérite une explication : voir notre article sur la <Link to="/blog/tva-5-5-renovation-energetique-2026">TVA à 5,5 %</Link>.</li>
            <li>L'<strong>acompte</strong> doit rester raisonnable (les guides de la consommation évoquent le plus souvent 30 % maximum) ; méfiez-vous d'un paiement intégral à la signature.</li>
            <li>Vérifiez comment les <strong>aides</strong> sont indiquées : elles se déduisent du coût, mais ne doivent jamais être promises sans condition.</li>
          </ul>

          <h2>5. Comparer plusieurs devis : la méthode</h2>
          <p>Demandez au moins trois devis, puis comparez-les à périmètre identique :</p>
          <ol>
            <li><strong>Même niveau de performance</strong> : mêmes valeurs de R, même puissance, même classe d'équipement.</li>
            <li><strong>Mêmes prestations incluses</strong> : dépose, mise en service, raccordements, remise en état.</li>
            <li><strong>Mêmes garanties</strong> : garantie du matériel, de la pose, SAV, décennale.</li>
            <li><strong>Prix total net d'aides</strong>, une fois les primes réellement accessibles déduites.</li>
          </ol>
          <p>
            Le moins-disant n'est pas toujours le meilleur : un devis très bas peut cacher un
            matériel d'entrée de gamme, une pose incomplète ou des aides irréalistes.
          </p>

          <h2>6. Les signaux d'alerte</h2>
          <ul>
            <li>Démarchage agressif, pression pour signer le jour même, « offre valable aujourd'hui seulement ».</li>
            <li>Promesse de travaux « à 1 € » ou « gratuits » sans détail du financement.</li>
            <li>Mention RGE absente, introuvable dans l'annuaire officiel, ou qui ne correspond pas aux travaux.</li>
            <li>Devis sans marque ni référence, sans surface ni quantité.</li>
            <li>Demande de procuration pour percevoir les aides à votre place sans explication claire.</li>
          </ul>
          <p>
            Pour approfondir, consultez notre dossier sur les{' '}
            <Link to="/blog/arnaques-renovation-energetique-comment-se-proteger-2026">arnaques à la rénovation énergétique</Link>.
            Si le devis est signé à votre domicile ou à distance, le délai légal de rétractation de
            14 jours s'applique généralement ; relisez les conditions avant de commencer les travaux.
          </p>

          <h2>7. Une mention à ne pas oublier : France Rénov'</h2>
          <p>
            Pour les travaux éligibles aux aides, la mention relative à France Rénov' fait désormais
            partie des éléments à contrôler : voir notre article sur la{' '}
            <Link to="/blog/mention-france-renov-obligatoire-devis-2026">mention France Rénov' sur les devis</Link>.
          </p>

          <h2>Pour aller plus loin</h2>
          <p>
            Découvrez notre page <Link to="/pompe-a-chaleur">pompe à chaleur</Link>, estimez votre
            étiquette avec le <Link to="/dpe-gratuit">DPE gratuit</Link>, ou retrouvez tous nos conseils
            dans le <Link to="/blog">blog RenoHab</Link>.
          </p>
          <p className="text-sm text-gray-500">
            Sources : guides pratiques sur les mentions obligatoires des devis de travaux,
            documentation sur la qualification RGE et sur la TVA réduite (article 278-0 bis A du
            CGI). Les règles évoluant, vérifiez-les sur service-public.fr et france-renov.gouv.fr avant
            de signer.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Un devis à faire analyser ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab, Accompagnateur Rénov' agréé, vous met en relation avec des artisans RGE et
            sécurise le montage de vos aides.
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
