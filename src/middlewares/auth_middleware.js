import { getCookie } from 'hono/cookie';

const isAuthorized = (context) => getCookie(context, 'username') !== undefined;

export const rejectAuthorizedUser = async (context, next) => {
	if (isAuthorized(context)) {
		return context.redirect('/guestbook.html');
	}
	await next();
};

export const rejectUnauthorizedUser = async (context, next) => {
	if (!isAuthorized(context)) {
		return context.redirect('/guestbook.html');
	}
	await next();
};
