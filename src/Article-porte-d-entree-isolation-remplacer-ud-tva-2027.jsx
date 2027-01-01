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

const PUBLISHED = '2027-01-01';
const PATH = '/blog/porte-d-entree-isolation-remplacer-ud-tva-2027';
const IMG = '/blog/porte-d-entree-isolation-remplacer-ud-tva-2027.jpg';
const TITLE = "Porte d'entrée : l'isoler ou la remplacer ? Coefficient Ud, TVA et aides en 2027";
const DESC =
  "Une porte d'entrée mal isolée laisse passer le froid et les courants d'air. Isoler ou remplacer, comprendre le coefficient Ud, la TVA réduite et les aides : le guide pour bien décider.";

export default function ArticlePorteEntreeIsolation2027() {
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
      image: `https://renohab.fr${IMG}`,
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
      about: ["Porte d'entrée", 'Isolation', 'Coefficient Ud', 'TVA réduite'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">Publié le 1er janvier 2027 · Isolation</p>

          <h1>{TITLE}</h1>

          <img
            src={IMG}
            alt="Porte d'entrée d'une maison"
            className="rounded-2xl w-full h-auto"
            width="1200"
            height="800"
          />

          <p className="lead">
            On isole les combles, les murs, parfois les fenêtres, mais on oublie souvent la porte
            d'entrée. Pourtant, c'est une paroi mince, percée de joints et de serrures, par laquelle
            le froid s'invite dès les premiers jours de janvier. Faut-il l'isoler, la remplacer, et
            que peut-on espérer côté aides ? Voici les repères pour décider sans vous tromper.
          </p>

          <h2>Pourquoi une porte d'entrée perd de la chaleur</h2>
          <p>Trois phénomènes se cumulent :</p>
          <ul>
            <li><strong>La conduction</strong> : une porte ancienne en bois mince, en métal ou avec un vitrage simple transmet facilement la chaleur vers l'extérieur.</li>
            <li><strong>Les infiltrations d'air</strong> : joints usés, seuil mal ajusté, boîte aux lettres ou trou de serrure mal obturés créent des courants d'air.</li>
            <li><strong>Les ponts thermiques</strong> : le pourtour du dormant, mal calfeutré, laisse passer le froid et peut provoquer de la condensation.</li>
          </ul>
          <p>
            La porte représente une faible surface de l'enveloppe : ne lui attribuez pas la première
            place de vos travaux. Mais c'est une intervention ciblée, rapide, et elle améliore
            nettement le confort près de l'entrée.
          </p>

          <h2>Comprendre le coefficient Ud</h2>
          <p>
            Le <strong>Ud</strong> (en W/m².K) mesure la capacité de la porte complète, cadre
            compris, à laisser passer la chaleur : <strong>plus il est bas, mieux la porte isole</strong>.
            C'est la valeur à exiger sur le devis et la fiche technique. Attention à ne pas la
            confondre avec d'autres coefficients (Uw pour les fenêtres, Up pour la partie pleine
            seule) : seul le Ud concerne la porte dans son ensemble.
          </p>

          <h2>Isoler l'existante ou la remplacer ?</h2>
          <h3>Les solutions d'amélioration</h3>
          <ul>
            <li>Remplacer les joints d'étanchéité du dormant et du seuil.</li>
            <li>Poser un bas de porte ou un seuil à soufflet.</li>
            <li>Calfeutrer le pourtour du cadre (mastic, mousse adaptée).</li>
            <li>Ajouter un rideau isolant côté intérieur, ou un sas d'entrée si la place le permet.</li>
          </ul>
          <p>
            Ces gestes coûtent peu et traitent surtout les infiltrations d'air. Ils sont pertinents
            si la porte est saine, bien ajustée et d'un bon niveau d'isolation de base.
          </p>
          <h3>Quand le remplacement s'impose</h3>
          <ul>
            <li>Porte vitrée en simple vitrage ou panneau très mince.</li>
            <li>Bois gauchi, cadre déformé, fermeture qui ne joint plus.</li>
            <li>Condensation ou moisissures récurrentes autour du cadre.</li>
            <li>Besoin d'améliorer aussi la sécurité ou l'isolation acoustique.</li>
          </ul>

          <h2>TVA et aides : ce qu'il faut savoir</h2>
          <p>
            Pour une porte d'entrée remplacée seule, le principal levier financier est la{' '}
            <strong>TVA réduite</strong> : selon les informations publiées par l'administration
            (Service-Public), le taux de <strong>5,5 %</strong> s'applique aux portes d'entrée donnant
            sur l'extérieur dont le coefficient <strong>Ud est inférieur ou égal à 1,7 W/m².K</strong>,
            posées dans un logement de plus de deux ans. Dans les autres cas, les travaux
            d'amélioration relèvent en général du taux de 10 %.
          </p>
          <p>
            Côté subventions, MaPrimeRénov' et l'éco-PTZ ne financent en principe pas une porte
            d'entrée seule ; elle peut en revanche s'intégrer à un projet global de rénovation
            d'ampleur. Les conditions évoluant régulièrement, faites valider le taux de TVA et
            l'éligibilité sur votre devis avant de signer, notamment avec votre conseiller
            France Rénov'. Un artisan certifié RGE reste le bon réflexe pour les travaux ouvrant
            droit à des aides.
          </p>

          <h2>Bien choisir sa porte : la checklist</h2>
          <ol>
            <li>Exigez le <strong>Ud</strong> de la porte complète, pas seulement celui du panneau.</li>
            <li>Vérifiez le matériau (PVC, aluminium à rupture de pont thermique, bois, mixte) et l'épaisseur d'isolant.</li>
            <li>Limitez la surface vitrée ou choisissez un double vitrage performant.</li>
            <li>Contrôlez la qualité des joints et du seuil, ainsi que la pose (étanchéité du pourtour).</li>
            <li>Vérifiez les règles de copropriété ou d'urbanisme si la porte est visible de la rue (déclaration préalable possible, notamment en zone protégée).</li>
          </ol>

          <h2>Une porte dans une stratégie globale</h2>
          <p>
            Une porte performante ne compensera pas des combles non isolés ou un chauffage vieillissant.
            Pour classer vos priorités, commencez par connaître votre niveau de performance avec notre{' '}
            <a href="/dpe-gratuit">estimation de DPE gratuite</a>, puis étudiez le remplacement de
            votre système de chauffage avec la <a href="/pompe-a-chaleur">pompe à chaleur</a>. Vous
            pouvez aussi lancer le simulateur d'aides depuis <a href="/">la page d'accueil</a> et
            retrouver nos autres guides dans le <a href="/blog">blog RenoHab</a>.
          </p>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Par où commencer vos travaux ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Audit, plan de travaux, montage des aides : RenoHab vous accompagne pour rénover dans le bon ordre.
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
