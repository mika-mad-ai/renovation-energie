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

const PUBLISHED = '2026-12-28';
const PATH = '/blog/validite-dpe-duree-quand-refaire-2026';
const TITLE = "Validité du DPE : combien de temps est-il valable et quand faut-il le refaire ?";
const DESC =
  "Un DPE est valable 10 ans s'il date d'après le 1er juillet 2021. Anciens DPE périmés, vente, location, travaux : les règles pour savoir quand refaire le vôtre.";

export default function ArticleValiditeDpe() {
  useSeo({
    title: `${TITLE} | RenoHab`,
    description: DESC,
    path: PATH,
    image: '/blog/validite-dpe-duree-quand-refaire-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: TITLE,
      description: DESC,
      image: 'https://renohab.fr/blog/validite-dpe-duree-quand-refaire-2026.jpg',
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
      about: ['DPE', 'Validité du diagnostic de performance énergétique', 'Vente et location'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <img
            src="/blog/validite-dpe-duree-quand-refaire-2026.jpg"
            alt="Étiquette du diagnostic de performance énergétique d'un logement"
            className="w-full rounded-2xl shadow-card !mt-0 mb-6"
          />
          <p className="text-sm text-gray-500 !mb-2">Publié le 28 décembre 2026 · DPE</p>

          <h1>{TITLE}</h1>

          <p className="lead">
            Vous vendez, vous louez ou vous venez de finir des travaux, et un doute s'installe :
            votre diagnostic de performance énergétique (DPE) est-il encore valable ? La règle de
            base est simple (10 ans), mais les DPE anciens et certains cas particuliers réservent
            des surprises. Voici comment vérifier votre situation.
          </p>

          <h2>La règle générale : 10 ans à compter de la réalisation</h2>
          <p>
            Un DPE réalisé à partir du <strong>1er juillet 2021</strong> (date de l'entrée en
            vigueur de la réforme du diagnostic) est valable <strong>10 ans</strong> à compter de
            sa date de réalisation. Pour une vente, il doit être valide à la date de signature de
            la promesse de vente ; pour une location, à la date de signature du bail.
          </p>

          <h2>Les anciens DPE : attention aux dates d'expiration</h2>
          <p>
            Les DPE antérieurs à la réforme de juillet 2021 ont vu leur validité écourtée :
          </p>
          <ul>
            <li><strong>DPE réalisés entre 2013 et 2017</strong> : plus valables depuis le 1er janvier 2023.</li>
            <li><strong>DPE réalisés entre 2018 et le 30 juin 2021</strong> : plus valables depuis le 1er janvier 2025.</li>
          </ul>
          <p>
            En pratique, si votre diagnostic date d'avant juillet 2021, considérez qu'il est
            périmé et qu'un nouveau DPE est nécessaire pour vendre ou louer. En cas de doute,
            vérifiez la date directement sur votre document ou auprès d'un diagnostiqueur.
          </p>

          <h2>Vente ou location : quand le DPE est-il exigé ?</h2>
          <ul>
            <li><strong>Vente</strong> : le DPE doit figurer dès l'annonce (étiquette énergie) et être annexé à la promesse puis à l'acte de vente.</li>
            <li><strong>Location</strong> : il est joint au bail. Sa classe conditionne aussi la possibilité de louer : les logements classés G sont déjà concernés par l'interdiction de location, les F le seront en 2028 et les E en 2034 (voir notre article sur <a href="/blog/interdiction-location-classe-f-2028">l'interdiction de location des logements F</a>).</li>
          </ul>

          <h2>Faut-il refaire son DPE après des travaux ?</h2>
          <p>
            Oui, c'est même recommandé. Un DPE valable reste attaché au logement tel qu'il était le
            jour du diagnostic : si vous avez isolé, changé de chauffage ou de fenêtres, le
            résultat ne reflète plus le bien. Refaire le DPE permet de :
          </p>
          <ul>
            <li>faire apparaître le gain de classe obtenu (et donc la valeur verte du bien) ;</li>
            <li>sortir de la liste des logements concernés par les restrictions de location ;</li>
            <li>présenter un document à jour aux acheteurs ou locataires.</li>
          </ul>
          <p>
            Inversement, un DPE encore valable n'est pas révisable simplement parce que vous le
            jugez défavorable : en cas d'erreur manifeste, une procédure de contestation existe
            (voir <a href="/blog/contester-dpe-errone-recours-contre-expertise-2026">comment contester un DPE erroné</a>).
          </p>

          <h2>Réforme du calcul en 2026 : un DPE ancien à refaire ?</h2>
          <p>
            Le nouveau mode de calcul entré en vigueur au 1er janvier 2026 (coefficient de
            conversion de l'électricité abaissé) a fait gagner une classe à de nombreux logements
            chauffés à l'électricité. Si votre DPE est encore valable mais défavorable, renseignez-vous
            avant d'engager des démarches : consultez notre article sur le{' '}
            <a href="/blog/nouveau-calcul-dpe-2026-reclassement">nouveau calcul du DPE et le reclassement</a>.
          </p>

          <h2>Comment vérifier et retrouver son DPE ?</h2>
          <ul>
            <li>Chaque DPE porte un numéro d'identification à 13 caractères et est enregistré dans l'observatoire de l'ADEME : vous pouvez le retrouver ou en vérifier l'authenticité.</li>
            <li>Notez la date de réalisation (et non la date de remise du document).</li>
            <li>Faites appel à un diagnostiqueur certifié : un DPE établi par une personne non certifiée n'a aucune valeur.</li>
          </ul>

          <h2>Avant de payer un diagnostic : faites une première estimation</h2>
          <p>
            Pour savoir où vous en êtes avant de commander un DPE officiel, vous pouvez réaliser une{' '}
            <a href="/dpe-gratuit">estimation gratuite de votre DPE</a> avec RenoHab. Elle ne remplace
            pas le diagnostic réglementaire, mais elle donne une idée de votre classe et des travaux
            qui feraient progresser votre logement — par exemple une{' '}
            <a href="/pompe-a-chaleur">pompe à chaleur</a>. Retrouvez aussi tous nos conseils sur le{' '}
            <a href="/blog">blog RenoHab</a>.
          </p>

          <h2>À retenir</h2>
          <ul>
            <li>DPE réalisé depuis le 1er juillet 2021 : valable 10 ans.</li>
            <li>DPE de 2013 à 2017 : périmé depuis le 1er janvier 2023 ; DPE de 2018 à juin 2021 : périmé depuis le 1er janvier 2025.</li>
            <li>Vente : validité à la signature de la promesse ; location : à la signature du bail.</li>
            <li>Après des travaux, refaire un DPE permet de valoriser le gain de classe.</li>
          </ul>
          <p className="text-sm text-gray-500">
            Sources : service-public.fr et ministère de la Transition écologique (réforme du DPE de
            juillet 2021 et calendrier de validité des anciens diagnostics). Vérifiez votre situation
            auprès d'un diagnostiqueur certifié.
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
