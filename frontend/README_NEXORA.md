# NEXORA - Brand Video Platform

## Overview
NEXORA is a futuristic brand video platform showcasing creative services including article writing, script writing, and template design. Built with cutting-edge web technologies featuring stunning neon aesthetics, particle animations, and glassmorphism effects.

## Design System

### Color Palette
- **Primary (Cyan Neon)**: `#00FFFF` - HSL: 180° 100% 50%
- **Accent (Neon Blue)**: `#2323FF` - HSL: 240° 100% 53%
- **Secondary (Silver Gray)**: `#B0BEC5` - HSL: 200° 9% 75%
- **Background**: Deep black `#0A0A0A` - HSL: 0° 0% 4%

### Typography
- **Headings**: Orbitron (Google Fonts) - Bold, tech-inspired
- **Body**: Poppins (Google Fonts) - Clean, readable

### Visual Effects
- **Glassmorphism**: Frosted glass cards with backdrop blur
- **Neon Glow**: Custom box-shadows and text-shadows with cyan/blue
- **Particle Background**: Interactive particle network using tsparticles
- **Smooth Animations**: Framer Motion for entrance and scroll animations

## Features

### 1. Hero Section
- Animated NEXORA logo with glow effects
- Particle network background
- Floating keyword badges (Articles, Scripts, Templates, Design)
- Dual CTA buttons with smooth scroll
- Scroll indicator animation

### 2. About Section
- Company introduction with glassmorphism card
- Three feature cards (Creative Intelligence, Innovation First, Results Driven)
- Hover effects with neon glow

### 3. Services Section
- Three service cards: Article Writing, Script Writing, Template Design
- Each with icon, description, feature list, and CTA button
- Gradient backgrounds and hover animations

### 4. Portfolio Section
- Grid of 6 project showcases
- Hover reveal with play/external link icons
- Category tags and descriptions

### 5. Testimonials Section
- Three client testimonials
- Star ratings
- Company information
- Quote styling with glassmorphism

### 6. Contact Section
- Functional contact form with validation
- Service type dropdown
- Form submission with feedback states
- LocalStorage integration (mock backend)
- Contact info cards (Email, Phone, Address)
- "Ready to Start" info card

### 7. Footer
- Quick navigation links
- Social media icons (Instagram, LinkedIn, YouTube, Twitter)
- Email contact
- Copyright information
- Subtle neon border accent

## Technology Stack

### Frontend
- **React 19** - UI framework
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **React Particles** - Particle effects
- **Lucide React** - Icon system
- **React Router DOM** - Navigation

### UI Components
- **Shadcn/UI Base** - Accessible component primitives
- **Custom Design System** - HSL-based color tokens
- **CVA (Class Variance Authority)** - Component variants

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/                 # Base UI components
│   │   │   ├── button.jsx
│   │   │   ├── input.jsx
│   │   │   ├── textarea.jsx
│   │   │   └── card.jsx
│   │   ├── Navbar.jsx          # Navigation with mobile menu
│   │   ├── Hero.jsx            # Hero section with particles
│   │   ├── About.jsx           # About section
│   │   ├── Services.jsx        # Services showcase
│   │   ├── Portfolio.jsx       # Portfolio grid
│   │   ├── Testimonials.jsx    # Client testimonials
│   │   ├── Contact.jsx         # Contact form
│   │   ├── Footer.jsx          # Footer navigation
│   │   └── ParticleBackground.jsx  # Particle animation
│   ├── lib/
│   │   └── utils.js            # Utility functions (cn)
│   ├── App.js                  # Main app component
│   ├── index.css               # Design system tokens
│   └── App.css                 # Global styles
├── tailwind.config.js          # Tailwind configuration
└── package.json                # Dependencies
```

## Design Tokens (index.css)

### Colors (HSL Format)
```css
--background: 0 0% 4%;           /* Deep black */
--foreground: 0 0% 98%;          /* Near white */
--primary: 180 100% 50%;         /* Cyan neon */
--primary-glow: 180 100% 65%;    /* Lighter cyan */
--accent: 240 100% 53%;          /* Neon blue */
--secondary: 200 9% 75%;         /* Silver gray */
```

### Custom Effects
```css
--gradient-primary: linear-gradient(135deg, hsl(180 100% 35%), hsl(240 100% 45%))
--shadow-glow: 0 0 30px hsl(180 100% 50% / 0.3)
--transition-smooth: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
```

## Responsive Design

### Breakpoints
- **Mobile**: < 768px (hamburger menu, stacked layout)
- **Tablet**: 768px - 1023px (2-column grid)
- **Desktop**: ≥ 1024px (full layout, 3-column grid)

### Mobile Features
- Collapsible hamburger menu
- Touch-optimized buttons
- Stacked service/portfolio cards
- Responsive typography scaling

## Functionality

### Navigation
- Smooth scroll to sections
- Active state on current section
- Mobile menu toggle
- Logo returns to top

### Contact Form
- Input validation
- Service type selection
- Loading states (Sending...)
- Success feedback (Message Sent!)
- LocalStorage persistence
- Auto-reset after submission

### Interactive Elements
- Hover glow effects on cards
- Button scale animations
- Particle hover interaction
- Scroll-based animations
- Portfolio item reveals

## Performance Optimizations

1. **Code Splitting**: React lazy loading for future routes
2. **Optimized Images**: Quality settings for screenshots
3. **CSS Variables**: Token-based theming for consistency
4. **Particle Configuration**: FPS limit and optimized particle count
5. **Build Output**: Gzipped bundles (174KB JS, 6KB CSS)

## Browser Support

- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅

## Development

### Run Development Server
```bash
cd /app/frontend
yarn start
```

### Build for Production
```bash
yarn build
```

### Check Service Status
```bash
sudo supervisorctl status frontend
```

## Mock Functionality

This is a **frontend prototype** with mock backend functionality:

- **Contact Form**: Submissions stored in browser LocalStorage
- **CTA Buttons**: All clickable but link to mock actions
- **Portfolio Items**: View Project buttons are functional but navigate to placeholders
- **No Authentication**: No user login/signup implemented
- **No Payment Processing**: No integration with payment systems

## Future Enhancements

1. **Backend Integration**: Connect to FastAPI backend for real data
2. **Video Player**: Integrate actual brand video player
3. **CMS Integration**: Admin panel for managing content
4. **Analytics**: Track user interactions and form submissions
5. **Blog Section**: Add article showcase from services
6. **User Authentication**: Login system for clients
7. **Portfolio CMS**: Dynamic portfolio management
8. **Email Integration**: Send actual emails from contact form

## Credits

- **Design System**: Custom HSL-based tokens
- **Fonts**: Google Fonts (Orbitron, Poppins)
- **Icons**: Lucide React
- **Particles**: TSParticles
- **Animations**: Framer Motion
- **UI Components**: Shadcn/UI base with custom variants

## Testing

All sections have been comprehensively tested:
- ✅ Navigation and smooth scrolling
- ✅ Hero section with particles
- ✅ Service cards with hover effects
- ✅ Portfolio grid with reveals
- ✅ Contact form with validation
- ✅ Responsive layouts (mobile, tablet, desktop)
- ✅ All interactive elements

---

**Built with ❤️ by Emergent AI**

*NEXORA — Words. Ideas. Innovation.*
