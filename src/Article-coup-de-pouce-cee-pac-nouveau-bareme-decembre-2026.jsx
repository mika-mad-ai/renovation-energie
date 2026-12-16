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

const PUBLISHED = '2026-12-16';
const PATH = '/blog/coup-de-pouce-cee-pac-nouveau-bareme-decembre-2026';

export default function ArticleCoupDePouce2026() {
  useSeo({
    title: "Nouveau barème Coup de pouce CEE pompe à chaleur : ce qui change au 11 décembre 2026 | RenoHab",
    description:
      "MaPrimeRénov' par geste s'arrête, mais un arrêté du 8 décembre 2026 relève la prime Coup de pouce CEE pour les pompes à chaleur. Montants, conditions et démarches pour en profiter.",
    path: PATH,
    image: '/blog/coup-de-pouce-cee-pac-nouveau-bareme-decembre-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Nouveau barème Coup de pouce CEE pompe à chaleur : ce qui change au 11 décembre 2026",
      description:
        "MaPrimeRénov' par geste s'arrête, mais un arrêté du 8 décembre 2026 relève la prime Coup de pouce CEE pour les pompes à chaleur. Montants, conditions et démarches pour en profiter.",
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
      about: ['Pompe à chaleur', 'CEE', 'Coup de pouce', 'MaPrimeRénov', 'Aides rénovation énergétique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 16 décembre 2026 · Aides &amp; Financement
          </p>

          <h1>Nouveau barème Coup de pouce CEE pompe à chaleur : ce qui change au 11 décembre 2026</h1>

          <img
            src="/blog/coup-de-pouce-cee-pac-nouveau-bareme-decembre-2026.jpg"
            alt="Unité extérieure de pompe à chaleur air-eau installée sur une maison individuelle"
            className="w-full rounded-xl my-6 object-cover"
            style={{ maxHeight: '400px' }}
          />

          <p className="lead">
            La fermeture de la plateforme MaPrimeRénov' pour les travaux par geste (10 décembre 2026)
            ne signe pas la fin des aides pour les pompes à chaleur. Un{' '}
            <strong>arrêté du 8 décembre 2026</strong> (NOR&nbsp;ECOR2633054A, publié au Journal
            officiel le 10 décembre) relève substantiellement les montants{' '}
            <strong>Coup de pouce CEE</strong> applicables dès le 11 décembre. Voici ce qui change
            concrètement pour votre projet.
          </p>

          <h2>Pourquoi le Coup de pouce CEE monte en puissance</h2>
          <p>
            Jusqu'au 10 décembre 2026, un propriétaire pouvait cumuler{' '}
            <strong>MaPrimeRénov' (volet par geste)</strong> et la prime CEE Coup de pouce pour
            financer sa pompe à chaleur. Ce cumul n'est plus possible : MaPrimeRénov' par geste est
            fermé depuis le 11 décembre 2026. Pour éviter une chute brutale du soutien financier,
            le gouvernement a relevé les <em>bonifications</em> Coup de pouce afin que les ménages
            modestes et intermédiaires conservent un niveau d'aide comparable — voire supérieur —
            à travers le seul canal CEE.
          </p>
          <p>
            Ce mécanisme s'applique aux deux fiches CEE concernées par les pompes à chaleur
            résidentielles :
          </p>
          <ul>
            <li><strong>BAR-TH-171</strong> : pompe à chaleur air/eau (la plus courante en maison individuelle)</li>
            <li><strong>BAR-TH-172</strong> : pompe à chaleur eau/eau ou géothermique</li>
          </ul>

          <h2>Les nouveaux montants au 11 décembre 2026</h2>
          <p>
            Les primes CEE Coup de pouce sont exprimées en kWh cumac (énergie cumulée actualisée
            sur la durée de vie de l'équipement) puis convertis en euros par les fournisseurs
            d'énergie. Le nouvel arrêté ajoute un <em>forfait</em> à la bonification existante :
          </p>

          <h3>PAC air/eau — BAR-TH-171</h3>
          <ul>
            <li>
              <strong>Ménages modestes (Bleu) et intermédiaires (Jaune) :</strong> forfait
              additionnel de <strong>358 000 kWh cumac</strong>, dans la limite de 800 000 kWh
              cumac au total. En valeur approchée, la prime totale atteint{' '}
              <strong>environ 9 000 à 9 400 €</strong> (selon le fournisseur d'énergie et la
              zone climatique), contre 7 200 à 8 700 € avec l'ancien cumul
              MaPrimeRénov' + CEE.
            </li>
            <li>
              <strong>Ménages supérieurs (Violet) :</strong> forfait de{' '}
              <strong>690 000 kWh cumac</strong>, sans plafond de cumul. Cette catégorie, qui
              n'avait pas accès à MaPrimeRénov' par geste, bénéficie ainsi d'un soutien nettement
              renforcé.
            </li>
          </ul>

          <h3>PAC géothermique ou eau/eau — BAR-TH-172</h3>
          <ul>
            <li>
              Forfait additionnel de <strong>644 000 à 828 000 kWh cumac</strong> selon les
              revenus, ce qui représente une prime totale de l'ordre de{' '}
              <strong>14 000 à 20 000 €</strong> pour les projets les plus ambitieux.
            </li>
          </ul>

          <p>
            <em>
              Ces montants sont des estimations indicatives : le montant exact dépend du fournisseur
              d'énergie mandaté, de la puissance de l'équipement, de la surface chauffée et de la
              zone climatique (H1, H2 ou H3). Demandez systématiquement plusieurs devis CEE.
            </em>
          </p>

          <h2>Conditions à respecter pour bénéficier du nouveau barème</h2>
          <p>
            L'arrêté du 8 décembre 2026 fixe plusieurs conditions cumulatives :
          </p>
          <ul>
            <li>
              <strong>Date d'engagement :</strong> l'opération doit être engagée (devis signé) à
              partir du <strong>11 décembre 2026</strong>. Une dérogation permet de remonter
              jusqu'au <strong>27 novembre 2026</strong> (14 jours avant) pour les opérations déjà
              en cours, sous condition de validation par le fournisseur d'énergie.
            </li>
            <li>
              <strong>Pas de dossier MaPrimeRénov' PAC déposé avant le 1er janvier 2027 :</strong>{' '}
              si vous avez commencé une demande MaPrimeRénov' pour votre pompe à chaleur, le nouveau
              forfait Coup de pouce n'est pas applicable. Les deux dispositifs sont désormais
              mutuellement exclusifs.
            </li>
            <li>
              <strong>PAC figurant sur la liste des équipements agréés :</strong> votre installateur
              doit vérifier que le modèle retenu est bien référencé. Une PAC hors liste ne donne
              droit qu'au socle CEE classique, sans la bonification Coup de pouce.
            </li>
            <li>
              <strong>Artisan RGE qualifié :</strong> l'installation doit être réalisée par une
              entreprise certifiée{' '}
              <a href="/pompe-a-chaleur">RGE (Reconnu Garant de l'Environnement)</a>. Vérifiez la
              qualification sur le site officiel France Rénov'.
            </li>
          </ul>

          <h2>Comment en profiter concrètement ?</h2>
          <p>
            La démarche pratique reste similaire à l'ancien parcours MaPrimeRénov' + CEE, mais
            désormais simplifiée en un seul canal :
          </p>
          <ol>
            <li>
              <strong>Obtenez votre DPE à jour</strong> — il détermine votre tranche de revenus
              dans la classification CEE (Bleu, Jaune, Violet). Un{' '}
              <a href="/dpe-gratuit">DPE gratuit avec RenoHab</a> permet de cadrer votre projet.
            </li>
            <li>
              <strong>Faites chiffrer votre installation</strong> par un artisan RGE : demandez-lui
              de préciser le montant CEE Coup de pouce applicable avec le nouveau barème.
            </li>
            <li>
              <strong>Signez le devis après le 11 décembre 2026</strong> (ou vérifiez si votre
              devis antérieur est éligible à la dérogation de 14 jours).
            </li>
            <li>
              <strong>Mandatez un fournisseur d'énergie</strong> (EDF Énergie, TotalEnergies,
              Engie…) ou passez par un courtier CEE pour obtenir la prime. La prime est versée
              directement ou déduite de la facture.
            </li>
          </ol>
          <p>
            En tant qu'<strong>Accompagnateur Rénov' agréé</strong>, RenoHab peut monter votre
            dossier CEE, vérifier l'agrément de votre PAC et coordonner les artisans RGE — vous
            évitant les erreurs qui font perdre la bonification.
          </p>

          <h2>Et les autres aides encore disponibles en 2027 ?</h2>
          <p>
            Le Coup de pouce CEE n'est pas la seule aide pour financer une pompe à chaleur :
          </p>
          <ul>
            <li>
              <strong>Éco-PTZ :</strong> jusqu'à 50 000 € de prêt sans intérêts, cumulable avec
              les CEE, pour financer l'installation sans avance de trésorerie.
            </li>
            <li>
              <strong>TVA à 5,5 % :</strong> applicable sur la fourniture et la pose d'une PAC en
              remplacement d'un système de chauffage existant dans un logement de plus de 2 ans.
            </li>
            <li>
              <strong>MaPrimeRénov' Rénovation d'ampleur :</strong> toujours ouverte pour les
              projets multi-gestes permettant un saut d'au moins deux classes DPE. Elle peut se
              cumuler avec le Coup de pouce CEE dans ce cadre spécifique.
            </li>
          </ul>
          <p>
            Pour une vue d'ensemble du financement de votre rénovation en 2027, consultez notre{' '}
            <a href="/blog">guide des aides disponibles</a>.
          </p>

          <h2>Conclusion</h2>
          <p>
            L'arrêté du 8 décembre 2026 marque un tournant : le financement des pompes à chaleur
            passe définitivement du guichet MaPrimeRénov' vers les{' '}
            <strong>Certificats d'Économies d'Énergie</strong>. Les montants restent attractifs —
            entre 9 000 et 20 000 € selon le type de PAC et les revenus — à condition de signer
            son devis après le 11 décembre et de ne pas avoir de dossier MaPrimeRénov' PAC en
            cours. Si vous prévoyez une installation en 2027, c'est maintenant qu'il faut
            déclencher votre projet.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre pompe à chaleur, financée au maximum</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab monte votre dossier CEE Coup de pouce, vérifie l'agrément de votre PAC et
            coordonne un artisan RGE près de chez vous.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Étudier ma pompe à chaleur
            </a>
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Estimer mon DPE gratuit
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
