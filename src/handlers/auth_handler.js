import { setCookie } from 'hono/cookie';

export const login = async (context) => {
	const payload = await context.req.formData();
	const username = payload.get('username');
	setCookie(context, 'username', username);

	return context.redirect('/guestbook.html', 303);
};
