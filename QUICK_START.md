# 🚀 Guide de Démarrage Rapide - La Maison

## Installation Express (2 minutes)

### 1️⃣ Ouvrir le terminal dans le dossier `restaurant-app`

### 2️⃣ Installer les dépendances
```bash
npm install
```

### 3️⃣ Lancer l'application
```bash
npm run dev
```

### 4️⃣ Ouvrir dans le navigateur
```
http://localhost:3000
```

## ✅ C'est tout ! Votre site est en ligne localement

---

## 📋 Commandes essentielles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Compile pour la production |
| `npm run start` | Lance la version production |

---

## 🎨 Personnalisation rapide

### Changer les couleurs
**Fichier**: `tailwind.config.js`
```js
colors: {
  accent: '#C59D5F', // ← Votre couleur principale
}
```

### Modifier le menu
**Fichier**: `lib/data.ts`
```typescript
export const menuItems: MenuItem[] = [
  {
    name: 'Votre Plat',
    description: 'Description',
    price: 25,
    category: 'plat'
  },
  // ...
]
```

### Changer les textes
Tous les textes sont dans les composants (`components/`)
- `Hero.tsx` - Titre et slogan
- `About.tsx` - Histoire du restaurant
- `Contact.tsx` - Coordonnées

---

## 📱 Testez la responsivité

1. Ouvrez les DevTools (F12)
2. Cliquez sur l'icône mobile
3. Testez différentes tailles d'écran

---

## 🎯 Prochaines étapes

- [ ] Personnaliser les textes
- [ ] Ajouter vos vrais plats au menu
- [ ] Remplacer les images (via Unsplash ou vos photos)
- [ ] Changer les couleurs selon votre charte
- [ ] Connecter un vrai système de réservation

---

## 💡 Astuce Pro

Pour déployer gratuitement :
1. Créez un compte sur [Vercel](https://vercel.com)
2. Connectez votre GitHub
3. Poussez le code sur GitHub
4. Déployez en 1 clic

**Votre site sera en ligne en 3 minutes !**

---

## 🆘 Besoin d'aide ?

**Erreur "command not found" ?**
→ Installez Node.js : https://nodejs.org

**Le port 3000 est utilisé ?**
→ Utilisez : `npm run dev -- -p 3001`

**Styles qui ne s'affichent pas ?**
→ Relancez : `npm run dev`

---

**Bon développement ! 🚀**
