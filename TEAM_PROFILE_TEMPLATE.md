# CARL Lab Team Profile Template

This file describes how to add or update your profile on the CARL Lab website.

## Team Member Profile Structure

Each team member has a profile object in `app/team/page.tsx` with the following fields:

```typescript
{
  name: string;           // Your full name
  role: string;           // Your position (e.g., "Master's Student", "PhD Student")
  image: string;          // Path to your photo (stored in /public/team/)
  email?: string;         // Optional: your email
  links?: {
    website?: string;     // Optional: your personal website
    linkedin?: string;    // Optional: your LinkedIn profile URL
    twitter?: string;     // Optional: your X/Twitter profile URL
    github?: string;      // Optional: your GitHub profile URL
    scholar?: string;     // Optional: your Google Scholar profile URL
  };
}
```

## How to Add Your Profile

### 1. Add Your Photo
- Place your professional photo in `/public/team/` folder
- Use filename: `firstname-lastname.jpg` (lowercase)
- Recommended: 500x500px square image
- Example: `sujosh-nag.jpg`

### 2. Add Your Information
Edit `app/team/page.tsx` and add your profile to the appropriate array:

**For PhD/Master's/Undergraduate Students:** Add to `currentMembers` array

```typescript
{
  name: 'Your Full Name',
  role: "Master's Student",  // or "PhD Student" or "Undergraduate Student"
  image: '/team/your-name.jpg',
  email: 'your.email@unh.edu',
  links: {
    linkedin: 'https://linkedin.com/in/yourprofile',
    github: 'https://github.com/yourprofile',
    website: 'https://yourwebsite.com',
    scholar: 'https://scholar.google.com/citations?user=XXXXX',
    twitter: 'https://twitter.com/yourhandle',
  },
}
```

### 3. Social Media Icons
Your links will appear as interactive icons on your profile card:
- ✉️ Email
- 📊 Google Scholar
- 💼 LinkedIn
- 🌐 Website
- 𝕏 X/Twitter
- 💻 GitHub

Only include the links you want to display. Optional fields can be omitted.

### 4. Example

```typescript
{
  name: 'Sujosh Nag',
  role: 'Undergraduate Student',
  image: '/team/sujosh-nag.jpg',
  email: 'sujosh.nag2004@gmail.com',
  links: {
    linkedin: 'https://linkedin.com/in/sujosh-nag',
    github: 'https://github.com/sujoshnag',
    website: 'https://sujosh.dev',
  },
}
```

## Tips

- Keep your professional links current and active
- Use direct links to your profiles (not redirects)
- Photos should be well-lit, professional headshots
- Email will be displayed as a clickable icon for contact
- Links open in a new tab/window
- Mobile responsive: icons stack nicely on small screens

## Questions?

Contact: carl@cs.unh.edu
