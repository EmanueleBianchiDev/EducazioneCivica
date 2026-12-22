import { error } from '@sveltejs/kit';
import { anni, trovaAnno } from '$lib/data/argomenti.js';

// Dice a SvelteKit quali pagine generare in anticipo (terza, quarta, quinta).
export function entries() {
	return anni.map((anno) => ({ anno: anno.slug }));
}

export function load({ params }) {
	const anno = trovaAnno(params.anno);
	if (!anno) error(404, 'Anno non trovato');
	return { anno };
}
