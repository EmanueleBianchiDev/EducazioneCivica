import { error } from '@sveltejs/kit';
import { anni, trovaArgomento } from '$lib/data/argomenti.js';

// Genera in anticipo una pagina per ogni argomento di ogni anno.
export function entries() {
	return anni.flatMap((anno) =>
		anno.argomenti.map((argomento) => ({ anno: anno.slug, argomento: argomento.slug }))
	);
}

export function load({ params }) {
	const risultato = trovaArgomento(params.anno, params.argomento);
	if (!risultato) error(404, 'Argomento non trovato');
	return risultato;
}
