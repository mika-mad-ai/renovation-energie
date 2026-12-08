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

const PUBLISHED = '2026-12-08';
const PATH = '/blog/denormandie-2027-investir-renover-ancien-guide';

export default function ArticleDenormandie2027() {
  useSeo({
    title: "Dispositif Denormandie 2027 : investir dans l'ancien rénové et réduire ses impôts | RenoHab",
    description:
      "Le Denormandie est la seule réduction d'impôt encore disponible pour l'investissement locatif dans l'ancien. Conditions, avantages fiscaux, travaux obligatoires et prolongation jusqu'en 2028 : le guide complet 2027.",
    path: PATH,
    image: '/blog/denormandie-2027-investir-renover-ancien-guide.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Dispositif Denormandie 2027 : investir dans l'ancien rénové pour défiscaliser",
      description:
        "Le Denormandie est la seule réduction d'impôt encore disponible pour l'investissement locatif dans l'ancien. Conditions, avantages fiscaux, travaux obligatoires et prolongation jusqu'en 2028 : le guide complet 2027.",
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
      about: ['Dispositif Denormandie', 'Investissement locatif', 'Rénovation énergétique', 'Défiscalisation immobilière'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 8 décembre 2026 · Fiscalité &amp; Investissement
          </p>

          <h1>Dispositif Denormandie 2027 : investir dans l'ancien rénové pour défiscaliser</h1>

          <img
            src="/blog/denormandie-2027-investir-renover-ancien-guide.jpg"
            alt="Immeuble ancien en centre-ville rénové dans le cadre du dispositif Denormandie"
            className="rounded-2xl w-full object-cover max-h-80 mb-6"
            loading="lazy"
          />

          <p className="lead">
            Depuis la fin du Pinel au 31 décembre 2024, le <strong>dispositif Denormandie</strong>{' '}
            est devenu la principale réduction d'impôt accessible pour les investisseurs locatifs
            dans l'immobilier ancien. En décembre 2026, il court jusqu'au 31 décembre 2027 et une
            prolongation d'un an — jusqu'en 2028 — est en discussion dans le cadre du projet de loi
            de finances (PLF) 2027. Tour d'horizon complet pour savoir si ce dispositif vous
            correspond et comment l'activer.
          </p>

          <h2>Qu'est-ce que le dispositif Denormandie ?</h2>
          <p>
            Créé en 2019 et baptisé du nom de l'ancien ministre du Logement Julien Denormandie, ce
            dispositif fiscal s'adresse aux particuliers qui achètent un logement <strong>ancien</strong>{' '}
            dans une commune éligible pour le <strong>rénover et le louer</strong>. En échange d'un
            engagement de location à loyer modéré, l'État accorde une <strong>réduction d'impôt sur
            le revenu</strong> calculée sur le prix d'achat, travaux inclus.
          </p>
          <p>
            Il comble un vide laissé par le Pinel, réservé au neuf : avec le Denormandie, l'objectif
            est double — revitaliser les centres-villes dégradés et améliorer la qualité du parc
            locatif privé, notamment sa performance énergétique.
          </p>

          <h2>Les avantages fiscaux : combien économise-t-on ?</h2>
          <p>
            La réduction d'impôt est calculée sur le <strong>prix d'acquisition + coût des travaux</strong>,
            dans la limite de <strong>300 000 € par an</strong> et de <strong>5 500 €/m²</strong>.
            Son taux dépend de la durée d'engagement locatif choisie :
          </p>
          <ul>
            <li><strong>6 ans</strong> : réduction de <strong>12 %</strong> → jusqu'à 36 000 € d'impôt économisé</li>
            <li><strong>9 ans</strong> : réduction de <strong>18 %</strong> → jusqu'à 54 000 € d'impôt économisé</li>
            <li><strong>12 ans</strong> : réduction de <strong>21 %</strong> → jusqu'à 63 000 € d'impôt économisé</li>
          </ul>
          <p>
            La réduction est répartie sur toute la durée d'engagement, soit environ 2 000 à
            5 250 € de gain fiscal annuel selon les cas. Elle est soumise au plafonnement global des
            niches fiscales de 10 000 € par an.
          </p>

          <h2>Quelles conditions pour en bénéficier ?</h2>

          <h3>Une commune éligible</h3>
          <p>
            Le logement doit être situé dans l'une des communes du plan{' '}
            <strong>Action Cœur de Ville</strong> ou ayant signé une{' '}
            <strong>Opération de Revitalisation du Territoire (ORT)</strong>. Plus de 240 communes
            sont aujourd'hui éligibles, dont Clermont-Ferrand, Le Mans, Limoges, Perpignan,
            Poitiers ou encore Calais. La liste complète est disponible sur le site du ministère
            du Logement.
          </p>

          <h3>Des travaux représentant au moins 25 % du coût total</h3>
          <p>
            Pour être éligible, le montant des travaux doit représenter{' '}
            <strong>au minimum 25 % du coût total de l'opération</strong> (prix d'achat + travaux).
            Ces travaux doivent améliorer la performance énergétique du logement : isolation,
            chauffage, ventilation, menuiseries… Ils doivent être réalisés par des entreprises
            professionnelles et être justifiés par des factures.
          </p>

          <h3>Amélioration du DPE obligatoire</h3>
          <p>
            Les travaux doivent permettre au logement d'atteindre une performance énergétique
            correspondant à au moins <strong>la classe D du DPE</strong>, ou de faire gagner{' '}
            <strong>au moins 2 classes</strong> à un logement déjà classé C ou D. En pratique,
            cela écarte les passoires thermiques les plus dégradées (G ou F) sauf rénovation
            d'envergure, et incite à des travaux sérieux. C'est là qu'un accompagnement par un
            professionnel comme RenoHab prend tout son sens, notamment pour combiner{' '}
            <a href="/dpe-gratuit">une estimation DPE</a> et un plan de travaux cohérent.
          </p>

          <h3>Location à loyer plafonné</h3>
          <p>
            Le logement doit être loué à titre de <strong>résidence principale</strong> du
            locataire, dans des délais de 12 mois après l'achat ou la fin des travaux. Les
            loyers sont plafonnés selon la zone géographique (zones A, Abis, B1, B2, C), avec
            des niveaux légèrement inférieurs au marché libre — ce qui justifie l'avantage
            fiscal. Les ressources du locataire sont également plafonnées.
          </p>

          <h2>Rénovation énergétique et Denormandie : un duo naturel</h2>
          <p>
            Le Denormandie force les travaux, mais les aides à la rénovation énergétique peuvent
            venir compléter le financement du chantier. Contrairement à une idée reçue, le fait de
            percevoir MaPrimeRénov' ou des{' '}
            <a href="/blog">primes CEE</a> ne remet pas en cause le Denormandie — ces aides viennent
            simplement réduire le prix de revient des travaux (et donc la base fiscale Denormandie),
            mais elles n'entraînent pas de déchéance du droit à réduction d'impôt.
          </p>
          <p>
            En pratique, une{' '}
            <a href="/pompe-a-chaleur">pompe à chaleur air/eau</a> couplée à une isolation des
            combles permet souvent de sauter 2 à 3 classes DPE, de satisfaire l'exigence du
            dispositif et de maximiser les aides disponibles (TVA 5,5 %, CEE, éco-PTZ).
          </p>

          <h2>Prolongation jusqu'en 2028 : ce que prévoit le PLF 2027</h2>
          <p>
            Le Denormandie arrive normalement à échéance le{' '}
            <strong>31 décembre 2027</strong>. Dans le cadre du projet de loi de finances 2027,
            le Sénat a adopté le 25 novembre 2026 un amendement (I-2276) proposé par la
            sénatrice Sophie Primas pour le prolonger d'un an,{' '}
            <strong>jusqu'au 31 décembre 2028</strong>. Le gouvernement a émis un avis de sagesse.
          </p>
          <p>
            Toutefois, ce vote n'est pas définitif : la commission mixte paritaire Assemblée
            nationale–Sénat se réunit début décembre 2026 pour arrêter le texte final. La
            prolongation pourrait être maintenue, modifiée ou supprimée. <strong>En attendant
            la promulgation de la loi, la date de fin officielle reste le 31 décembre 2027.</strong>
          </p>
          <p>
            Pour les investisseurs qui hésitent, l'horizon 2027 reste suffisamment proche pour
            agir en 2026-2027 : le dépôt de dossier doit intervenir avant la date de fin du
            dispositif, les travaux pouvant s'étaler sur une ou deux années supplémentaires.
          </p>

          <h2>Denormandie vs Pinel : quelles différences clés ?</h2>
          <ul>
            <li><strong>Denormandie</strong> : ancien + travaux, communes ORT/ACV (villes moyennes), taux identiques au Pinel</li>
            <li><strong>Pinel</strong> : neuf uniquement, zones A/B1/B2, supprimé le 31 décembre 2024</li>
            <li>Le Denormandie est aujourd'hui <strong>le seul dispositif de défiscalisation locative neuf/réhabilitation encore actif</strong></li>
            <li>L'obligation de rénover le DPE le rend cohérent avec les enjeux de la transition énergétique</li>
          </ul>

          <h2>Comment démarrer son projet Denormandie ?</h2>
          <p>
            Voici les étapes essentielles pour sécuriser un investissement Denormandie :
          </p>
          <ol>
            <li><strong>Vérifier l'éligibilité de la commune</strong> sur la liste officielle des communes ORT/ACV</li>
            <li><strong>Faire estimer le DPE actuel</strong> du logement ciblé — c'est le point de départ du plan de travaux</li>
            <li><strong>Établir un plan de travaux</strong> avec un professionnel RGE pour atteindre la classe D et dépasser les 25 % de coût travaux</li>
            <li><strong>Vérifier les plafonds de loyers</strong> de la zone, pour s'assurer que l'investissement reste rentable</li>
            <li><strong>Déposer le dossier</strong> auprès de l'administration fiscale (déclaration 2044EB) avant la date limite du dispositif</li>
            <li><strong>Cumuler avec les aides travaux</strong> (CEE, éco-PTZ, TVA 5,5 %) pour réduire le reste à charge</li>
          </ol>
          <p>
            En tant qu'Accompagnateur Rénov' agréé, RenoHab peut vous aider à{' '}
            <a href="/dpe-gratuit">évaluer la performance énergétique</a> du bien visé, construire
            le plan de travaux éligible et coordonner les artisans RGE — trois étapes clés pour
            que votre investissement Denormandie tienne toutes ses promesses fiscales et
            énergétiques.
          </p>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre projet Denormandie commence ici</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Audit énergétique, plan de travaux RGE, montage des aides : RenoHab vous accompagne
            de l'estimation DPE jusqu'à la livraison du chantier.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer le DPE du bien
            </a>
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Simuler une pompe à chaleur
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
