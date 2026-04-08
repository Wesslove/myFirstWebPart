## premier-webpart

### Summary

**HelloSharePoint** est un webpart SharePoint Framework (SPFx) basé sur React qui affiche un message de bienvenue personnalisé à l’utilisateur connecté, enrichi par des informations de contexte du site SharePoint (titre, URL, langue, etc.).

Le webpart :
- **Salue l’utilisateur** en fonction de l’heure de la journée (Bonjour / Bonsoir / Bonne nuit).
- **Adapte le message** pour certains jours fériés ou événements (Nouvel An, Saint-Valentin, Pâques, Halloween, Noël).
- **Affiche des informations** sur le site courant (titre, URL, langue).
- **Permet de configurer une description** personnalisée via le panneau de propriétés.

### Used SharePoint Framework Version

![version](https://img.shields.io/badge/version-1.21.1-green.svg)

### Applies to

- **SharePoint Framework** (SPFx)
- **Microsoft 365 tenant**

> Pour développer et tester ce webpart, il est recommandé d’utiliser un tenant de développement Microsoft 365 dédié (programme développeur Microsoft 365).

### Prerequisites

- Node.js dans une version supportée par SPFx 1.21.1.
- Outils globaux SPFx installés (Yeoman generator, gulp, etc.).
- Accès à un site SharePoint Online (ou un site de dev) pour le déploiement ou les tests.
- Droits suffisants pour déployer/ajouter des webparts SPFx.

### Solution

| Solution         | Author(s)                    |
|------------------|------------------------------|
| `premierWebpart` | À compléter (nom, société…) |

### Version history

| Version | Date          | Comments                                   |
|--------|---------------|--------------------------------------------|
| 1.0    | À compléter   | Version initiale du webpart `HelloSharePoint` |

### Architecture et fonctionnement

- **Webpart SPFx** : `HelloSharePointWebPart`
  - Étend `BaseClientSideWebPart`.
  - Crée et rend le composant React `HelloSharePoint`.
  - Expose la propriété `description` via le Property Pane (panneau de propriétés).
- **Composant React** : `HelloSharePoint`
  - Type : `React.FC<IHelloSharePointProps>`.
  - Reçoit les props `description` et `context`.
  - Utilise `context.pageContext.user` et `context.pageContext.web` pour récupérer les infos utilisateur et site.
  - Calcule un message de salutation en fonction de l’heure et de certains jours spéciaux.
  - Affiche :
    - un message de bienvenue personnalisé,
    - une description configurable,
    - des informations de contexte (titre du site, URL, langue, email utilisateur).
- **Interface de props** : `IHelloSharePointProps`
  - `description: string` – texte descriptif configurable pour le webpart.
  - `context: WebPartContext` – contexte SPFx utilisé pour obtenir les informations de la page, de l’utilisateur et du site.

### Logique métier : message de salutation

Le message de salutation est calculé en deux temps :

- **Selon l’heure actuelle** :
  - 6h–18h : **« Bonjour »**
  - après 18h : **« Bonsoir »**
  - avant 6h : **« Bonne nuit »**

- **Selon des dates particulières** (jours spéciaux) :
  - 1er janvier : **Bonne année ! 🎉**
  - 14 février : **Joyeuse Saint-Valentin ! ❤️**
  - 17 mars : **Joyeuses Pâques ! 🐣** (exemple)
  - 31 octobre : **Joyeux Halloween ! 🎃**
  - 25 décembre : **Joyeux Noël ! 🎄**

Si la date du jour correspond à l’un de ces événements, le message spécial remplace la salutation standard.

### Interface utilisateur

Le webpart affiche :

- **Un message de bienvenue** avec une icône 👋, la salutation calculée et le nom complet de l’utilisateur (`displayName`).
- **Des informations sur le site** :
  - Titre du site (`web.title`),
  - URL du site (`web.absoluteUrl`),
  - Langue du site (`web.language`).
- **La description du webpart** (valeur de la propriété `description`, modifiable dans le panneau de propriétés).

La mise en forme est assurée par un module SCSS (`HelloSharePoint.module.scss`) via des classes telles que `helloSharePoint`, `welcome`, `infos`, etc.

### Minimal Path to Awesome

Pour exécuter le webpart en local dans le workbench :

1. **Cloner le dépôt**
2. **Installer les dépendances**
   ```bash
   npm install
   ```
3. **Lancer le serveur de développement**
   ```bash
   gulp serve
   ```
4. **Tester dans le workbench**
   - Ouvrir le workbench local ou en ligne (`_layouts/15/workbench.aspx`).
   - Ajouter le webpart **HelloSharePoint** à la page.

### Features

- **Utilisation du `WebPartContext` dans un composant React**
  - Passage de `this.context` depuis le webpart jusqu’au composant React via les props.
  - Exploitation de `pageContext.user` et `pageContext.web`.
- **Personnalisation basée sur l’utilisateur et la date**
  - Message de bienvenue dynamique (heure, jours spéciaux).
  - Affichage du nom et de l’email de l’utilisateur.
- **Configuration via le Property Pane**
  - Propriété `description` éditable dans l’interface d’édition du webpart.
- **Architecture SPFx + React claire**
  - Séparation entre la logique SPFx (classe du webpart) et la logique UI (composant React).

### Comment étendre le webpart

- Ajouter d’autres événements ou messages spéciaux dans la logique de salutation.
- Afficher davantage d’informations issues du `WebPartContext` (collection de sites, ID de site, etc.).
- Enrichir l’interface utilisateur (icônes, sections supplémentaires, styles avancés).
- Intégrer des appels à Microsoft Graph ou d’autres API pour afficher plus de données.

### Disclaimer

**THIS CODE IS PROVIDED _AS IS_ WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ANY IMPLIED WARRANTIES OF FITNESS FOR A PARTICULAR PURPOSE, MERCHANTABILITY, OR NON-INFRINGEMENT.**

### References

- [Getting started with SharePoint Framework](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/set-up-your-developer-tenant)
- [Building for Microsoft teams](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/build-for-teams-overview)
- [Use Microsoft Graph in your solution](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/web-parts/get-started/using-microsoft-graph-apis)
- [Publish SharePoint Framework applications to the Marketplace](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/publish-to-marketplace-overview)
- [Microsoft 365 Patterns and Practices](https://aka.ms/m365pnp)
