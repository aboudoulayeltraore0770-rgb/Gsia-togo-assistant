// GSIA - Catalogue V1 - NE PAS INVENTER DE TARIF
// Si un tarif n'est pas vérifié, on met "À vérifier sur le lien officiel"
window.PROCEDURES = [
{
  icone:"🛂", titre:"Passeport", motcle:"passeport", organisme:"DGDN",
  lieu:"Lomé et centres DGDN", type:"Avec déplacement + demande en ligne possible",
  frais:"À vérifier sur le lien officiel DGDN",
  delai:"Variable selon la période",
  pieces:["Acte de naissance","Carte d'identité ou CNI (si disponible)","Photo d'identité récente","Justificatif de domicile","Ancien passeport (si renouvellement)"],
  etapes:["Vérifie tes pièces avec la checklist","Crée ta demande sur le site officiel","Prends rendez-vous / déplace-toi à la DGDN","Paie les frais officiels uniquement sur le canal officiel","Suis ta demande et retire ton passeport"],
  lien:"https://www.dgdn.tg", verifie:"Décembre 2026 - à re-vérifier avant publication définitive"
},
{
  icone:"🪪", titre:"Carte Nationale d'Identité (CNI)", motcle:"cni", organisme:"ANID",
  lieu:"Centres ANID", type:"Avec déplacement (enrôlement biométrique)",
  frais:"À vérifier sur le lien officiel ANID",
  delai:"Variable",
  pieces:["Acte de naissance","Certificat de nationalité (selon cas)","Photo d'identité","Justificatif de domicile"],
  etapes:["Vérifie ton dossier","Va au centre ANID pour l'enrôlement","Donne tes empreintes et ta photo","Garde ton récépissé","Retire ta CNI quand elle est prête"],
  lien:"https://www.anid.tg", verifie:"Décembre 2026 - à re-vérifier"
},
{
  icone:"📜", titre:"Certificat de nationalité", motcle:"nationalité", organisme:"Justice - Tribunal",
  lieu:"Tribunal de ton lieu de naissance / résidence", type:"Avec déplacement",
  frais:"À vérifier au tribunal / lien officiel",
  delai:"Variable",
  pieces:["Acte de naissance","Acte de naissance d'un parent togolais","Pièce d'identité du parent (si disponible)","Demande manuscrite"],
  etapes:["Prépare les actes de naissance","Dépose ton dossier au tribunal","Paie les frais officiels sur quittance","Retire ton certificat"],
  lien:"https://www.service-public.gouv.tg", verifie:"Décembre 2026 - à re-vérifier"
},
{
  icone:"⚖️", titre:"Casier judiciaire", motcle:"casier", organisme:"Justice",
  lieu:"Tribunal / Service du casier judiciaire", type:"Avec déplacement ou en ligne selon le service",
  frais:"À vérifier sur le lien officiel",
  delai:"Quelques jours à quelques semaines",
  pieces:["Acte de naissance","Pièce d'identité","Demande précisant l'usage (emploi, concours, etc.)"],
  etapes:["Prépare ton acte de naissance","Dépose ta demande","Paie les frais officiels","Retire ton casier"],
  lien:"https://www.service-public.gouv.tg", verifie:"Décembre 2026 - à re-vérifier"
},
{
  icone:"👶", titre:"Acte de naissance / État civil", motcle:"naissance", organisme:"Mairie / État civil",
  lieu:"Mairie de naissance", type:"Avec déplacement",
  frais:"À vérifier à la mairie",
  delai:"Variable",
  pieces:["Déclaration de naissance / ancien acte","Livret de famille (si disponible)","Pièce d'identité du demandeur"],
  etapes:["Va à la mairie de naissance","Demande une copie intégrale ou un extrait","Paie les frais officiels sur quittance","Retire ton acte"],
  lien:"https://www.service-public.gouv.tg", verifie:"Décembre 2026 - à re-vérifier"
}
];
