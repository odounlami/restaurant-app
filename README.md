# Restaurant App - La Maison

Application web moderne pour un restaurant gastronomique, construite avec Next.js 14, TypeScript et Tailwind CSS.

## 🎨 Design System

### Typographie
- **Headings**: Playfair Display (serif élégante)
- **Body**: Inter (sans-serif moderne)

### Palette de couleurs
- **Background**: #FAFAFA (gris très clair)
- **Text**: #111111 (noir profond)
- **Accent**: #C59D5F (doré)
- **Crème**: #F5F1EA (beige doux)

### Spacing
- Base: 8px
- Sections: py-24 (96px)

### Composants
- Button (3 variants: primary, secondary, outline)
- MenuCard (cartes menu avec shadow)
- SectionTitle (titres de section cohérents)
- ReservationForm (formulaire de réservation)
- Footer (pied de page complet)

## 📁 Structure du projet

```
restaurant-app/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   └── globals.css         # Styles globaux
├── components/
│   ├── Header.tsx          # Navigation sticky
│   ├── Hero.tsx            # Section hero
│   ├── About.tsx           # Section à propos
│   ├── Menu.tsx            # Section menu
│   ├── MenuCard.tsx        # Carte menu
│   ├── ReservationForm.tsx # Formulaire réservation
│   ├── Contact.tsx         # Section contact
│   ├── Footer.tsx          # Footer
│   ├── Button.tsx          # Composant bouton
│   └── SectionTitle.tsx    # Titre de section
├── lib/
│   └── data.ts             # Données du menu
├── types/
│   └── index.ts            # Types TypeScript
├── public/
│   └── images/             # Images statiques
├── tailwind.config.js      # Configuration Tailwind
├── tsconfig.json           # Configuration TypeScript
└── package.json            # Dépendances
```

## 🚀 Installation

### Prérequis
- Node.js 18+ installé
- npm ou yarn

### Étapes

1. **Installer les dépendances**
```bash
npm install
```

2. **Lancer le serveur de développement**
```bash
npm run dev
```

3. **Ouvrir dans le navigateur**
```
http://localhost:3000
```

## 📦 Scripts disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Compile l'application pour la production
- `npm run start` - Démarre le serveur de production
- `npm run lint` - Exécute le linter

## ✨ Fonctionnalités

### Navigation
- Header sticky avec effet de transparence
- Navigation smooth scroll vers les sections
- Responsive mobile avec hamburger menu

### Sections
1. **Hero** - Image plein écran avec CTA
2. **À Propos** - Histoire du restaurant avec stats
3. **Menu** - Cartes filtrables par catégorie (Entrées, Plats, Desserts)
4. **Réservation** - Formulaire complet avec validation
5. **Contact** - Horaires, coordonnées, réseaux sociaux
6. **Footer** - Liens et informations complètes

### Design
- Modern minimal style
- Espaces blancs généreux
- Animations subtiles
- Typographie élégante
- Palette de couleurs cohérente
- Shadow et border-radius arrondis

## 🎯 Utilisation en freelance

Cette application est optimisée pour impressionner les clients en freelance :

### Points forts
✅ Design professionnel et moderne
✅ Code propre et bien structuré
✅ Responsive sur tous les appareils
✅ Performance optimale
✅ Facile à personnaliser
✅ Composants réutilisables

### Personnalisation

**Modifier les couleurs** dans `tailwind.config.js`:
```js
colors: {
  accent: '#VotreCouleur',
  // ...
}
```

**Modifier le menu** dans `lib/data.ts`:
```typescript
export const menuItems: MenuItem[] = [
  // Ajoutez vos plats ici
];
```

**Modifier les textes** directement dans les composants

## 🔧 Technologies utilisées

- **Next.js 14** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styles utilitaires
- **React Hooks** - Gestion d'état
- **Google Fonts** - Playfair Display & Inter

## 📱 Responsive

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

Tous les composants sont entièrement responsive.

## 🌟 Améliorations possibles

- [ ] Intégration avec un backend (API)
- [ ] Système de paiement en ligne
- [ ] Galerie photos
- [ ] Avis clients
- [ ] Blog / Actualités
- [ ] Multi-langue
- [ ] Dark mode
- [ ] Animations avancées (Framer Motion)

## 📄 Licence

MIT - Libre d'utilisation pour vos projets freelance

---

**Développé avec ❤️ pour impressionner vos clients**
