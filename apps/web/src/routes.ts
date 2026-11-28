import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
	route('login', 'routes/login.tsx'),
	route('privacy', 'routes/privacy.tsx'),
	route('crm', 'routes/crm.tsx'),
	route('api/google-sync', 'routes/api.google-sync.ts'),
	route('api/google-auto-sync', 'routes/api.google-auto-sync.ts'),
	route('google-apps-script.txt', 'routes/google-apps-script.ts'),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	route('api/health', 'routes/api.health.ts'),
	route('api/*', 'routes/api.$.ts'),
] satisfies RouteConfig;
