# Salle Fresque du Sol en ligne

Salle virtuelle multijoueur pour jouer la Fresque du Sol (version adulte, 50 cartes) à distance, préparée par DuSol pour la Journée mondiale des sols 2026.

## Jouer

1. Ouvrez le site.
2. Tapez votre prénom et le **même nom de salle** que le reste du groupe.
3. Choisissez **Animateur** (une personne) ou **Participant**.
4. Parlez-vous en parallèle sur Meet, Zoom ou WhatsApp : la salle gère les cartes, pas le son.

Une salle accueille un animateur et jusqu'à 8 participants. Pour un groupe plus grand, ouvrez plusieurs salles (`salle-1`, `salle-2`, …).

## Fonctionnement technique

Site statique (HTML/JS, sans serveur). Les écrans se synchronisent en pair-à-pair (WebRTC) avec la bibliothèque [Trystero](https://github.com/dmotz/trystero) (licence MIT), qui passe par des relais publics Nostr pour se trouver. Aucune donnée n'est stockée sur un serveur : la partie vit dans les navigateurs connectés. Certains réseaux d'entreprise bloquent WebRTC.

## Droits sur les cartes

Les cartes, textes et déroulé sont ceux de **La Fresque du Sol**, © ADEME, conçue avec l'AFES et les partenaires du projet, sous licence [CC BY-NC-ND 3.0 FR](https://creativecommons.org/licenses/by-nc-nd/3.0/fr/). Elles sont reproduites sans modification, pour un usage gratuit et non commercial. Site officiel : https://fresquedusol.com/

Toute adaptation du format (durée, étapes) doit être validée avec l'ADEME. Le code de la salle virtuelle (hors cartes) est libre de réutilisation.
