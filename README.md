# 🎓 Réussite Scolaire — BEPC

Application web de **préparation au BEPC** (Bénin) en **mathématiques** et **français**,
avec quiz corrigés et modèle **freemium**.

## ✨ Fonctionnalités

- **📝 Français BEPC** — 20 quiz (grammaire, orthographe, vocabulaire) — **gratuit**
- **➗ Mathématiques BEPC** — 20 quiz (calcul, géométrie, résolution) — **Premium**
- **✅ Correction immédiate** avec explication de chaque réponse
- **🔊 Prononciation audio** des questions et réponses
- **📊 Progression sauvegardée** — sections, questions, score, série de jours 🔥
- **📱 Installable** sur l'écran d'accueil (PWA)

## 👑 Modèle freemium

| Version | Contenu |
|---|---|
| **Gratuit** | Français BEPC (20 quiz) |
| **Premium** | Mathématiques BEPC (20 quiz) + tout débloqué |

### Activer le Premium

1. Payez sur **MTN MoMo : +229 01 96 62 20 47** ou **Moov Money : +229 01 94 77 61 14**
2. Recevez votre clé d'activation (format `SCH-XXXX-XXXX`)
3. Dans l'app : **Profil → collez votre clé → Activer ma licence**

## 🚀 Utilisation

Ouvrez `index.html` dans un navigateur moderne, ou hébergez ce dossier sur
GitHub Pages, Netlify, Vercel... Sur iPhone : Safari → Partager →
**Sur l'écran d'accueil**.

## 📁 Structure

```
├── index.html              Page principale
├── css/styles.css          Styles & animations
├── js/data.js              Banque de quiz BEPC originaux
├── js/license.js           Système de licence (SHA-256)
├── js/app.js               Logique (quiz, audio, progression)
├── audio/                  Fichiers MP3 de prononciation
├── assets/logo.svg         Icône
├── manifest.webmanifest    Configuration PWA
├── tools/generer-cles.js   Générateur de clés (vendeur)
└── README.md
```

## 🔧 Pour le vendeur : générer de nouvelles clés

```bash
node tools/generer-cles.js 5
```
