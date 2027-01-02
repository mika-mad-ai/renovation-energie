import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import Blog from './Blog';
import { MentionsLegales, Confidentialite } from './LegalPages';
import DPEGratuit from './DPE-gratuit';
import Simulateur from './Simulateur';
import LandingPAC from './pompe-a-chaleur';
import LandingPACV2 from './pompe-a-chaleur.v2';
import ProductPage from './ProductPage';
import ArticleVeranda2027 from './Article-veranda-renovation-energetique-declaration-taxes-chauffage-2027';
import ArticlePorteEntreeIsolation2027 from './Article-porte-d-entree-isolation-remplacer-ud-tva-2027';
import ArticleValorisationImmobiliere from './Article-valorisation-immobiliere';
import ArticlePompeAChaleurAirEau from './Article-pompe-a-chaleur-air-eau-prix-aides-2026';
import ArticleCaniculeClimatisation from './Article-canicule-aides-climatisation-2026';
import ArticleDpe2026PassoiresThermiques from './Article-dpe-2026-passoires-thermiques-location';
import ArticleCee2026PrimeEnergie from './Article-cee-2026-prime-energie-comment-en-profiter';
import ArticleEcoPtz2026 from './Article-eco-ptz-2026-pret-taux-zero-renovation';
import ArticleMaPrimeRenovSeptembre2026 from './Article-maprimerenov-septembre-2026-gestes-suppression';
import ArticleAuditEnergetiqueObligatoire from './Article-audit-energetique-obligatoire-vente-2026';
import ArticleRenovationAmpleur2026 from './Article-renovation-ampleur-2026-accompagnateur-renov';
import ArticleAidesRegionalesRenovation2026 from './Article-aides-regionales-renovation-energetique-2026';
import ArticleTva55RenovationEnergetique2026 from './Article-tva-5-5-renovation-energetique-2026';
import ArticleCETAides2026 from './Article-chauffe-eau-thermodynamique-aides-2026';
import ArticleOrdreTravauxRenovation2026 from './Article-ordre-travaux-renovation-energetique-2026';
import ArticleIsolationComblesPerdus2026 from './Article-isolation-combles-perdus-2026';
import ArticleSortirDuFioul2026 from './Article-sortir-du-fioul-2026-alternatives-aides';
import ArticleIsolationMursExterieure2026 from './Article-isolation-murs-exterieure-ite-2026';
import ArticleVmcDoubleFlux2026 from './Article-vmc-double-flux-aides-2026';
import ArticleRenovationMaisonAncienne2026 from './Article-renovation-maison-ancienne-2026';
import ArticlePanneauxSolaires2026 from './Article-panneaux-solaires-photovoltaiques-aides-2026';
import ArticleAutoconsommationSolairePAC from './Article-autoconsommation-solaire-pompe-a-chaleur-2026';
import ArticleLocatairePassoireThermique2026 from './Article-locataire-passoire-thermique-droits-recours-2026';
import ArticlePresidentielle2027Renovation from './Article-presidentielle-2027-renovation-energetique-proprietaires';
import ArticleRenovationMaisonAnnees1970 from './Article-renovation-maison-annees-1970-par-ou-commencer';
import ArticlePacBruitVoisinage2026 from './Article-pompe-a-chaleur-bruit-voisinage-regles-recours-2026';
import ArticleFenetresRemplacement2026 from './Article-fenetres-remplacement-aides-2026';
import ArticlePacFluideFrigorigene2027 from './Article-pompe-a-chaleur-r32-r290-fluide-frigorigene-1er-janvier-2027';
import ArticleCopScopEtas from './Article-cop-scop-etas-pompe-a-chaleur-lire-fiche-technique-2026';
import ArticleReceptionTravaux from './Article-reception-travaux-renovation-energetique-pv-reserves-garanties-2026';
import ArticleValiditeDpe from './Article-validite-dpe-duree-quand-refaire-2026';
import ArticleNouveauCalculDpe2026 from './Article-nouveau-calcul-dpe-2026-reclassement';
import ArticleMaPrimeRenovCoproprietes2026 from './Article-maprimerenov-coproprietes-2026';
import ArticleIsolationPlancherBas2026 from './Article-isolation-plancher-bas-vide-sanitaire-2026';
import ArticleCumulAidesRenovation from './Article-cumul-aides-renovation-maprimerenov-cee-eco-ptz';
import ArticleITI2026 from './Article-isolation-thermique-interieure-iti-2026';
import ArticleFranceRenovCompteUnique2026 from './Article-france-renov-compte-unique-aides-anah-2026';
import ArticleMaPrimeRenovAmpleurFinGaz2026 from './Article-maprimerenov-ampleur-fin-gaz-septembre-2026';
import ArticleChaudiereGranulesBois2026 from './Article-chaudiere-granules-bois-aides-2026';
import ArticleMaPrimeAdapt2026 from './Article-maprimeadapt-2026-aide-adaptation-logement-seniors';
import ArticlePoeleABoisInsertChemine2026 from './Article-poele-a-bois-insert-chemine-aides-2026';
import ArticleCEERenovationAmpleurClassesEFG2026 from './Article-cee-renovation-ampleur-classes-efg-septembre-2026';
import ArticleRendezVousFranceRenov2026 from './Article-rendez-vous-france-renov-maprimerenov-2026';
import ArticleAttestationDpeAdeme2026 from './Article-attestation-dpe-ademe-2026-etiquette-gratuite';
import ArticleChoisirArtisanRge2026 from './Article-choisir-artisan-rge-2026';
import ArticleIsolationComblesAmenagesSarking2026 from './Article-isolation-combles-amenages-sarking-2026';
import ArticlePreparerLogementHiver2026 from './Article-preparer-logement-hiver-2026-checklist';
import ArticleDpeCollectifCopropriete2026 from './Article-dpe-collectif-copropriete-2026';
import ArticlePompeAChaleurGeothermique2026 from './Article-pompe-a-chaleur-geothermique-sol-eau-2026';
import ArticleMaPrimeRenovProprietaireBailleur2026 from './Article-maprimerenov-proprietaire-bailleur-2026';
import ArticleRenovationAppartementCopropriete2026 from './Article-renovation-appartement-copropriete-travaux-privatifs-2026';
import ArticlePassoireThermique2026 from './Article-passoire-thermique-vendre-ou-renover-2026';
import ArticleCesiSolaire2026 from './Article-chauffe-eau-solaire-individuel-cesi-2026';
import ArticlePACairair2026 from './Article-pompe-a-chaleur-air-air-reversible-aides-2026';
import ArticleChauffageElectriqueConvecteurs2027 from './Article-chauffage-electrique-convecteurs-remplacer-2027';
import ArticleRamonageEntretienChaudiere2026 from './Article-ramonage-entretien-chaudiere-obligations-attestation-2026';
import ArticleThermostatProgrammable2026 from './Article-thermostat-programmable-regulation-chauffage-2026';
import ArticlePretAvanceRenovationPar2026 from './Article-pret-avance-renovation-par-2026';
import ArticleEntretienPompeAChaleur2026 from './Article-entretien-pompe-a-chaleur-pac-2026';
import ArticleAgrementPacCEEBonifiee2026 from './Article-agrement-pac-prime-cee-bonifiee-septembre-2026';
import ArticleMaPrimeRenov2027DpeFG from './Article-maprimerenov-2027-maisons-dpe-fg-ce-qui-change';
import ArticlePlancherChauffantPac2026 from './Article-plancher-chauffant-pac-basse-temperature-2026';
import ArticleBatterieStockageSolaire2026 from './Article-batterie-stockage-solaire-autoconsommation-2026';
import ArticleIsolationToitureTerrasse2026 from './Article-isolation-toiture-terrasse-2026';
import ArticleChaudiereGaz2026 from './Article-chaudiere-gaz-2026-remplacement-cout';
import ArticleResidenceSecondaire2026 from './Article-renovation-energetique-residence-secondaire-2026';
import ArticlePACHybride2026 from './Article-pompe-a-chaleur-hybride-gaz-2026';
import ArticleRaccordementReseauChaleurUrbain2026 from './Article-raccordement-reseau-chaleur-urbain-2026';
import ArticleMaPrimeRenovParGeste2026 from './Article-maprimerenov-par-geste-apres-septembre-2026';
import ArticleRadiateursInertie2026 from './Article-radiateurs-inertie-aides-2026';
import ArticleCETvsSolaire2026 from './Article-chauffe-eau-thermodynamique-vs-solaire-2026';
import ArticlePontsThermiques2026 from './Article-ponts-thermiques-detection-solutions-2026';
import ArticleBudgetAnah2027 from './Article-budget-anah-2027-maprimerenov-baisse';
import ArticleVmcHygroreglable2026 from './Article-vmc-hygroreglable-type-a-b-aides-2026';
import ArticleIteOuIti2026 from './Article-ite-ou-iti-isolation-murs-comment-choisir-2026';
import ArticleMentionFranceRenovObligatoire2026 from './Article-mention-france-renov-obligatoire-devis-2026';
import ArticleDpeCoefficient2027 from './Article-dpe-coefficient-electrique-2027-reclassement';
import ArticleGarantieDecennale2026 from './Article-garantie-decennale-renovation-energetique-2026';
import ArticleMaPrimeRenovDelais2026 from './Article-maprimerenov-delais-dossier-2026';
import ArticlePACHauteTemperature2026 from './Article-pompe-a-chaleur-haute-temperature-radiateurs-2026';
import ArticlePlanPlurannuelTravauxCopropriete2026 from './Article-plan-pluriannuel-travaux-copropriete-2026';
import ArticleDeclarationPrealableRenovation2026 from './Article-declaration-prealable-travaux-renovation-energetique-2026';
import ArticlePacMaPrimeRenovFin2027 from './Article-pac-maprimerenov-fin-janvier-2027';
import ArticleBarTh168SolaireThermiqueFin2026 from './Article-prime-cee-bar-th-168-solaire-thermique-fin-novembre-2026';
import ArticleIsolationBiosourcee2026 from './Article-isolation-biosourcee-ouate-chanvre-liege-2026';
import ArticleLabelRgeArtisanReforme2026 from './Article-label-rge-artisan-reforme-2026';
import ArticleLeasingSocialPompeAChaleur2026 from './Article-leasing-social-pompe-a-chaleur-2026';
import ArticleArnaquesRenovation2026 from './Article-arnaques-renovation-energetique-comment-se-proteger-2026';
import ArticleDeficitFoncierRenovation2026 from './Article-deficit-foncier-renovation-energetique-2026';
import ArticleInterdictionLocationClasseF2028 from './Article-interdiction-location-classe-f-2028';
import ArticleInterdictionLocationClasseE2034 from './Article-interdiction-location-classe-e-2034-bailleurs';
import ArticleTempoEdfPompeAChaleur2026 from './Article-tarif-tempo-edf-pompe-a-chaleur-hiver-2026';
import ArticleCalculerEconomiesRenovation2026 from './Article-calculer-economies-renovation-energetique-2026';
import ArticleTripleVitrageDoubleVitrageGuide2026 from './Article-triple-vitrage-double-vitrage-guide-2026';
import ArticleExonerationTaxeFonciere2026 from './Article-exoneration-taxe-fonciere-renovation-energetique-2026';
import ArticleErreursDossierMaPrimeRenov2026 from './Article-erreurs-dossier-maprimerenov-refuse-2026';
import ArticleChequenergie2026 from './Article-cheque-energie-2026-montant-beneficiaires-travaux';
import ArticleAgirAvantFin2026 from './Article-agir-avant-fin-2026-aides-renovation';
import ArticleIsolationFinancerCeeEcoPtz2026 from './Article-isolation-financer-cee-eco-ptz-apres-septembre-2026';
import ArticleCreditImpotRenovation2026 from './Article-credit-impot-renovation-energetique-2026';
import ArticlePassoireCalendrier2028 from './Article-passoire-thermique-calendrier-renovation-avant-2028';
import ArticlePompeAChaleurAppartement2026 from './Article-pompe-a-chaleur-appartement-copropriete-2026';
import ArticleThermographieInfrarouge2026 from './Article-thermographie-infrarouge-detection-deperditions-2026';
import ArticleBonificationsCeePacNovembre2026 from './Article-bonifications-cee-pac-offres-integrees-novembre-2026';
import ArticleVoteAssembleePassoires2026 from './Article-vote-assemblee-fin-interdiction-location-passoires-2026';
import ArticlePrecariteEnergetiqueAides2026 from './Article-precarite-energetique-aides-menages-modestes-novembre-2026';
import ArticleGranulesBoisVsPompeAChaleur2026 from './Article-granules-bois-vs-pompe-chaleur-comparatif-2026';
import ArticleRenovationZoneABF2026 from './Article-renovation-energetique-zone-abf-contraintes-solutions-2026';
import ArticleHumiditeMoisissures2026 from './Article-humidite-moisissures-logement-causes-solutions-2026';
import ArticleBatterieStockageSolaire2026 from './Article-batterie-stockage-solaire-residentiel-2026';
import ArticleRenovationHiverTravaux2026 from './Article-renovation-hiver-travaux-precautions-2026';
import ArticleRenovationIndivision2026 from './Article-renovation-energetique-indivision-aides-2026';
import ArticleContesterDpeErrone2026 from './Article-contester-dpe-errone-recours-contre-expertise-2026';
import ArticleHeritagePassoireThermique2026 from './Article-heritage-passoire-thermique-succession-aides-2026';
import ArticlePlanElectrificationPac2027 from './Article-plan-electrification-pac-guichet-unique-2027';
import ArticleDeficitFoncierDecretNovembre2026 from './Article-deficit-foncier-21400-decret-novembre-2026-conditions-dpe';
import ArticleDeclarationImpotsRenovation20262027 from './Article-declaration-impots-renovation-energetique-2026-2027';
import ArticleIsolationCopulageChaufMPR2027 from './Article-isolation-couplage-chauffage-maprimerenov-2027';
import ArticleCetPrimeCeeX7FinDecembre2026 from './Article-cet-prime-cee-x7-fin-decembre-2026';
import ArticleRenovationEnergSci2026 from './Article-renovation-energetique-sci-aides-2026';
import ArticleLocAvantages20262027 from './Article-loc-avantages-2026-2027-bailleur-impots';
import ArticleNonCumulMaPrimeRenovLeasingPac from './Article-non-cumul-maprimerenov-leasing-pac-decret-decembre-2026';
import ArticleSousTraitanceRgeFact2027 from './Article-sous-traitance-rge-facturation-2027';
import ArticleDenormandie2027 from './Article-denormandie-2027-investir-renover-ancien-guide';
import ArticleUsufruitNuPropMPR2026 from './Article-usufruit-nu-proprietaire-maprimerenov-2026';
import ArticleEcoPtz2027FinancementApresMaprimerenov from './Article-eco-ptz-2027-financement-renovation-apres-maprimerenov';
import ArticleMaPrimeRenovParGesteFin2026 from './Article-maprimerenov-par-geste-fin-decembre-2026-que-faire';
import ArticleBorneRechargeVE2027 from './Article-borne-recharge-voiture-electrique-domicile-cee-2027';
import ArticlePrimoAccedantRenovation2026 from './Article-primo-accedant-renovation-energetique-achat-travaux-2026';
import ArticlePacGrandFroid20262027 from './Article-pompe-a-chaleur-grand-froid-hiver-2026-2027';
import ArticlePassoiresFgSursisLocationSenatDecembre2026 from './Article-passoires-fg-sursis-location-senat-decembre-2026';
import ArticleCoupDePouceCeePacNouveauBaremeDecembre2026 from './Article-coup-de-pouce-cee-pac-nouveau-bareme-decembre-2026';
import ArticleComprendreAuditEnergetique2027 from './Article-comprendre-audit-energetique-scenarios-travaux-2027';
import ArticleDimensionnerPac2026 from './Article-dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026';
import ArticleLireComparerDevis2026 from './Article-lire-comparer-devis-renovation-energetique-mentions-pieges-2026';
import ArticleDesembouage2026 from './Article-desembouage-purge-equilibrage-chauffage-hiver-2026';
import ArticlePuissanceCompteurPac2026 from './Article-puissance-compteur-electrique-pompe-a-chaleur-abonnement-2026';
import ArticleCalorifugeage2026 from './Article-calorifugeage-tuyaux-chauffage-eau-chaude-isolation-reseaux-2026';
import ArticleEtancheiteAir2026 from './Article-etancheite-a-lair-fuites-d-air-test-infiltrometrie-renovation-2026';
import ArticlePretActionLogement2026 from './Article-pret-travaux-action-logement-salaries-renovation-energetique-2026';
import ArticleConfortEte2027 from './Article-confort-ete-eco-ptz-brasseurs-air-protections-solaires-2027';
import './App.css';

