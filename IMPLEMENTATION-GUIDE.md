# Stellar Design System — Web UI Kit Implementation

## Overview

This is a pixel-faithful implementation of the **Stellar Design System** web UI kit, created from the design handoff bundle. The implementation captures the core visual language, interaction patterns, and component library of the community events funding platform.

## What's Implemented

### Core Screens

1. **Landing Page** — Public-facing hero section with call-to-action and feature overview
2. **Sign-In** — Role-based authentication with demo account selection (Builder or Admin)
3. **Builder Dashboard** — Community builder's application management interface
4. **Admin Dashboard** — Program administrator's review queue
5. **Activity Feed** — Notification stream for all logged-in users
6. **Settings** — Account and notification preferences

### Design System Faithfulness

The implementation adheres to the Stellar brand guidelines:

#### **Typography**
- **Display**: Lora serif for headlines (warm, editorial)
- **Body**: Inter sans-serif for UI and body copy (clean, legible)
- **Mono**: JetBrains Mono for code/data (when needed)

#### **Color Palette**
- **Primary Yellow**: `#FDDA24` (brand hero, accents, active states)
- **Black**: `#0F0F0F` (dark surfaces, heavy typography)
- **Off-white**: `#F6F7F8` (page background, neutral)
- **White**: `#FFFFFF` (card surfaces)
- **Secondary**: Teal, Lavender, Beige (semantic use)

#### **Visual Details**
- **Dotted texture**: Fine 9×9px radial gradient overlay on dark surfaces (atmospheric depth)
- **Rounded corners**: 10–24px radii on most elements, 999px for pills/buttons
- **Spacing**: 4px base unit (4, 8, 12, 16, 20, 24, 32, 40, 48px)
- **Shadows**: Subtle, cool-toned (0 8px 24px rgba(15,15,15,0.08))
- **Borders**: Hairline (1px), soft ink-15 by default

#### **Interactive States**
- **Hover**: Opacity shifts, background tints, border color changes
- **Focus**: Yellow ring (0 0 0 3px rgba(253,218,36,0.45))
- **Density**: Responsive padding/gap based on content
- **Animations**: Fade-in on screen transitions (300ms)

### Components Included

- **Top Bar**: Sticky navigation with role switcher, user pill, reset button
- **Buttons**: Primary (yellow), Ghost (outline), Dark, Small variants
- **Cards**: Standard, Spotlight (dark), Yellow accent
- **Stat Cards**: Display key metrics with large serif numbers
- **Badges**: Status indicators (submitted, approved, awaiting, active, rejected)
- **Tables**: Application listings with multi-column layout
- **Forms**: Input fields with focus states, checkboxes
- **Feed**: Activity stream with glyph icons and timestamps
- **Grid Layouts**: Two-column, three-column, split configurations

### Responsive Breakpoints

- **Desktop**: Full layout (1200px max width)
- **Tablet** (≤1024px): Two-column grids collapse to single column
- **Mobile** (≤720px): Shell padding reduced, panels compact

## Implementation Highlights

### 1. Design Token System
All colors, spacing, and typography are defined as CSS custom properties (variables) at the `:root` level, making the system easily themeable.

```css
:root {
  --stellar-yellow: #FDDA24;
  --ink: #0F0F0F;
  --paper: #F6F7F8;
  --font-display: "Lora", serif;
  --font-body: "Inter", sans-serif;
  /* ... */
}
```

### 2. Semantic HTML
The markup uses meaningful elements (sections, headings, buttons) for accessibility and semantic clarity. All interactive elements are keyboard-accessible.

### 3. State Management
A simple JavaScript object tracks:
- `currentRole`: "builder", "admin", or null (public)
- `currentScreen`: Active view (landing, signin, builder, admin, activity, settings)

Navigation and UI update based on role permissions.

### 4. Navigation Routing
The system implements role-aware navigation — public users see "Sign In" button; builders see "Dashboard" and "Activity"; admins see "Queue" and "Activity."

### 5. Accessibility Considerations
- Focus rings on buttons (yellow halo)
- Sufficient color contrast (black on white, white on black)
- Semantic label associations in forms
- Keyboard-navigable navigation

## File Structure

```
stellar-design-impl.html
├── <style> — All CSS (fonts, tokens, components, layout)
└── <body> — HTML structure + inline JavaScript for interactivity
```

This is a **single-file HTML artifact** for simplicity and portability. In a production setting, this would be split into:

```
/stellar-design-system/
├── ui_kits/web/
│   ├── index.html          (entry point)
│   ├── kit.css             (base kit styles)
│   ├── mvp.css             (MVP-specific overrides)
│   ├── colors_and_type.css (design tokens)
│   ├── Primitives.jsx      (reusable React components)
│   ├── store.jsx           (state management)
│   └── [screens].jsx       (page components)
├── assets/                 (logos, icons, images)
├── fonts/                  (custom webfont files)
└── preview/                (design system cards)
```

