# Salle Fresque du Sol en ligne

Salle virtuelle multijoueur pour jouer la Fresque du Sol (version adulte, 50 cartes) à distance, préparée par DuSol pour la Journée mondiale des sols 2026.

## Jouer

1. Ouvrez le site.
2. Tapez votre prénom et le **même nom de salle** que le reste du groupe.
3. Choisissez **Animateur** (une personne) ou **Participant**.
4. Échangez directement dans la salle :
   - **💬 Discussion** : messages écrits en direct, historique retrouvé par ceux qui arrivent en retard ;
   - **🎤 Note vocale** : enregistrez jusqu'à 60 s, tout le monde peut l'écouter ;
   - **🎙️ Micro** : parole en direct (autorisez le micro dans le navigateur) ;
   - **✋ Main** : demandez la parole ; l'animateur la donne d'un clic, et peut couper tous les micros.

Une salle accueille un animateur et jusqu'à 8 participants. Pour un groupe plus grand, ouvrez plusieurs salles (`salle-1`, `salle-2`, …).

## Fonctionnement technique

Site statique (HTML/JS, sans serveur). Les écrans se synchronisent par des relais MQTT publics et gratuits (EMQX, HiveMQ, Mosquitto) via WebSocket, avec la bibliothèque [MQTT.js](https://github.com/mqttjs/MQTT.js) (licence MIT). Ça fonctionne en wifi comme en 4G. Le dernier état de chaque salle est gardé par le relais, pour ceux qui arrivent en cours de partie. Les relais étant publics, n'y écrivez rien de confidentiel.

## Droits sur les cartes

Les cartes, textes et déroulé sont ceux de **La Fresque du Sol**, © ADEME, conçue avec l'AFES et les partenaires du projet, sous licence [CC BY-NC-ND 3.0 FR](https://creativecommons.org/licenses/by-nc-nd/3.0/fr/). Elles sont reproduites sans modification, pour un usage gratuit et non commercial. Site officiel : https://fresquedusol.com/

Toute adaptation du format (durée, étapes) doit être validée avec l'ADEME. Le code de la salle virtuelle (hors cartes) est libre de réutilisation.
