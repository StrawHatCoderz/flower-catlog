import { createApp } from './src/app.js';

const main = () => {
	const config = {
		comments: [],
	};
	const app = createApp(config);
	Deno.serve({ port: 8000 }, app.fetch);
};

main();
