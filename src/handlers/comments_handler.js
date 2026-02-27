import { getCookie } from 'hono/cookie';

export const addComment = async (context, appData) => {
	const username = getCookie(context, 'username');
	console.log(username);
	const payload = await context.req.formData();
	const comment = payload.get('comment');

	appData.comments.unshift({ username, comment });
	return context.redirect('/guestbook.html');
};
