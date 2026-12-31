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


const PUBLISHED = '2026-12-31';
const PATH = '/blog/pompe-a-chaleur-r32-r290-fluide-frigorigene-1er-janvier-2027';
const IMG = '/blog/pompe-a-chaleur-r32-r290-fluide-frigorigene-1er-janvier-2027.jpg';
const TITLE = "Pompe à chaleur : R32 ou R290 ? Ce que change l'échéance du 1er janvier 2027 pour votre achat";
const DESC =
  "Au 1er janvier 2027, les pompes à chaleur neuves au R32 sortent du marché européen pour les petites puissances. Ce que ça change pour votre devis, votre installation existante et votre choix entre R32 et R290.";

export default function ArticlePacFluideFrigorigene2027() {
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
      about: ['Pompe à chaleur', 'Fluide frigorigène', 'R32', 'R290', 'Règlement F-gaz'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <img
            src={IMG}
            alt="Unité extérieure d'une pompe à chaleur installée à l'extérieur d'une maison"
            className="w-full rounded-2xl shadow-card !mt-0 mb-6"
          />
          <p className="text-sm text-gray-500 !mb-2">Publié le 31 décembre 2026 · Chauffage</p>

          <h1>{TITLE}</h1>

          <p className="lead">
            Demain, 1er janvier 2027, une nouvelle étape du règlement européen sur les gaz fluorés (« F-gaz »)
            s'applique aux pompes à chaleur neuves. Vous avez un devis en cours ou un projet pour 2027 ? Voici ce que
            cela change concrètement, ce que cela ne change pas, et les questions à poser à votre installateur.
          </p>

          <h2>Ce que prévoit le règlement européen</h2>
          <p>
            Le règlement (UE) 2024/573, en vigueur depuis mars 2024, a remplacé le règlement F-gaz de 2014. Il
            organise la sortie progressive des fluides frigorigènes à fort pouvoir de réchauffement global (PRG) dans
            les équipements neufs. Pour les pompes à chaleur, l'échéance qui nous intéresse est le{' '}
            <strong>1er janvier 2027</strong> : à cette date, sont concernés la mise sur le marché de :
          </p>
          <ul>
            <li>
              <strong>pompes à chaleur monoblocs</strong> (jusqu'à 50 kW) ;
            </li>
            <li>
              <strong>pompes à chaleur air/eau bi-blocs de 12 kW ou moins</strong> ;
            </li>
          </ul>
          <p>
            contenant un gaz fluoré dont le PRG est supérieur ou égal à 150. Le <strong>R32</strong>, très répandu
            aujourd'hui (PRG de 675), est donc visé. Les bi-blocs air/eau de plus de 12 kW ont une échéance plus
            tardive (2033), et les climatisations réversibles air/air bi-blocs de 12 kW ou moins sont concernées plus
            tard également (2029). Les calendriers détaillés varient selon le type d'appareil et la puissance : le
            texte officiel fait foi.
          </p>

          <h2>Ce que cela ne change pas : votre installation existante</h2>
          <p>
            L'interdiction porte sur la <strong>mise sur le marché d'appareils neufs</strong>, pas sur l'usage. Une
            pompe à chaleur au R32 déjà installée reste légale, utilisable et réparable. Elle n'a pas à être
            remplacée. Si vous l'avez achetée en 2024 ou 2025, vous n'avez aucune démarche à faire.
          </p>

          <h2>R32 ou R290 : quelles différences pour vous ?</h2>
          <h3>Le R32</h3>
          <ul>
            <li>Fluide de la génération actuelle, très présent chez les fabricants et les installateurs.</li>
            <li>PRG de 675 : plus élevé que le seuil de 150 retenu par le règlement.</li>
            <li>Classé faiblement inflammable.</li>
          </ul>
          <h3>Le R290 (propane)</h3>
          <ul>
            <li>Fluide naturel, PRG très faible (de l'ordre de 0,02) : il n'est pas un gaz fluoré et n'est pas visé par l'interdiction.</li>
            <li>Classé plus inflammable (catégorie A3) : les fabricants conçoivent donc des appareils avec une charge réduite et des dispositifs de sécurité, et l'installateur doit respecter les consignes d'implantation du constructeur.</li>
            <li>Le R290 se rencontre surtout sur les pompes à chaleur monoblocs, où le circuit frigorifique reste en usine.</li>
          </ul>
          <p>
            Pour un particulier, l'enjeu n'est pas de choisir « le bon fluide » en soi, mais de s'assurer que
            l'appareil proposé est <strong>conforme à la réglementation en vigueur à la date de mise sur le marché</strong> et
            que son installateur est qualifié pour le manipuler.
          </p>

          <h2>Les questions à poser avant de signer un devis en 2027</h2>
          <ol>
            <li>
              <strong>Quel est le fluide frigorigène et sa charge ?</strong> Il doit figurer sur la fiche technique et
              la plaque de l'appareil.
            </li>
            <li>
              <strong>Le modèle est-il neuf ou issu d'un stock ?</strong> Des appareils déjà mis sur le marché avant
              l'échéance peuvent encore être vendus : ce n'est pas illégal, mais demandez ce que cela implique pour la
              maintenance à long terme (disponibilité du fluide et des pièces).
            </li>
            <li>
              <strong>Un installateur formé ?</strong> La manipulation des fluides frigorigènes exige une attestation
              de capacité ; pour le R290, demandez si l'équipe est formée aux appareils à fluide inflammable.
            </li>
            <li>
              <strong>Le matériel est-il éligible aux aides ?</strong> Vérifiez le rendement saisonnier (ETAS) et la
              référence exacte du matériel sur le devis (voir notre article sur{' '}
              <a href="/blog/cop-scop-etas-pompe-a-chaleur-lire-fiche-technique-2026">la lecture d'une fiche technique</a>).
            </li>
            <li>
              <strong>Où sera posée l'unité extérieure ?</strong> Les constructeurs précisent des distances et des
              dégagements ; pour le voisinage, consultez{' '}
              <a href="/blog/pompe-a-chaleur-bruit-voisinage-regles-recours-2026">notre guide bruit et voisinage</a>.
            </li>
          </ol>

          <h2>Faut-il se précipiter pour acheter du R32 avant l'échéance ?</h2>
          <p>
            Non, pas pour cette seule raison. Acheter à la hâte un modèle pour « profiter du R32 » n'a de sens que si
            ce modèle correspond réellement à votre besoin (puissance, température de départ, bilan de déperditions)
            et que le devis est solide. Un équipement mal dimensionné coûtera toujours plus cher à l'usage qu'un
            équipement au fluide « du moment » bien choisi. Les constructeurs proposent d'ailleurs déjà des
            gammes au R290 et d'autres alternatives. Pour dimensionner correctement, voir notre article sur{' '}
            <a href="/blog/dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026">le bilan de déperditions</a>.
          </p>

          <h2>Et pour les aides ?</h2>
          <p>
            Le fluide frigorigène n'est pas, en soi, un critère d'éligibilité aux aides : les conditions portent sur
            la performance de l'équipement, sa qualification et l'entreprise RGE qui réalise les travaux. Les règles
            d'aides évoluent toutefois au 1er janvier 2027 : consultez notre page{' '}
            <a href="/pompe-a-chaleur">pompe à chaleur</a> et notre article sur{' '}
            <a href="/blog/coup-de-pouce-cee-pac-nouveau-bareme-decembre-2026">le barème Coup de pouce CEE PAC</a> pour
            les montants à jour, et faites vérifier votre dossier avant de signer.
          </p>

          <h2>À retenir</h2>
          <ul>
            <li>Au 1er janvier 2027, les PAC neuves monoblocs et bi-blocs air/eau de 12 kW ou moins contenant un gaz fluoré de PRG ≥ 150 (dont le R32) ne peuvent plus être mises sur le marché européen.</li>
            <li>Votre pompe à chaleur au R32 déjà installée reste légale, utilisable et réparable.</li>
            <li>Le R290 (propane), à très faible PRG, n'est pas visé par l'interdiction.</li>
            <li>Demandez le fluide, la charge, l'origine du modèle et la qualification de l'installateur avant de signer.</li>
          </ul>
          <p className="text-sm text-gray-500">
            Sources : règlement (UE) 2024/573 sur les gaz à effet de serre fluorés (EUR-Lex, annexe IV), notes techniques
            de la CAPEB et fiches de synthèse de fabricants et de professionnels du secteur. Les calendriers sont
            à vérifier sur le texte officiel selon le type et la puissance de l'appareil.
          </p>
          <p>
            Pour estimer votre point de départ, utilisez notre <a href="/dpe-gratuit">DPE gratuit</a> et retrouvez
            tous nos conseils sur le <a href="/blog">blog RenoHab</a>.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Un projet de pompe à chaleur ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab, Accompagnateur Rénov', vérifie votre devis, monte vos aides et coordonne des artisans RGE.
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
