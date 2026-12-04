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

const PUBLISHED = '2026-12-04';
const PATH = '/blog/renovation-energetique-sci-aides-2026';

export default function ArticleRenovationEnergSci2026() {
  useSeo({
    title: "SCI et rénovation énergétique : MaPrimeRénov', CEE, éco-PTZ — ce qui est accessible en 2026 | RenoHab",
    description:
      "Votre logement est détenu en SCI ? MaPrimeRénov' est en principe fermée aux sociétés, mais les CEE, la TVA à 5,5 %, l'éco-PTZ et le déficit foncier majoré restent accessibles sous conditions. Le guide complet 2026.",
    path: PATH,
    image: '/blog/renovation-energetique-sci-aides-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "SCI et rénovation énergétique : MaPrimeRénov', CEE, éco-PTZ — ce qui est accessible en 2026",
      description:
        "Votre logement est détenu en SCI ? MaPrimeRénov' est en principe fermée aux sociétés, mais les CEE, la TVA à 5,5 %, l'éco-PTZ et le déficit foncier majoré restent accessibles sous conditions. Le guide complet 2026.",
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
        'Rénovation énergétique',
        'SCI',
        'Société Civile Immobilière',
        'MaPrimeRénov',
        'CEE',
        'Éco-PTZ',
      ],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 4 déc. 2026 · Fiscalité &amp; Aides
          </p>

          <h1>SCI et rénovation énergétique : MaPrimeRénov', CEE, éco-PTZ — ce qui est accessible en 2026</h1>

          <img
            src="/blog/renovation-energetique-sci-aides-2026.jpg"
            alt="Maison détenue en SCI — rénovation énergétique et aides disponibles en 2026"
            className="w-full rounded-xl my-6 object-cover"
            style={{ maxHeight: '420px' }}
          />

          <p className="lead">
            Des centaines de milliers de logements locatifs sont détenus via une Société Civile
            Immobilière (SCI). Or, les règles d'accès aux aides à la rénovation énergétique
            diffèrent selon que vous êtes propriétaire en direct ou via une société. MaPrimeRénov'
            est fermée aux SCI dans la quasi-totalité des cas ; en revanche, les CEE, la TVA à
            5,5 %, l'éco-PTZ et le déficit foncier majoré restent mobilisables, avec quelques
            conditions à maîtriser.
          </p>

          <h2>Pourquoi la forme juridique SCI complique l'accès aux aides ?</h2>
          <p>
            MaPrimeRénov' est un dispositif réservé aux <strong>personnes physiques</strong>
            propriétaires (ou usufruitiers) d'un logement, qu'elles l'occupent ou le louent. Une
            SCI est une personne morale : elle n'est pas éligible à MaPrimeRénov', ni au parcours
            par geste, ni à la rénovation d'ampleur. Cette règle est posée par l'article R.321-15
            du Code de la construction et de l'habitation.
          </p>
          <p>
            Il existe une exception de plus en plus rare : si un associé de la SCI occupe le
            logement à titre de résidence principale <em>et</em> que cet associé est fiscalement
            considéré comme propriétaire occupant au sens de l'Anah, une demande au nom de
            l'associé occupant peut être étudiée. En pratique, cette situation est délicate à
            documenter et l'Anah rejette souvent les dossiers présentés par des SCI.
          </p>

          <h2>MaPrimeRénov' : fermée aux SCI</h2>
          <p>
            Pour être complet : même la <a href="/blog/maprimerenov-proprietaire-bailleur-2026">version bailleur de MaPrimeRénov'</a> ne
            s'adresse qu'aux personnes physiques. Si vous êtes associé d'une SCI, vous ne pouvez
            pas déposer un dossier MaPrimeRénov' au nom de la société — ni au nom de l'associé pour
            un bien détenu en société. Seul un bien dont vous êtes personnellement propriétaire
            (en nom propre, pas via une SCI) ouvre droit à MaPrimeRénov'.
          </p>

          <h2>Les CEE : accessibles à toutes les formes juridiques</h2>
          <p>
            Les <strong>Certificats d'Économies d'Énergie (CEE)</strong> sont le principal levier
            de financement dont dispose une SCI. Contrairement à MaPrimeRénov', les CEE ne sont
            soumis à aucune condition de forme juridique ni de revenus : toute personne — physique
            ou morale — qui fait réaliser des travaux éligibles par un artisan <strong>RGE</strong>{' '}
            peut percevoir une prime CEE.
          </p>
          <ul>
            <li>
              <strong>Pompe à chaleur air/eau</strong> : prime entre 2 500 et 11 500 € selon le
              modèle et les ménages concernés (pour une SCI louant à des ménages modestes, la prime
              bonifiée peut s'appliquer).
            </li>
            <li>
              <strong>Isolation des combles, murs, planchers</strong> : primes CEE encore très
              actives pour ces gestes, désormais exclues de MaPrimeRénov' depuis septembre 2026.
            </li>
            <li>
              <strong>VMC double flux</strong> : fiche BAR-TH-125 toujours en vigueur.
            </li>
            <li>
              <strong>Remplacement des menuiseries</strong> : fiche BAR-TH-104, sans condition de
              revenus.
            </li>
          </ul>
          <p>
            Pour une SCI, les CEE constituent donc le <em>substitut direct</em> à MaPrimeRénov'.
            Renseignez-vous auprès d'un obligé CEE ou d'un agrégateur avant de signer un devis :
            la prime doit être sollicitée <strong>avant le début des travaux</strong>.
          </p>

          <h2>L'éco-PTZ : possible pour une SCI à l'IR</h2>
          <p>
            L'<a href="/blog/eco-ptz-2026-pret-taux-zero-renovation">éco-prêt à taux zéro</a>{' '}
            (éco-PTZ) peut être accordé à une SCI sous deux conditions cumulatives :
          </p>
          <ol>
            <li>
              La SCI n'est <strong>pas soumise à l'impôt sur les sociétés (IS)</strong> — elle
              relève du régime de l'impôt sur le revenu (IR), dit « translucide ».
            </li>
            <li>
              Les travaux portent sur la <strong>résidence principale</strong> d'au moins un
              associé personne physique, ou sur un logement loué à titre de résidence principale.
            </li>
          </ol>
          <p>
            Si ces deux conditions sont remplies, la SCI peut emprunter jusqu'à 50 000 € sans
            intérêts sur 20 ans (plafond 2026 pour une rénovation d'ampleur ou des travaux de
            performance globale). Ce prêt est accordé par une banque partenaire de l'État : il
            est totalement cumulable avec les primes CEE.
          </p>
          <p>
            Attention : une SCI soumise à l'IS est exclue de l'éco-PTZ. Vérifiez votre régime
            fiscal avant de vous lancer.
          </p>

          <h2>TVA à 5,5 % : un avantage ouvert à tous, y compris aux SCI</h2>
          <p>
            La <a href="/blog/tva-5-5-renovation-energetique-2026">TVA à taux réduit de 5,5 %</a>{' '}
            s'applique à tous les travaux de rénovation énergétique portant sur un logement achevé
            depuis plus de deux ans. Aucune condition de revenus, aucune condition de forme
            juridique : la SCI bénéficie de la TVA réduite sur la facture de l'artisan, qu'elle
            soit à l'IR ou à l'IS.
          </p>
          <p>
            L'économie est immédiate et automatique : sur un chantier de 20 000 € HT, passer de
            la TVA à 20 % à 5,5 % représente une économie de 2 900 €. L'artisan applique
            directement le taux réduit sur devis et facture ; depuis 2024, le formulaire Cerfa a
            été supprimé et remplacé par une simple attestation sur l'honneur.
          </p>

          <h2>Déficit foncier majoré à 21 400 € : accessible aux SCI à l'IR</h2>
          <p>
            Pour les propriétaires bailleurs, l'article 156-I-3° du Code général des impôts permet
            de déduire le déficit foncier de son revenu global, dans la limite de 10 700 € par an.
            Ce plafond est doublé à <strong>21 400 €</strong> pour les travaux permettant de
            sortir un logement du statut de passoire thermique (passage de classe E, F ou G vers
            au moins D), conformément au{' '}
            <a href="/blog/deficit-foncier-21400-decret-novembre-2026-conditions-dpe">
              décret n° 2026-1062 du 17 novembre 2026
            </a>.
          </p>
          <p>
            Ce dispositif est accessible aux <strong>SCI à l'IR</strong> : les charges foncières
            supportées par la société remontent à chaque associé au prorata de ses parts et
            s'imputent sur son propre revenu global. Une SCI à l'IS est exclue de ce mécanisme
            (les charges sont déductibles du résultat de la société, mais pas du revenu personnel
            des associés).
          </p>
          <p>
            Conditions à respecter pour le plafond doublé :
          </p>
          <ul>
            <li>Deux DPE obligatoires : un avant travaux (classe E, F ou G) et un après (au moins D).</li>
            <li>L'engagement de louer en résidence principale pendant 3 ans après la dernière année d'imputation.</li>
            <li>Les travaux doivent être réalisés par des artisans RGE.</li>
          </ul>

          <h2>Tableau récapitulatif : SCI à l'IR vs SCI à l'IS</h2>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-emerald-50 text-emerald-900">
                  <th className="border border-emerald-200 px-4 py-2 text-left">Dispositif</th>
                  <th className="border border-emerald-200 px-4 py-2 text-center">SCI à l'IR</th>
                  <th className="border border-emerald-200 px-4 py-2 text-center">SCI à l'IS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 px-4 py-2">MaPrimeRénov'</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-red-600">✗ Non éligible</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-red-600">✗ Non éligible</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">Primes CEE</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-emerald-600">✓ Oui</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-emerald-600">✓ Oui</td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-4 py-2">TVA à 5,5 %</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-emerald-600">✓ Oui</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-emerald-600">✓ Oui</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">Éco-PTZ</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-emerald-600">✓ Sous conditions</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-red-600">✗ Non éligible</td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-4 py-2">Déficit foncier 21 400 €</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-emerald-600">✓ Oui (associés IR)</td>
                  <td className="border border-gray-200 px-4 py-2 text-center text-red-600">✗ Non applicable</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Que faire en pratique ?</h2>
          <p>
            Si votre logement est détenu en SCI, voici la démarche recommandée avant de lancer
            un chantier de rénovation :
          </p>
          <ol>
            <li>
              <strong>Faites réaliser un DPE</strong> pour connaître la classe actuelle et
              identifier les travaux prioritaires. Consultez{' '}
              <a href="/dpe-gratuit">notre simulateur DPE gratuit</a> pour une première estimation.
            </li>
            <li>
              <strong>Vérifiez le régime fiscal de votre SCI</strong> (IR ou IS) : c'est ce qui
              détermine l'accès à l'éco-PTZ et au déficit foncier majoré.
            </li>
            <li>
              <strong>Contactez un agrégateur CEE avant de signer un devis</strong> : la prime doit
              être engagée en amont du chantier, et l'artisan doit impérativement être certifié
              RGE dans la spécialité concernée.
            </li>
            <li>
              <strong>Envisagez le déficit foncier majoré</strong> si vous êtes à l'IR et que le
              logement est actuellement en classe E, F ou G : un saut jusqu'en D ou mieux peut
              générer jusqu'à 21 400 € de déduction par an.
            </li>
          </ol>
          <p>
            En tant qu'<strong>Accompagnateur Rénov' agréé</strong>, RenoHab accompagne
            également les propriétaires en SCI pour construire un plan de financement combinant
            CEE, éco-PTZ et avantages fiscaux — même sans accès à MaPrimeRénov'.
          </p>

          <h2>Pour aller plus loin</h2>
          <ul>
            <li>
              <a href="/blog/cee-2026-prime-energie-comment-en-profiter">Prime CEE 2026 : comment en profiter</a>
            </li>
            <li>
              <a href="/blog/eco-ptz-2026-pret-taux-zero-renovation">Éco-PTZ 2026 : financer sans payer d'intérêts</a>
            </li>
            <li>
              <a href="/blog/deficit-foncier-renovation-energetique-2026">Déficit foncier et rénovation énergétique : plafond doublé à 21 400 €</a>
            </li>
            <li>
              <a href="/blog/maprimerenov-proprietaire-bailleur-2026">MaPrimeRénov' bailleur 2026 : les aides pour les logements locatifs en nom propre</a>
            </li>
          </ul>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre SCI veut rénover ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            CEE, éco-PTZ, TVA réduite : RenoHab identifie toutes les aides disponibles pour votre
            logement détenu en société et monte le dossier à votre place.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer mon DPE
            </a>
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Découvrir la pompe à chaleur
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
