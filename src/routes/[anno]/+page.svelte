<script>
	import { base } from '$app/paths';
	import { anni } from '$lib/data/argomenti.js';
	import ArgomentoCard from '$lib/components/ArgomentoCard.svelte';

	let { data } = $props();
	const anno = $derived(data.anno);
	const indice = $derived(anni.findIndex((a) => a.slug === anno.slug));
	const precedente = $derived(anni[indice - 1]);
	const successivo = $derived(anni[indice + 1]);
</script>

<svelte:head>
	<title>{anno.titolo} — Educazione Civica</title>
	<meta name="description" content={anno.descrizione} />
</svelte:head>

<section class="testata">
	<div class="contenitore">
		<p class="briciole"><a href="{base}/">Home</a> / {anno.titolo}</p>
		<span class="numero">{anno.numero}</span>
		<h1>{anno.titolo}</h1>
		<p class="tema">{anno.tema}</p>
		<p class="descrizione">{anno.descrizione}</p>
	</div>
</section>

<section class="contenitore blocco">
	<h2 class="sezione-titolo">Argomenti svolti</h2>
	{#if anno.argomenti.length > 0}
		<p class="sezione-sottotitolo">
			{anno.argomenti.length} argomenti affrontati durante il {anno.titolo.toLowerCase()}.
		</p>
	{:else}
		<div class="in-corso">
			<p class="in-corso-icona" aria-hidden="true">🚧</p>
			<h3>Percorso in corso</h3>
			<p>
				Gli argomenti di quest’anno verranno aggiunti qui man mano che li affronteremo in
				classe. Nel frattempo puoi rivedere il percorso di
				<a href="{base}/terza/">terza</a> e <a href="{base}/quarta/">quarta</a>.
			</p>
		</div>
	{/if}
	<div class="griglia">
		{#each anno.argomenti as argomento (argomento.slug)}
			<ArgomentoCard {anno} {argomento} />
		{/each}
	</div>

	<nav class="navigazione-anni nascondi-stampa" aria-label="Altri anni">
		{#if precedente}
			<a class="pulsante secondario" href="{base}/{precedente.slug}/">
				← {precedente.titolo}
			</a>
		{/if}
		{#if successivo}
			<a class="pulsante" href="{base}/{successivo.slug}/">{successivo.titolo} →</a>
		{/if}
	</nav>
</section>

<style>
	.testata {
		background:
			radial-gradient(circle at 88% 0%, rgba(179, 0, 27, 0.32), transparent 42%),
			linear-gradient(135deg, var(--blu-scuro), var(--blu));
		color: #fff;
		padding: 56px 0 52px;
	}

	.briciole {
		opacity: 0.85;
		margin-bottom: 18px;
		font-size: 0.92rem;
	}

	.briciole a {
		color: #fff;
	}

	.numero {
		font-size: 3rem;
		font-weight: 800;
		line-height: 1;
		opacity: 0.9;
	}

	h1 {
		font-size: clamp(2rem, 5vw, 3.2rem);
		line-height: 1.1;
		margin: 6px 0 8px;
	}

	.tema {
		font-size: 1.2rem;
		font-weight: 700;
		margin-bottom: 14px;
	}

	.descrizione {
		max-width: 760px;
		opacity: 0.94;
	}

	.blocco {
		padding-top: 56px;
	}

	.in-corso {
		background: var(--superficie);
		border: 1px dashed var(--bordo);
		border-radius: var(--raggio);
		padding: 40px 30px;
		text-align: center;
		box-shadow: var(--ombra);
		margin-bottom: 10px;
	}

	.in-corso-icona {
		font-size: 2.6rem;
		margin-bottom: 10px;
	}

	.in-corso p {
		color: var(--testo-2);
		max-width: 560px;
		margin: 10px auto 0;
	}

	.griglia {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 22px;
	}

	.navigazione-anni {
		display: flex;
		justify-content: space-between;
		gap: 14px;
		flex-wrap: wrap;
		margin-top: 44px;
	}
</style>
