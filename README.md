# ChildConnect - Missing Child Recovery Platform

A Progressive Web App (PWA) built with React that helps communities find missing children. Report missing children, view cases, share alerts on WhatsApp, and contribute to reuniting families.

![ChildConnect Logo](public/logo192.png)

## 🌟 Features

- **Report Missing Children**: Secure form to report missing child cases with photos and details
- **Gallery View**: Browse all missing child cases with search and filter capabilities
- **Case Details**: Detailed view of each case with status tracking
- **WhatsApp Sharing**: Share missing child alerts on WhatsApp in English or Kannada
- **Dashboard**: Admin dashboard for managing cases, updating status, and priority
- **Success Stories**: View reunification success stories
- **Emergency Contacts**: Quick access to emergency helplines
- **Progressive Web App**: Installable on mobile devices with offline support
- **Responsive Design**: Optimized for all devices, including low-end smartphones
- **Multi-language Support**: Share messages in English or Kannada

## 🚀 Tech Stack

### Frontend
- **React 19.2.0** - UI library
- **React Router DOM 7.9.5** - Routing and navigation
- **Tailwind CSS 3.4.18** - Utility-first CSS framework
- **Leaflet 1.9.4** - Interactive maps
- **React Leaflet 5.0.0** - React components for Leaflet
- **Chart.js 4.5.1** & **React Chart.js 2** - Data visualization

### Backend & Database
- **Supabase 2.78.0** - Backend as a Service (BaaS)
  - PostgreSQL database
  - Authentication
  - Real-time subscriptions
  - Storage for images

### Build Tools
- **React Scripts 5.0.1** - Build tooling
- **PostCSS 8.5.6** - CSS processing
- **Autoprefixer 10.4.21** - CSS vendor prefixing

### PWA Support
- Service Worker for offline functionality
- Web App Manifest for installability
- Offline page and caching strategies

## 📋 Prerequisites

- **Node.js** (v14 or higher recommended)
- **npm** (v6 or higher) or **yarn**
- **Supabase Account** (for backend services)

## 🔧 Installation (Quick setup for another computer)

Follow these steps to prepare the project on a fresh machine (Windows PowerShell examples included).

1) Clone the repository

```powershell
git clone https://github.com/<YOUR_USERNAME>/childconnect.git
cd childconnect
```

2) Automated setup (recommended for Windows)

Open PowerShell in the project root and run:

```powershell
.\setup-windows.ps1
```

This script runs `npm install`, and copies `.env.example` to `.env` if a `.env` file is not present. After the script completes you must edit `.env` and add your Supabase credentials.

3) Manual setup (macOS / Linux or if you prefer manual control)

```bash
# install dependencies
npm install

# copy example env and edit values
cp .env.example .env
# open .env and replace placeholders with your Supabase project values
```

4) Environment variables

- Fill these values in `.env` (or set them in your host environment):

```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

Note: The repository previously contained hardcoded credentials in `src/supabase/client.js`. For a secure setup, either update `src/supabase/client.js` to read from these env vars, or replace the hardcoded values with your project keys. Example `src/supabase/client.js` using env vars:

```javascript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

5) Start development server

```bash
npm start
```

6) Build for production

```bash
npm run build
```

7) Run tests

```bash
npm test
```

8) Push project to GitHub (if you want to create a remote and push)

```powershell
# create repo on GitHub (or create via GitHub website) and then:
git remote add origin https://github.com/<YOUR_USERNAME>/childconnect.git
git branch -M main
git push -u origin main
```

If you prefer to use SSH replace the remote URL with the SSH URL.

9) Troubleshooting

- If you see PostCSS/Tailwind errors, ensure you're using the compatible Tailwind version (this repo uses Tailwind v3). Run `npm install` after any package changes.
- If the app shows inconsistent data, check `public/index.html` preconnect links and `src/supabase/client.js` to make sure they point to the same Supabase project.
- If you accidentally committed `.env` with secrets, rotate the keys in Supabase immediately and remove the file from git history.

---

## 📁 Project Structure