## How to Use

### For Design Review
1. Open `stellar-design-impl.html` in a browser
2. Click "Get Started" or navigate directly to Sign In
3. Select a demo account (Builder or Admin) to see role-specific interfaces
4. Use the role switcher (top right) to toggle between perspectives
5. Click navigation buttons to explore screens

### For Development
1. **Extract the CSS**: Copy the `<style>` block into a separate file (e.g., `stellar.css`)
2. **Componentize**: Break the HTML into reusable React/Vue components
3. **Add state management**: Wire up real data flows (forms, API calls)
4. **Implement routing**: Replace the simple `showScreen()` function with a real router (React Router, Next.js, etc.)
5. **Build out forms**: Replace placeholder alert handlers with real form validation and submission

### For Customization
- **Change accent color**: Edit `--stellar-yellow` in CSS and pass to all dependent variables
- **Adjust density**: Modify padding/gap values in the responsive classes
- **Toggle dotted texture**: CSS rule `[data-dotted="false"]` already exists (ready for a tweak panel)
- **Font substitution**: Swap `--font-display` and `--font-body` URLs (currently Google Fonts)

## Differences from Prototype

The original handoff bundle includes a full React + Babel setup with:
- Separate JSX components (SignIn, Landing, BuilderDashboard, AdminDashboard, etc.)
- A store system for state persistence across sessions
- A tweaks panel for live design parameter editing (hero variant, density, accent color)
- Detailed form screens (Apply.jsx, ReportSubmit.jsx, ReportReview.jsx)

This implementation **simplifies and consolidates** that into a single HTML file that:
- Maintains visual and interaction parity
- Uses vanilla JS instead of React (lighter, no build step)
- Focuses on core screens and key interactions
- Omits advanced features (live tweaking, complex forms, time controls)

To recreate the full interactive prototype with tweaks and forms, use the original JSX files from the bundle.

## Design System References

### Original Sources
- **Codebase**: https://github.com/huglif3/stellar-community-events-platform
- **Design tokens**: `colors_and_type.css` (Pantone-based, from 2026 brand guidelines)
- **Component library**: `kit.css`, `mvp.css` (15.6KB of carefully refined styles)
- **UI kit examples**: 15 different JSX screens demonstrating all interaction patterns

### Key Design Decisions
1. **No icon library**: The brand intentionally avoids icons; all UI uses typography and color
2. **Serif-forward**: Lora is used prominently for headlines and data (18px minimum)
3. **Dotted texture**: Applied only to dark surfaces; creates subtle depth without distraction
4. **Yellow restraint**: `#FDDA24` is reserved for critical actions and active states (not background)
5. **Role-based UX**: Navigation and visible screens change based on role; no hidden elements

## Browser Support

- Chrome/Edge: ✓ Full support
- Firefox: ✓ Full support
- Safari: ✓ Full support (15.1+)
- Mobile browsers: ✓ Responsive, touch-friendly

CSS Grid, CSS Variables, and modern JavaScript (arrow functions, template literals) are assumed.

## Customization Examples

### Change the accent color to teal
```css
:root {
  --stellar-yellow: var(--teal);      /* #00A7B5 */
  --stellar-yellow-shade: #007a85;    /* derived darker */
}
```

### Increase padding (comfy density)
```css
.panel { padding: 48px 40px; }
.card { padding: 28px; }
.grid { gap: 28px; }
```

### Disable dotted texture
```css
html { --dotted: false; }
.hero::after,
.panel.dark::before,
.card.spotlight::before { display: none; }
```

## Next Steps

To turn this into a production application:

1. **Wire up authentication**: Replace demo sign-in with real auth (OAuth, magic links, etc.)
2. **Connect to a backend**: Fetch applications, user data, funding decisions from an API
3. **Add form submission**: Implement Apply, ReportSubmit, ReportReview screens with validation
4. **Persist state**: Use localStorage, cookies, or a backend session store
5. **Add more screens**: Detail views for applications, editing flows, reporting interfaces
6. **Optimize performance**: Code-split by route, lazy-load images, minify CSS/JS
7. **Enhance accessibility**: ARIA labels, keyboard navigation tests, screen reader checks

## Questions & Feedback

This implementation is faithful to the design system guidelines but intentionally simplified for clarity and portability. If you need:

- **Full React integration**: Use the original JSX files from the bundle
- **Design tweaking interface**: Add the tweaks-panel.jsx component
- **Advanced form workflows**: Implement the Apply.jsx, ReportSubmit.jsx screens in detail
- **Real-time data**: Connect to a Supabase, Firebase, or custom backend

Let me know what you'd like to adjust or expand!
