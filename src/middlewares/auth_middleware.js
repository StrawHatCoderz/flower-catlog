import { getCookie } from 'hono/cookie';

export const rejectAuthorizedUser = async (context, next) => {
	const user = getCookie(context, 'username');
	if (user) {
		return context.redirect('/guestbook.html');
	}
	await next();
};

export const rejectUnauthorizedUser = async (context, next) => {
	const user = getCookie(context, 'username');
	if (!user) {
		return context.redirect('/guestbook.html');
	}
	await next();
};
