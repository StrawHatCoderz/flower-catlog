import { getCookie } from 'hono/cookie';

export const serveGuestbookPage = (context, appData) => {
	const username = getCookie(context, 'username');
	const page = context.eta.render('guestbook.eta', {
		isLoggedIn: Boolean(username),
		username,
		comments: appData.comments,
	});

	return context.html(page);
};
