# CARL Lab Website

Modern website for the Cognitive Assistive Robotics Lab at University of New Hampshire.

## Features

- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Modern Tech Stack**: Built with Next.js 15+, React 19, and Tailwind CSS
- **SEO Optimized**: Includes metadata and proper HTML structure
- **Fast Performance**: Static generation and optimized assets
- **Publication Management**: Showcase research papers with arXiv links
- **Team Directory**: Display lab members and their roles
- **Research Highlights**: Feature recent publications and research areas

## Pages

- **Home**: Hero section with research overview and latest publications
- **About**: Lab mission, research focus areas, and contact information
- **Team**: Lab members and leadership
- **Research**: Detailed description of research areas including:
  - Flow Matching for Visuomotor Control
  - Safety in Imitation Learning
  - Assistive Robotics Applications
- **Publications**: Full list of recent papers with arXiv links
- **News**: Lab news and announcements

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the website.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
.
├── app/                      # Next.js app directory
│   ├── about/               # About page
│   ├── team/                # Team page
│   ├── research/            # Research page
│   ├── publications/        # Publications page
│   ├── news/                # News page
│   ├── globals.css          # Global styles
│   └── layout.tsx           # Root layout
├── components/              # Reusable React components
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Footer
│   ├── Hero.tsx            # Hero section
│   ├── ResearchHighlight.tsx
│   └── PublicationPreview.tsx
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Publications

The website showcases recent research including:

1. **Trajectory-Consistent Flow Matching for Robust Visuomotor Policy Learning**
   - Authors: Riad Ahmed, Sujosh Nag, Moniruzzaman Akash, Mostafa Hussein, Momotaz Begum
   - arXiv: 2605.08511

2. **To Do or Not to Do: Ensuring the Safety of Visuomotor Policies Learned from Demonstrations**
   - Authors: Riad Ahmed, Moniruzzaman Akash, Momotaz Begum
   - arXiv: 2605.01201

3. **TAIL-Safe: Task-Agnostic Safety Monitoring for Imitation Learning Policies**
   - Authors: Riad Ahmed, Momotaz Begum
   - arXiv: 2605.01195

## Styling

The website uses Tailwind CSS with a custom color scheme:
- Primary: Slate 900 (dark backgrounds)
- Accent: Blue 600 (links and highlights)
- Clean, modern aesthetic inspired by leading university robotics labs

## Contact

- Email: arl@cs.unh.edu
- Location: Kingsbury Hall S-108, University of New Hampshire
- Department: Computer Science

## Author

Sujosh Nag

## License

MIT