```
childconnect/
├── public/
│   ├── index.html          # Main HTML file
│   ├── manifest.json       # PWA manifest
│   ├── service-worker.js   # Service worker for offline support
│   ├── offline.html        # Offline fallback page
│   ├── logo192.png         # App icon (192x192)
│   ├── logo512.png         # App icon (512x512)
│   └── favicon.ico         # Favicon
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navbar.js       # Navigation bar
│   │   ├── Card.js         # Case card component
│   │   ├── DetailsModal.js # Case details modal
│   │   └── OfflineIndicator.js # Offline status indicator
│   ├── pages/              # Page components
│   │   ├── Home.js         # Home page
│   │   ├── Gallery.js      # Cases gallery
│   │   ├── Dashboard.js    # Admin dashboard
│   │   ├── Login.js        # Authentication
│   │   ├── ReportMissing.js # Report missing child form
│   │   ├── ReportFound.js  # Report found child form
│   │   ├── CaseDetail.js   # Individual case details
│   │   ├── About.js        # About page
│   │   ├── EmergencyContacts.js # Emergency contacts
│   │   └── SuccessStories.js # Success stories
│   ├── supabase/
│   │   └── client.js       # Supabase client configuration
│   ├── App.js              # Main app component with routing
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
└── postcss.config.js       # PostCSS configuration
```

## 🛠️ Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)
- Hot reloading enabled
- ESLint warnings shown in console

### `npm run build`
Builds the app for production to the `build` folder
- Optimized and minified
- Ready for deployment
- Includes service worker for PWA

### `npm test`
Launches the test runner in interactive watch mode

### `npm run eject`
**⚠️ One-way operation - cannot be undone!**
Ejects from Create React App to get full control over build configuration

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Note**: The current implementation uses hardcoded values in `src/supabase/client.js`. Consider migrating to environment variables for production.

## 🗄️ Database Schema

The app uses a Supabase PostgreSQL database with the following main table:

### `cases` table
- `id` (uuid, primary key)
- `name` (text)
- `age` (integer)
- `gender` (text)
- `photo_url` (text)
- `last_seen_location` (text)
- `last_seen_date` (date)
- `description` (text)
- `guardian_contact` (text)
- `status` (text) - 'missing', 'found', 'matched', 'closed'
- `priority` (text) - 'low', 'medium', 'high'
- `created_at` (timestamp)
- `updated_at` (timestamp)

## 📱 PWA Features

- **Installable**: Add to home screen on mobile devices
- **Offline Support**: Service worker caches app resources
- **Offline Page**: Custom page shown when offline
- **Network Detection**: Visual indicator for online/offline status

## 🔗 Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.2.0 | UI framework |
| react-dom | ^19.2.0 | React DOM renderer |
| react-router-dom | ^7.9.5 | Client-side routing |
| @supabase/supabase-js | ^2.78.0 | Supabase client |
| tailwindcss | ^3.4.18 | CSS framework |
| leaflet | ^1.9.4 | Maps library |
| react-leaflet | ^5.0.0 | React wrapper for Leaflet |
| chart.js | ^4.5.1 | Charting library |
| react-chartjs-2 | ^5.3.1 | React wrapper for Chart.js |

See `package.json` for the complete list of dependencies.

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel**: Connect GitHub repo, auto-deploy on push
- **Netlify**: Drag & drop `build` folder or connect repo
- **GitHub Pages**: Use `gh-pages` package
- **Supabase Hosting**: Use Supabase's hosting service

### Environment Setup for Production
Ensure environment variables are set in your hosting platform's dashboard.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Supabase for backend infrastructure
- React team for the amazing framework
- All contributors and supporters of this project

## 📞 Support

For support, email support@childconnect.org or open an issue on GitHub.

## 🔒 Security

- Authentication handled by Supabase
- Row Level Security (RLS) policies should be configured in Supabase
- Sensitive keys should be kept in environment variables
- Never commit `.env` files to version control

## 📊 Roadmap

- [ ] Multi-language support for entire app
- [ ] Push notifications for new cases
- [ ] Image recognition/matching system
- [ ] SMS alert system
- [ ] Admin role management
- [ ] Analytics dashboard
- [ ] Export case data
- [ ] Integration with social media APIs

---

**Made with ❤️ for child safety**
