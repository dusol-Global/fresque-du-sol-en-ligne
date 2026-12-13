# Salle Fresque du Sol en ligne

Salle virtuelle multijoueur pour jouer la Fresque du Sol (version adulte, 50 cartes) à distance, préparée par DuSol pour la Journée mondiale des sols 2026. Chacun joue sur son propre écran (ordinateur, tablette ou téléphone) et tout le monde voit la même table en direct.

**Lien :** https://dusol-global.github.io/fresque-du-sol-en-ligne/

## Pages du site

- `index.html` : accueil (animation de découverte, chiffres clés, vidéo, par où commencer) ;
- `participer.html` : guide du participant ;
- `animer.html` : guide de l'animateur ;
- `salle.html` : rejoindre une salle et jouer. Les anciens liens d'invitation (`?salle=…`) sont redirigés ici.

## Accueil

Le site présente la Fresque du Sol avant d'entrer : une animation d'une minute (avec voix off), les chiffres clés, une vidéo, puis deux guides concrets :

- **Participant** : ce qu'on attend de vous, les 4 familles de cartes, le déroulé en 5 temps, les gestes dans la salle (démonstrations animées) et un quiz de 4 questions ;
- **Animateur** : votre rôle, une liste de préparation, les 14 étapes avec consignes et texte à dire, vos commandes, des conseils et les documents officiels de l'ADEME (dossier `docs/`).

Dans la salle, le menu ☰ › « Guide » rouvre le guide de votre rôle.

## Jouer

1. Ouvrez le site (ou le lien d'invitation envoyé par l'animateur, qui remplit déjà le nom de la salle).
2. Tapez votre prénom et le **même nom de salle** que le reste du groupe.
3. Choisissez **Animateur** (une personne) ou **Participant**.
4. Si vous actualisez la page ou perdez la connexion, vous revenez automatiquement dans la salle avec vos cartes.

Une salle accueille un animateur et jusqu'à 8 participants (format officiel). Pour un groupe plus grand, ouvrez plusieurs salles (`salle-1`, `salle-2`, …), une par animateur.

## Pour les participants

- **Table partagée** : glissez les cartes de votre main sur la table, déplacez-les, reliez-les par des flèches, ajoutez des post-it.
- **💬 Discussion** : messages écrits en direct, avec l'historique pour ceux qui arrivent en retard.
- **🎤 Note vocale** : jusqu'à 60 s, que tout le monde peut écouter.
- **🎙️ Micro en direct** : parlez à toute la salle (autorisez le micro dans le navigateur ; des écouteurs évitent l'écho). Un bandeau indique qui parle.
- **✋ Main levée** et **😀 réactions**.
- **📢 Montrer à tous** : affichez une carte en grand sur tous les écrans.
- Sur téléphone, une barre en bas donne accès à la table, aux étapes, à la discussion et au groupe.

## Pour l'animateur

- Déroulé guidé en 14 étapes, avec minuteur visible par tous, texte à dire et consignes.
- Distribution des lots de cartes dans les mains des participants.
- Liste des participants : donner la parole, couper un micro, retirer une personne, baisser toutes les mains, couper tous les micros.
- **Guider la vue** : tous les écrans suivent ce que montre l'animateur.
- Export de la fresque en image et bilan de la session (texte à copier ou télécharger).
- **Clôturer la session** : la salle se ferme pour tout le monde, un écran de fin s'affiche, même pour ceux qui arrivent après. L'animateur peut ensuite ouvrir une nouvelle session dans la même salle.

## Fonctionnement technique

Site statique (HTML/JS, sans serveur à maintenir), hébergé sur GitHub Pages.

- **Échanges en direct** : trois relais MQTT publics (EMQX, HiveMQ, Mosquitto) utilisés en même temps via WebSocket sécurisé, avec la bibliothèque [MQTT.js](https://github.com/mqttjs/MQTT.js) (licence MIT). Si un relais tombe, les deux autres prennent le relais. Ça fonctionne en wifi comme en 4G, sans configuration réseau.
- **Mémoire de la salle** : l'état de la table, la discussion et la clôture sont conservés par les relais, puis restitués à chaque nouvel arrivant. Chaque écran garde aussi une copie locale.
- **Pas de conflit** : chaque carte, post-it, lien et réglage porte l'heure de sa dernière modification ; quand deux personnes agissent en même temps, aucune action n'en efface une autre.
- **Son en direct** : la voix passe par les relais (G.711 à 12 kHz, paquets de 200 ms, détection de parole), ce qui évite les blocages des réseaux mobiles.
- Les relais étant publics et gratuits, n'y écrivez rien de confidentiel. Ils ne garantissent pas de disponibilité : pour un usage à grande échelle, un relais dédié peut être ajouté sans changer le site (paramètre `?broker=wss://...`).

## Droits sur les cartes

Les cartes, textes et déroulé sont ceux de **La Fresque du Sol**, © ADEME, conçue avec l'AFES et les partenaires du projet, sous licence [CC BY-NC-ND 3.0 FR](https://creativecommons.org/licenses/by-nc-nd/3.0/fr/). Elles sont reproduites sans modification, pour un usage gratuit et non commercial. Site officiel : https://fresquedusol.com/

Toute adaptation du format (durée, étapes) doit être validée avec l'ADEME. Le code de la salle virtuelle (hors cartes) est libre de réutilisation.
