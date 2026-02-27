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
