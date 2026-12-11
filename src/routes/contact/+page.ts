import { redirect } from '@sveltejs/kit';

// /contact was folded into the home page's Let's Connect; links to it from outside the site still land.
export const load = () => redirect(308, '/#connect');
