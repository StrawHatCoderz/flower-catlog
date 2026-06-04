import { assertEquals } from '@std/assert';
import { beforeEach, describe, it } from '@std/testing/bdd';
import { createApp } from '../src/app.js';

describe('flower catalog', () => {
	let app;
	beforeEach(() => {
		app = createApp();
	});

	it(' => should serve home request', async () => {
		const response = await app.request('/');
		await response.text();
		const contentType = response.headers.get('content-type');

		assertEquals(response.status, 200);
		assertEquals(contentType, 'text/html; charset=utf-8');
	});

	it(' => should serve login GET request', async () => {
		const response = await app.request('/login.html');
		await response.text();
		const contentType = response.headers.get('content-type');

		assertEquals(response.status, 200);
		assertEquals(contentType, 'text/html; charset=utf-8');
	});

	it(' => should serve login POST request', async () => {
		const payload = new FormData();
		payload.append('username', 'deadpool');

		const response = await app.request('/login', {
			body: payload,
			method: 'POST',
		});
		await response.text();

		assertEquals(response.status, 303);
	});
});
