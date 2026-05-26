# Stellar Grassroots

A transparent, streamlined platform for community builders to apply for event funding and for administrators to review and distribute resources fairly.

## 🎨 Design System Implementation

This repository contains a complete implementation of the **Stellar Design System** web UI kit for a community events funding platform.

### Files

- **`stellar-design-impl.html`** — Complete, interactive prototype (single-file HTML/CSS/JS)
  - Landing page with hero section
  - Role-based authentication (Builder and Admin demo accounts)
  - Builder dashboard with application management
  - Admin dashboard with review queue
  - Activity feed and settings
  - Fully responsive (mobile, tablet, desktop)

- **`IMPLEMENTATION-GUIDE.md`** — Detailed technical documentation
  - Design system breakdown (tokens, colors, typography)
  - Component library reference
  - Customization examples
  - Production development next steps

## 🚀 Quick Start

1. Clone this repository:
   ```bash
   git clone https://github.com/huglif3/Stellar-Grassroots.git
   cd Stellar-Grassroots
   ```

2. Open the prototype:
   ```bash
   # Open stellar-design-impl.html in your browser
   ```

3. Explore the demo:
   - Click "Get Started" on the landing page
   - Sign in with a demo account:
     - **Builder**: Alex Chen (Community Builder role)
     - **Admin**: Morgan Lee (Program Admin role)
   - Use the role switcher (top right) to toggle perspectives
   - Navigate between screens using the top navigation

## 🎯 Features

### Design System Fidelity
- ✅ Lora serif + Inter sans-serif typography
- ✅ Brand yellow (#FDDA24), black (#0F0F0F), off-white (#F6F7F8)
- ✅ Dotted texture overlays on dark surfaces
- ✅ Responsive grid layouts and spacing system
- ✅ Smooth animations and transitions
- ✅ Accessible focus states and keyboard navigation

### Role-Based UI
- **Public visitors**: Landing page + Sign-in
- **Community Builders**: Dashboard, application management, activity feed, settings
- **Program Admins**: Review queue, funding decisions, activity feed, settings

### Components
- Top navigation with role switcher
- Hero section with call-to-action
- Stat cards (large serif numerals)
- Application tables with status badges
- Activity feed with glyph icons
- Form inputs with focus rings
- Responsive grid layouts

## 🛠 Development

### Customize the Design
Edit CSS variables at the top of `stellar-design-impl.html`:
```css
--stellar-yellow: #FDDA24;        /* Change brand accent */
--ink: #0F0F0F;                   /* Change black */
--font-display: "Lora", serif;    /* Change display font */
```

### Add State Management
The current implementation uses vanilla JavaScript. To add real state:
1. Replace the simple `showScreen()` function with a real router
2. Add API calls to fetch applications, users, and funding decisions
3. Implement form submission and validation

### Integrate a Backend
Wire up to your preferred backend (Supabase, Firebase, custom API):
```javascript
// Replace the demo data with API calls
const applications = await fetch('/api/applications');
const users = await fetch('/api/users');
```

### Build Process
Currently, this is a single HTML file (no build step needed). To modularize:
1. Extract CSS into `styles/stellar.css`
2. Extract JSX components (React recommended)
3. Set up a bundler (Vite, Webpack, Next.js)
4. Add TypeScript for type safety

## 📚 References

- **Design System**: Based on official Stellar brand guidelines (2026)
- **Source Codebase**: https://github.com/huglif3/stellar-community-events-platform
- **Fonts**: Google Fonts (Lora, Inter, JetBrains Mono)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test on mobile, tablet, and desktop
4. Submit a pull request

## 📝 License

This implementation is based on the Stellar brand and design system. See the original repository for license details.

---

**Questions?** Check `IMPLEMENTATION-GUIDE.md` for detailed documentation and next steps.
