# Marc Allen Guillermo - Personal Portfolio Website

A distinctive, human-designed personal portfolio website for an IT professional specializing in Network and Administration.

## 🚀 Quick Start

### Run Locally
1. Open `index.html` in your web browser.
2. No build tools required — this is a pure static website.

### Edit Content
All content is stored in `src/data/portfolio.js`. Edit the values in that file to:
- Change your name, title, and descriptions
- Update your email and social media links
- Add new projects, skills, and experience
- Configure the contact form endpoint

## 📁 Project Structure

```
H:\Project\
├── index.html              # Main HTML file
├── style.css               # All styles and responsive design
├── script.js               # Interactive features and logic
├── src/
│   └── data/
│       └── portfolio.js    # Centralized content configuration (EDIT THIS)
└── README.md               # This file
```

## 🌐 Free Deployment Guide

### A. GitHub Setup

1. **Create a GitHub account** at [github.com](https://github.com).
2. **Create a new repository:**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `portfolio` (or any name you choose)
   - Public repository
   - Don't initialize with a README
3. **Upload your files:**
   - Click "uploading an existing file"
   - Drag and drop all files from this folder
   - Commit changes

### B. Cloudflare Pages (Recommended)

1. **Sign up** at [dash.cloudflare.com](https://dash.cloudflare.com/sign-up/pages).
2. **Connect your GitHub repository:**
   - Click "Create a project" → "Connect to Git"
   - Authorize GitHub and select your portfolio repository
3. **Build settings:**
   - Framework preset: None
   - Build command: Leave empty
   - Build output directory: Leave empty (uses root)
4. **Deploy:**
   - Click "Save and deploy"
   - Your site will be live at `your-site.pages.dev`

### C. Netlify (Alternative)

1. **Sign up** at [netlify.com](https://www.netlify.com).
2. **Deploy:**
   - Click "Add new site" → "Import project"
   - Choose GitHub → Select your repository
   - Build command: Leave empty
   - Publish directory: Leave empty
3. **Deploy:** Click "Deploy site"

### D. HTTPS (Automatic)

Both Cloudflare Pages and Netlify provide free HTTPS automatically. Your site will be live at a `https://` URL.

### E. Formspree Setup (Contact Form)

1. **Create account** at [formspree.io](https://formspree.io) (free tier: 50 submissions/month).
2. **Verify your email:** Check your inbox for a verification link.
3. **Create a form:**
   - Click "New form"
   - Give it a name (e.g., "Portfolio Contact Form")
   - Click "Create"
4. **Get the endpoint:**
   - Copy the endpoint URL (looks like `https://formspree.io/f/xqkrjzlw`)
5. **Configure:**
   - Open `src/data/portfolio.js`
   - Replace `your-form-id-here` in the `formspree` field
6. **Test:**
   - Submit the contact form on your live site
   - Check your email for the submission
7. **Limits:** Free tier allows 50 submissions per month. Paid plans start at $3/month.

## 📝 Update Your Content

### Edit Personal Info
Open `src/data/portfolio.js` and change:
- `name`: Your full name
- `professionalTitle`: Your professional title
- `email`: Your email address
- `socialMedia`: Your LinkedIn, GitHub, Facebook URLs

### Add Projects
```javascript
"projects": [
  {
    "title": "Your Project Name",
    "description": "Description of what you built.",
    "tags": ["Tag1", "Tag2"],
    "link": "https://example.com"
  }
]
```

### Add Experience
```javascript
{
  "company": "Company Name",
  "role": "Your Role",
  "startDate": "Month Day, Year",
  "endDate": "Month Day, Year",
  "hours": "Optional hours/training info",
  "responsibilities": [
    { "description": "Responsibility description." }
  ]
}
```

### Add Skills
Add items to the `skills` object in the relevant category.

## 🔍 Deployment Checklist

- [ ] All content in `portfolio.js` is accurate
- [ ] Email address is clickable (`mailto:` link works)
- [ ] Social media links open in new tabs
- [ ] Contact form works (tested with Formspree)
- [ ] Terminal opens with `Alt+T`
- [ ] Responsive on mobile, tablet, desktop
- [ ] No broken images
- [ ] Browser console shows no errors
- [ ] Site loads on HTTPS

## 🛠️ Troubleshooting

| Problem | Solution |
|---|---|
| Terminal not opening | Check `Alt+T` shortcut; verify script.js loads |
| Form not submitting | Verify Formspree endpoint in `portfolio.js` |
| Social links broken | Update URLs in `portfolio.js` |
| Site not deploying | Check build settings; ensure all files uploaded |
| Dark mode not working | Check browser settings; uses `prefers-color-scheme` |
## Marc-Allen-Guillermo
My Portfolio Website
