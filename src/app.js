import { Eta } from 'eta';
import { Hono } from 'hono';
import { serveStatic } from 'hono/deno';
import { logger } from 'hono/logger';
import { login, logout } from './handlers/auth_handler.js';
import { addComment } from './handlers/comments_handler.js';
import { serveGuestbookPage } from './handlers/guestbook_handler.js';
import {
	rejectAuthorizedUser,
	rejectUnauthorizedUser,
} from './middlewares/auth_middleware.js';

const setupETAContext = (eta) => {
	return async (context, next) => {
		context.eta = eta;
		await next();
	};
};

export const createApp = (appData) => {
	const app = new Hono();
	const eta = new Eta({ views: './src/templates' });

	app.use(logger());
	app.get('/guestbook.html', setupETAContext(eta), (context) =>
		serveGuestbookPage(context, appData),
	);
	app.post('/login', rejectAuthorizedUser, login);
	app.get(
		'/login.html',
		rejectAuthorizedUser,
		serveStatic({ root: './public/pages' }),
	);
	app.post('/logout', rejectUnauthorizedUser, logout);
	app.post('/comment', rejectUnauthorizedUser, (context) =>
		addComment(context, appData),
	);
	app.get('*', serveStatic({ root: './public' }));

	return app;
};