function App() {
  // Filtre global des erreurs cross-origin ("Script error.") en DEV
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;

    const onError = (event) => {
      // Empêche l'overlay rouge quand le navigateur remonte "Script error."
      if (event?.message === 'Script error.') {
        event.preventDefault?.();
        return true;
      }
      return false;
    };

    const onUnhandledRejection = (event) => {
      const reason = event?.reason;
      if (typeof reason === 'string' && /script error/i.test(reason)) {
        event.preventDefault?.();
      }
    };

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onUnhandledRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onUnhandledRejection);
    };
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/mentions-legales" element={<MentionsLegales />} />
      <Route path="/confidentialite" element={<Confidentialite />} />
      <Route path="/dpe-gratuit" element={<DPEGratuit />} />
      <Route path="/simulateur" element={<Simulateur />} />
      <Route path="/pompe-a-chaleur" element={<LandingPACV2 />} />
      <Route path="/pompe-a-chaleur-classique" element={<LandingPAC />} />
      <Route path="/pompe-a-chaleur/:slug" element={<ProductPage />} />
      <Route path="/blog/veranda-renovation-energetique-declaration-taxes-chauffage-2027" element={<ArticleVeranda2027 />} />
      <Route path="/blog/porte-d-entree-isolation-remplacer-ud-tva-2027" element={<ArticlePorteEntreeIsolation2027 />} />
      <Route path="/blog/valorisation-immobiliere-renovation-energetique" element={<ArticleValorisationImmobiliere />} />
      <Route path="/blog/pompe-a-chaleur-air-eau-prix-aides-2026" element={<ArticlePompeAChaleurAirEau />} />
      <Route path="/blog/canicule-aides-climatisation-2026" element={<ArticleCaniculeClimatisation />} />
      <Route path="/blog/dpe-2026-passoires-thermiques-location" element={<ArticleDpe2026PassoiresThermiques />} />
      <Route path="/blog/cee-2026-prime-energie-comment-en-profiter" element={<ArticleCee2026PrimeEnergie />} />
      <Route path="/blog/eco-ptz-2026-pret-taux-zero-renovation" element={<ArticleEcoPtz2026 />} />
      <Route path="/blog/maprimerenov-septembre-2026-gestes-suppression" element={<ArticleMaPrimeRenovSeptembre2026 />} />
      <Route path="/blog/audit-energetique-obligatoire-vente-2026" element={<ArticleAuditEnergetiqueObligatoire />} />
      <Route path="/blog/renovation-ampleur-2026-accompagnateur-renov" element={<ArticleRenovationAmpleur2026 />} />
      <Route path="/blog/aides-regionales-renovation-energetique-2026" element={<ArticleAidesRegionalesRenovation2026 />} />
      <Route path="/blog/tva-5-5-renovation-energetique-2026" element={<ArticleTva55RenovationEnergetique2026 />} />
      <Route path="/blog/chauffe-eau-thermodynamique-aides-2026" element={<ArticleCETAides2026 />} />
      <Route path="/blog/ordre-travaux-renovation-energetique-2026" element={<ArticleOrdreTravauxRenovation2026 />} />
      <Route path="/blog/isolation-combles-perdus-2026" element={<ArticleIsolationComblesPerdus2026 />} />
      <Route path="/blog/sortir-du-fioul-2026-alternatives-aides" element={<ArticleSortirDuFioul2026 />} />
      <Route path="/blog/isolation-murs-exterieure-ite-2026" element={<ArticleIsolationMursExterieure2026 />} />
      <Route path="/blog/vmc-double-flux-aides-2026" element={<ArticleVmcDoubleFlux2026 />} />
      <Route path="/blog/renovation-maison-ancienne-2026" element={<ArticleRenovationMaisonAncienne2026 />} />
      <Route path="/blog/panneaux-solaires-photovoltaiques-aides-2026" element={<ArticlePanneauxSolaires2026 />} />
      <Route path="/blog/autoconsommation-solaire-pompe-a-chaleur-2026" element={<ArticleAutoconsommationSolairePAC />} />
      <Route path="/blog/fenetres-remplacement-aides-2026" element={<ArticleFenetresRemplacement2026 />} />
      <Route path="/blog/nouveau-calcul-dpe-2026-reclassement" element={<ArticleNouveauCalculDpe2026 />} />
      <Route path="/blog/maprimerenov-coproprietes-2026" element={<ArticleMaPrimeRenovCoproprietes2026 />} />
      <Route path="/blog/isolation-plancher-bas-vide-sanitaire-2026" element={<ArticleIsolationPlancherBas2026 />} />
      <Route path="/blog/cumul-aides-renovation-maprimerenov-cee-eco-ptz" element={<ArticleCumulAidesRenovation />} />
      <Route path="/blog/isolation-thermique-interieure-iti-2026" element={<ArticleITI2026 />} />
      <Route path="/blog/france-renov-compte-unique-aides-anah-2026" element={<ArticleFranceRenovCompteUnique2026 />} />
      <Route path="/blog/maprimerenov-ampleur-fin-gaz-septembre-2026" element={<ArticleMaPrimeRenovAmpleurFinGaz2026 />} />
      <Route path="/blog/chaudiere-granules-bois-aides-2026" element={<ArticleChaudiereGranulesBois2026 />} />
      <Route path="/blog/maprimeadapt-2026-aide-adaptation-logement-seniors" element={<ArticleMaPrimeAdapt2026 />} />
      <Route path="/blog/poele-a-bois-insert-chemine-aides-2026" element={<ArticlePoeleABoisInsertChemine2026 />} />
      <Route path="/blog/cee-renovation-ampleur-classes-efg-septembre-2026" element={<ArticleCEERenovationAmpleurClassesEFG2026 />} />
      <Route path="/blog/rendez-vous-france-renov-maprimerenov-2026" element={<ArticleRendezVousFranceRenov2026 />} />
      <Route path="/blog/attestation-dpe-ademe-2026-etiquette-gratuite" element={<ArticleAttestationDpeAdeme2026 />} />
      <Route path="/blog/choisir-artisan-rge-2026" element={<ArticleChoisirArtisanRge2026 />} />
      <Route path="/blog/isolation-combles-amenages-sarking-2026" element={<ArticleIsolationComblesAmenagesSarking2026 />} />
      <Route path="/blog/preparer-logement-hiver-2026-checklist" element={<ArticlePreparerLogementHiver2026 />} />
      <Route path="/blog/dpe-collectif-copropriete-2026" element={<ArticleDpeCollectifCopropriete2026 />} />
      <Route path="/blog/pompe-a-chaleur-geothermique-sol-eau-2026" element={<ArticlePompeAChaleurGeothermique2026 />} />
      <Route path="/blog/maprimerenov-proprietaire-bailleur-2026" element={<ArticleMaPrimeRenovProprietaireBailleur2026 />} />
      <Route path="/blog/renovation-appartement-copropriete-travaux-privatifs-2026" element={<ArticleRenovationAppartementCopropriete2026 />} />
      <Route path="/blog/passoire-thermique-vendre-ou-renover-2026" element={<ArticlePassoireThermique2026 />} />
      <Route path="/blog/chauffe-eau-solaire-individuel-cesi-2026" element={<ArticleCesiSolaire2026 />} />
      <Route path="/blog/pompe-a-chaleur-air-air-reversible-aides-2026" element={<ArticlePACairair2026 />} />
      <Route path="/blog/chauffage-electrique-convecteurs-remplacer-2027" element={<ArticleChauffageElectriqueConvecteurs2027 />} />
      <Route path="/blog/ramonage-entretien-chaudiere-obligations-attestation-2026" element={<ArticleRamonageEntretienChaudiere2026 />} />
      <Route path="/blog/thermostat-programmable-regulation-chauffage-2026" element={<ArticleThermostatProgrammable2026 />} />
      <Route path="/blog/pret-avance-renovation-par-2026" element={<ArticlePretAvanceRenovationPar2026 />} />
      <Route path="/blog/entretien-pompe-a-chaleur-pac-2026" element={<ArticleEntretienPompeAChaleur2026 />} />
      <Route path="/blog/agrement-pac-prime-cee-bonifiee-septembre-2026" element={<ArticleAgrementPacCEEBonifiee2026 />} />
      <Route path="/blog/maprimerenov-2027-maisons-dpe-fg-ce-qui-change" element={<ArticleMaPrimeRenov2027DpeFG />} />
      <Route path="/blog/plancher-chauffant-pac-basse-temperature-2026" element={<ArticlePlancherChauffantPac2026 />} />
      <Route path="/blog/batterie-stockage-solaire-autoconsommation-2026" element={<ArticleBatterieStockageSolaire2026 />} />
      <Route path="/blog/isolation-toiture-terrasse-2026" element={<ArticleIsolationToitureTerrasse2026 />} />
      <Route path="/blog/chaudiere-gaz-2026-remplacement-cout" element={<ArticleChaudiereGaz2026 />} />
      <Route path="/blog/renovation-energetique-residence-secondaire-2026" element={<ArticleResidenceSecondaire2026 />} />
      <Route path="/blog/pompe-a-chaleur-hybride-gaz-2026" element={<ArticlePACHybride2026 />} />
      <Route path="/blog/raccordement-reseau-chaleur-urbain-2026" element={<ArticleRaccordementReseauChaleurUrbain2026 />} />
      <Route path="/blog/maprimerenov-par-geste-apres-septembre-2026" element={<ArticleMaPrimeRenovParGeste2026 />} />
      <Route path="/blog/radiateurs-inertie-aides-2026" element={<ArticleRadiateursInertie2026 />} />
      <Route path="/blog/chauffe-eau-thermodynamique-vs-solaire-2026" element={<ArticleCETvsSolaire2026 />} />
      <Route path="/blog/ponts-thermiques-detection-solutions-2026" element={<ArticlePontsThermiques2026 />} />
      <Route path="/blog/budget-anah-2027-maprimerenov-baisse" element={<ArticleBudgetAnah2027 />} />
      <Route path="/blog/vmc-hygroreglable-type-a-b-aides-2026" element={<ArticleVmcHygroreglable2026 />} />
      <Route path="/blog/ite-ou-iti-isolation-murs-comment-choisir-2026" element={<ArticleIteOuIti2026 />} />
      <Route path="/blog/mention-france-renov-obligatoire-devis-2026" element={<ArticleMentionFranceRenovObligatoire2026 />} />
      <Route path="/blog/dpe-coefficient-electrique-2027-reclassement" element={<ArticleDpeCoefficient2027 />} />
      <Route path="/blog/garantie-decennale-renovation-energetique-2026" element={<ArticleGarantieDecennale2026 />} />
      <Route path="/blog/pompe-a-chaleur-haute-temperature-radiateurs-2026" element={<ArticlePACHauteTemperature2026 />} />
      <Route path="/blog/maprimerenov-delais-dossier-2026" element={<ArticleMaPrimeRenovDelais2026 />} />
      <Route path="/blog/plan-pluriannuel-travaux-copropriete-2026" element={<ArticlePlanPlurannuelTravauxCopropriete2026 />} />
      <Route path="/blog/declaration-prealable-travaux-renovation-energetique-2026" element={<ArticleDeclarationPrealableRenovation2026 />} />
      <Route path="/blog/pac-maprimerenov-fin-janvier-2027" element={<ArticlePacMaPrimeRenovFin2027 />} />
      <Route path="/blog/isolation-biosourcee-ouate-chanvre-liege-2026" element={<ArticleIsolationBiosourcee2026 />} />
      <Route path="/blog/label-rge-artisan-reforme-2026" element={<ArticleLabelRgeArtisanReforme2026 />} />
      <Route path="/blog/leasing-social-pompe-a-chaleur-2026" element={<ArticleLeasingSocialPompeAChaleur2026 />} />
      <Route path="/blog/arnaques-renovation-energetique-comment-se-proteger-2026" element={<ArticleArnaquesRenovation2026 />} />
      <Route path="/blog/deficit-foncier-renovation-energetique-2026" element={<ArticleDeficitFoncierRenovation2026 />} />
      <Route path="/blog/interdiction-location-classe-f-2028" element={<ArticleInterdictionLocationClasseF2028 />} />
      <Route path="/blog/interdiction-location-classe-e-2034-bailleurs" element={<ArticleInterdictionLocationClasseE2034 />} />
      <Route path="/blog/tarif-tempo-edf-pompe-a-chaleur-hiver-2026" element={<ArticleTempoEdfPompeAChaleur2026 />} />
      <Route path="/blog/calculer-economies-renovation-energetique-2026" element={<ArticleCalculerEconomiesRenovation2026 />} />
      <Route path="/blog/triple-vitrage-double-vitrage-guide-2026" element={<ArticleTripleVitrageDoubleVitrageGuide2026 />} />
      <Route path="/blog/exoneration-taxe-fonciere-renovation-energetique-2026" element={<ArticleExonerationTaxeFonciere2026 />} />
      <Route path="/blog/prime-cee-bar-th-168-solaire-thermique-fin-novembre-2026" element={<ArticleBarTh168SolaireThermiqueFin2026 />} />
      <Route path="/blog/erreurs-dossier-maprimerenov-refuse-2026" element={<ArticleErreursDossierMaPrimeRenov2026 />} />
      <Route path="/blog/cheque-energie-2026-montant-beneficiaires-travaux" element={<ArticleChequenergie2026 />} />
      <Route path="/blog/agir-avant-fin-2026-aides-renovation" element={<ArticleAgirAvantFin2026 />} />
      <Route path="/blog/isolation-financer-cee-eco-ptz-apres-septembre-2026" element={<ArticleIsolationFinancerCeeEcoPtz2026 />} />
      <Route path="/blog/credit-impot-renovation-energetique-2026" element={<ArticleCreditImpotRenovation2026 />} />
      <Route path="/blog/passoire-thermique-calendrier-renovation-avant-2028" element={<ArticlePassoireCalendrier2028 />} />
      <Route path="/blog/pompe-a-chaleur-appartement-copropriete-2026" element={<ArticlePompeAChaleurAppartement2026 />} />
      <Route path="/blog/locataire-passoire-thermique-droits-recours-2026" element={<ArticleLocatairePassoireThermique2026 />} />
      <Route path="/blog/presidentielle-2027-renovation-energetique-proprietaires" element={<ArticlePresidentielle2027Renovation />} />
      <Route path="/blog/renovation-maison-annees-1970-par-ou-commencer" element={<ArticleRenovationMaisonAnnees1970 />} />
      <Route path="/blog/pompe-a-chaleur-bruit-voisinage-regles-recours-2026" element={<ArticlePacBruitVoisinage2026 />} />
      <Route path="/blog/thermographie-infrarouge-detection-deperditions-2026" element={<ArticleThermographieInfrarouge2026 />} />
      <Route path="/blog/bonifications-cee-pac-offres-integrees-novembre-2026" element={<ArticleBonificationsCeePacNovembre2026 />} />
      <Route path="/blog/vote-assemblee-fin-interdiction-location-passoires-2026" element={<ArticleVoteAssembleePassoires2026 />} />
      <Route path="/blog/precarite-energetique-aides-menages-modestes-novembre-2026" element={<ArticlePrecariteEnergetiqueAides2026 />} />
      <Route path="/blog/granules-bois-vs-pompe-chaleur-comparatif-2026" element={<ArticleGranulesBoisVsPompeAChaleur2026 />} />
      <Route path="/blog/renovation-energetique-zone-abf-contraintes-solutions-2026" element={<ArticleRenovationZoneABF2026 />} />
      <Route path="/blog/humidite-moisissures-logement-causes-solutions-2026" element={<ArticleHumiditeMoisissures2026 />} />
      <Route path="/blog/batterie-stockage-solaire-residentiel-2026" element={<ArticleBatterieStockageSolaire2026 />} />
      <Route path="/blog/renovation-hiver-travaux-precautions-2026" element={<ArticleRenovationHiverTravaux2026 />} />
      <Route path="/blog/renovation-energetique-indivision-aides-2026" element={<ArticleRenovationIndivision2026 />} />
      <Route path="/blog/contester-dpe-errone-recours-contre-expertise-2026" element={<ArticleContesterDpeErrone2026 />} />
      <Route path="/blog/heritage-passoire-thermique-succession-aides-2026" element={<ArticleHeritagePassoireThermique2026 />} />
      <Route path="/blog/plan-electrification-pac-guichet-unique-2027" element={<ArticlePlanElectrificationPac2027 />} />
      <Route path="/blog/deficit-foncier-21400-decret-novembre-2026-conditions-dpe" element={<ArticleDeficitFoncierDecretNovembre2026 />} />
      <Route path="/blog/declaration-impots-renovation-energetique-2026-2027" element={<ArticleDeclarationImpotsRenovation20262027 />} />
      <Route path="/blog/isolation-couplage-chauffage-maprimerenov-2027" element={<ArticleIsolationCopulageChaufMPR2027 />} />
      <Route path="/blog/cet-prime-cee-x7-fin-decembre-2026" element={<ArticleCetPrimeCeeX7FinDecembre2026 />} />
      <Route path="/blog/renovation-energetique-sci-aides-2026" element={<ArticleRenovationEnergSci2026 />} />
      <Route path="/blog/loc-avantages-2026-2027-bailleur-impots" element={<ArticleLocAvantages20262027 />} />
      <Route path="/blog/non-cumul-maprimerenov-leasing-pac-decret-decembre-2026" element={<ArticleNonCumulMaPrimeRenovLeasingPac />} />
      <Route path="/blog/sous-traitance-rge-facturation-2027" element={<ArticleSousTraitanceRgeFact2027 />} />
      <Route path="/blog/denormandie-2027-investir-renover-ancien-guide" element={<ArticleDenormandie2027 />} />
      <Route path="/blog/usufruit-nu-proprietaire-maprimerenov-2026" element={<ArticleUsufruitNuPropMPR2026 />} />
      <Route path="/blog/eco-ptz-2027-financement-renovation-apres-maprimerenov" element={<ArticleEcoPtz2027FinancementApresMaprimerenov />} />
      <Route path="/blog/maprimerenov-par-geste-fin-decembre-2026-que-faire" element={<ArticleMaPrimeRenovParGesteFin2026 />} />
      <Route path="/blog/borne-recharge-voiture-electrique-domicile-cee-2027" element={<ArticleBorneRechargeVE2027 />} />
      <Route path="/blog/primo-accedant-renovation-energetique-achat-travaux-2026" element={<ArticlePrimoAccedantRenovation2026 />} />
      <Route path="/blog/pompe-a-chaleur-grand-froid-hiver-2026-2027" element={<ArticlePacGrandFroid20262027 />} />
      <Route path="/blog/passoires-fg-sursis-location-senat-decembre-2026" element={<ArticlePassoiresFgSursisLocationSenatDecembre2026 />} />
      <Route path="/blog/coup-de-pouce-cee-pac-nouveau-bareme-decembre-2026" element={<ArticleCoupDePouceCeePacNouveauBaremeDecembre2026 />} />
      <Route path="/blog/comprendre-audit-energetique-scenarios-travaux-2027" element={<ArticleComprendreAuditEnergetique2027 />} />
      <Route path="/blog/validite-dpe-duree-quand-refaire-2026" element={<ArticleValiditeDpe />} />
      <Route path="/blog/reception-travaux-renovation-energetique-pv-reserves-garanties-2026" element={<ArticleReceptionTravaux />} />
      <Route path="/blog/pompe-a-chaleur-r32-r290-fluide-frigorigene-1er-janvier-2027" element={<ArticlePacFluideFrigorigene2027 />} />
      <Route path="/blog/cop-scop-etas-pompe-a-chaleur-lire-fiche-technique-2026" element={<ArticleCopScopEtas />} />
      <Route path="/blog/dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026" element={<ArticleDimensionnerPac2026 />} />
      <Route path="/blog/lire-comparer-devis-renovation-energetique-mentions-pieges-2026" element={<ArticleLireComparerDevis2026 />} />
      <Route path="/blog/desembouage-purge-equilibrage-chauffage-hiver-2026" element={<ArticleDesembouage2026 />} />
      <Route path="/blog/puissance-compteur-electrique-pompe-a-chaleur-abonnement-2026" element={<ArticlePuissanceCompteurPac2026 />} />
      <Route path="/blog/pret-travaux-action-logement-salaries-renovation-energetique-2026" element={<ArticlePretActionLogement2026 />} />
      <Route path="/blog/etancheite-a-lair-fuites-d-air-test-infiltrometrie-renovation-2026" element={<ArticleEtancheiteAir2026 />} />
      <Route path="/blog/calorifugeage-tuyaux-chauffage-eau-chaude-isolation-reseaux-2026" element={<ArticleCalorifugeage2026 />} />
      <Route path="/blog/confort-ete-eco-ptz-brasseurs-air-protections-solaires-2027" element={<ArticleConfortEte2027 />} />
    </Routes>
  );
}

export default App;
