import { redirect } from '@sveltejs/kit';

// /nic was folded into the home page; links to it from outside the site still land.
export const load = () => redirect(308, '/');
