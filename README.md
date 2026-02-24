IRVE-GSDC – API de bornes de recharge électriques

Ce projet est une API NestJS qui expose les données ouvertes des bornes de recharge pour véhicules électriques issues de data.gouv.fr

L’API permet de :

Récupérer la liste des bornes

Rechercher par ID ou par mot-clé (commune, adresse, opérateur…)

Ajouter une borne (POST)

Mettre à jour l’état favori d’une borne (PUT)

Les données incluent notamment : la localisation (latitude/longitude), l’opérateur, la puissance et l’accessibilité.

L’application a été :

Développée avec NestJS et TypeScript

Testée avec Jest (tests e2e)

Déployée sur Clever Cloud