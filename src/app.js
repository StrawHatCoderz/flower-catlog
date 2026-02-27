import { Eta } from 'eta';
import { Hono } from 'hono';
import { serveStatic } from 'hono/deno';
import { logger } from 'hono/logger';
import { serveGuestbookPage } from './handlers/guestbook_handler.js';

export const createApp = () => {
	const app = new Hono();
	const eta = new Eta({ views: './src/templates' });

	const appData = {
		comments: [],
	};

	app.use(logger());
	app.get(
		'/guestbook.html',
		async (context, next) => {
			context.eta = eta;
			await next();
		},
		(context) => serveGuestbookPage(context, appData),
	);
	app.get('*', serveStatic({ root: './public' }));

	return app;
};
