import { assertEquals } from '@std/assert';
import { beforeEach, describe, it } from '@std/testing/bdd';
import { createApp } from '../src/app.js';

describe('flower catalog', () => {
	let app;
	beforeEach(() => {
		app = createApp();
	});

	it(' => should serve requests using hono', async () => {
		const response = await app.request('/');
		const payload = await response.text();

		assertEquals(response.status, 200);
		assertEquals(payload, 'Hello Deno!');
	});
});
