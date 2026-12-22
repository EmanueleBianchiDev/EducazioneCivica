<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Pagina non trovata — Educazione Civica</title>
</svelte:head>

<section class="contenitore blocco">
	<p class="codice">{page.status}</p>
	<h1>Pagina non trovata</h1>
	<p>La pagina che stai cercando non esiste o è stata spostata.</p>
	<a class="pulsante" href="{base}/">Torna alla home</a>
</section>

<style>
	.blocco {
		padding-top: 90px;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
	}

	.codice {
		font-size: 4rem;
		font-weight: 800;
		color: var(--rosso);
		line-height: 1;
	}

	p {
		color: var(--testo-2);
	}
</style>
