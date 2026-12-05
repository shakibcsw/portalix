import express, { type Express, type Request, type Response } from 'express';
import path from 'node:path';
import rateLimit from 'express-rate-limit';
import sitesData from './data/sites.json';

export interface SiteItem {
  id: string;
  name: string;
  url: string;
  domain: string;
  category: string;
  regions?: string[];
  tags?: string[];
  isTrusted?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  description?: string;
  addedAt?: number;
  order?: number;
  faviconUrl?: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  count: number;
  icon: string;
  desc: string;
}

const app: Express = express();
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const VIEWS_DIR = path.resolve(process.cwd(), 'views');

// Trust reverse proxies (Vercel, Cloudflare, Nginx)
app.set('trust proxy', 1);

// Enable Strong ETags for 304 Not Modified validation
app.set('etag', 'strong');

// Configure View Engine (EJS)
app.set('view engine', 'ejs');
app.set('views', VIEWS_DIR);

// Global Rate Limiter: 300 requests per 15 minutes per IP
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
  },
});

// Apply Global Rate Limiter
app.use(globalLimiter);

// Core Middleware & Static Assets Caching (7 days)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  express.static(PUBLIC_DIR, {
    maxAge: '7d',
    etag: true,
  })
);

// Prepare Category Metadata with Lucide Icon identifiers
const getCategoryList = (sites: SiteItem[]): CategoryInfo[] => {
  const baseCategories: Array<Omit<CategoryInfo, 'count'>> = [
    {
      id: 'movies-shows',
      name: 'Movies & Shows',
      icon: 'film',
      desc: 'Free & ad-supported legal streaming platforms, public domain cinema & shows',
    },
    {
      id: 'anime',
      name: 'Anime',
      icon: 'tv',
      desc: 'Official licensed anime streaming services, simulcasts & community trackers',
    },
    {
      id: 'manga',
      name: 'Manga',
      icon: 'book-open',
      desc: 'Official digital manga publishers, webtoons, manhwa & reading platforms',
    },
    {
      id: 'live-tv-sports',
      name: 'Live TV & Sports',
      icon: 'trophy',
      desc: 'Official live sports broadcasters, event streams, football, cricket & linear TV',
    },
    {
      id: 'paid',
      name: 'Paid',
      icon: 'credit-card',
      desc: 'Official premium OTT platforms, subscription streaming & video on demand',
    },
    {
      id: 'apps',
      name: 'Apps',
      icon: 'layout-grid',
      desc: 'Open-source media players, home theater software, streamers & creation tools',
    },
    {
      id: 'k-drama',
      name: 'K Drama',
      icon: 'clapperboard',
      desc: 'Official Korean, Chinese & Asian drama streaming platforms and series',
    },
    {
      id: 'download',
      name: 'Download',
      icon: 'download',
      desc: 'Open-source repositories, public domain archives & verified digital downloads',
    },
    {
      id: 'games',
      name: 'Games',
      icon: 'gamepad-2',
      desc: 'Official PC gaming platforms, indie marketplaces, DRM-free classics & browser games',
    },
  ];

  return baseCategories.map((cat) => ({
    ...cat,
    count: sites.filter((s) => s.category.toLowerCase() === cat.name.toLowerCase()).length,
  }));
};

const sites: SiteItem[] = sitesData as SiteItem[];
const categories: CategoryInfo[] = getCategoryList(sites);

// Cache-Control Header Presets
const CACHE_HEADERS = {
  PAGE: 'public, max-age=1800, s-maxage=86400, stale-while-revalidate=43200',
  API_STATIC: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
  DYNAMIC: 'public, max-age=60, s-maxage=600',
};

// Root Route: Directory Index
app.get('/', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', CACHE_HEADERS.PAGE);
  res.render('index', {
    sites,
    categories,
    totalCount: sites.length,
    activePage: 'home',
    showSearch: true,
  });
});

// About Page
app.get('/about', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', CACHE_HEADERS.PAGE);
  res.render('about', {
    categories,
    totalCount: sites.length,
    activePage: 'about',
    showSearch: false,
  });
});

// Submit redirect to root
app.get('/submit', (_req: Request, res: Response) => {
  res.redirect(301, '/');
});

export default app;
