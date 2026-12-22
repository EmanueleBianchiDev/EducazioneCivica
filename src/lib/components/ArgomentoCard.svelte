<script>
	import { base } from '$app/paths';

	let { anno, argomento } = $props();
</script>

<a class="card" href="{base}/{anno.slug}/{argomento.slug}/">
	{#if argomento.immagine}
		<img class="foto" src="{base}{argomento.immagine.src}" alt={argomento.immagine.alt} loading="lazy" />
	{/if}
	<p class="anno">{anno.numero} anno{#if argomento.materia} · {argomento.materia}{/if}</p>
	<h3>{argomento.titolo}</h3>
	<p class="sottotitolo">{argomento.sottotitolo}</p>
	<p class="descrizione">{argomento.descrizione}</p>
	<span class="leggi">Leggi l’argomento →</span>
</a>

<style>
	.card {
		display: flex;
		flex-direction: column;
		gap: 6px;
		background: var(--superficie);
		border: 1px solid var(--bordo);
		border-radius: var(--raggio);
		padding: 24px;
		text-decoration: none;
		color: var(--testo);
		box-shadow: var(--ombra);
		transition:
			transform 0.25s ease,
			border-color 0.25s ease;
	}

	.card:hover {
		transform: translateY(-5px);
		border-color: var(--blu);
	}

	.foto {
		width: calc(100% + 48px);
		margin: -24px -24px 14px;
		height: 190px;
		object-fit: cover;
		border-radius: var(--raggio) var(--raggio) 0 0;
	}

	.anno {
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--rosso);
	}

	h3 {
		font-size: 1.25rem;
		line-height: 1.3;
	}

	.sottotitolo {
		font-weight: 600;
		color: var(--testo-2);
	}

	.descrizione {
		color: var(--testo-2);
		font-size: 0.95rem;
		flex: 1;
	}

	.leggi {
		margin-top: 10px;
		font-weight: 700;
		color: var(--blu);
	}
</style>
