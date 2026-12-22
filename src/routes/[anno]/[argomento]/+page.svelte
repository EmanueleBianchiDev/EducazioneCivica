<script>
	import { base } from '$app/paths';

	let { data } = $props();
	const anno = $derived(data.anno);
	const argomento = $derived(data.argomento);
	const indice = $derived(anno.argomenti.findIndex((a) => a.slug === argomento.slug));
	const precedente = $derived(anno.argomenti[indice - 1]);
	const successivo = $derived(anno.argomenti[indice + 1]);
</script>

<svelte:head>
	<title>{argomento.titolo} — {anno.titolo} · Educazione Civica</title>
	<meta name="description" content={argomento.descrizione} />
</svelte:head>

<section class="testata">
	<div class="contenitore">
		<p class="briciole">
			<a href="{base}/">Home</a> /
			<a href="{base}/{anno.slug}/">{anno.titolo}</a> /
			{argomento.titolo}
		</p>
		<div class="icona" aria-hidden="true">{argomento.icona}</div>
		<h1>{argomento.titolo}</h1>
		<p class="sottotitolo">{argomento.sottotitolo}</p>
		<p class="descrizione">{argomento.descrizione}</p>
		{#if argomento.materia}
			<p class="materia">Materia: {argomento.materia}</p>
		{/if}
		<ul class="concetti">
			{#each argomento.concetti as concetto (concetto)}
				<li class="chip">{concetto}</li>
			{/each}
		</ul>
	</div>
</section>

<div class="contenitore impaginazione">
	<article>
		{#if argomento.immagine}
			<figure class="foto-argomento">
				<img src="{base}{argomento.immagine.src}" alt={argomento.immagine.alt} />
				<figcaption>
					{argomento.immagine.didascalia}
					{#if argomento.immagine.fonte}
						<span class="fonte-foto">
							Foto:
							{#if argomento.immagine.fonteUrl}
								<a href={argomento.immagine.fonteUrl} target="_blank" rel="noreferrer">
									{argomento.immagine.fonte}
								</a>
							{:else}
								{argomento.immagine.fonte}
							{/if}
						</span>
					{/if}
				</figcaption>
			</figure>
		{/if}
		{#each argomento.sezioni as sezione (sezione.titolo)}
			<section class="blocco-testo">
				<h2>{sezione.titolo}</h2>
				{#each sezione.paragrafi as paragrafo (paragrafo)}
					<p>{paragrafo}</p>
				{/each}
			</section>
		{/each}

		<section class="riflessione">
			<h2>💭 La mia riflessione</h2>
			<p>{argomento.riflessione}</p>
		</section>

		{#if argomento.fonti}
			<section class="fonti">
				<h2>Fonti</h2>
				<ul>
					{#each argomento.fonti as fonte (fonte)}
						<li>{fonte}</li>
					{/each}
				</ul>
			</section>
		{/if}
	</article>

	<aside class="nascondi-stampa">
		<div class="scheda">
			<h2>In questa pagina</h2>
			<ul>
				{#each argomento.sezioni as sezione (sezione.titolo)}
					<li>{sezione.titolo}</li>
				{/each}
				<li>La mia riflessione</li>
			</ul>
		</div>

		{#if argomento.collegamenti}
			<div class="scheda">
				<h2>Collegamenti</h2>
				{#each argomento.collegamenti as collegamento (collegamento.href)}
					<a class="materiale" href={collegamento.href} target="_blank" rel="noreferrer">
						▶️ {collegamento.etichetta}
					</a>
				{/each}
			</div>
		{/if}

		{#if argomento.materiali}
			<div class="scheda">
				<h2>Materiali</h2>
				{#each argomento.materiali as materiale (materiale.href)}
					<a class="materiale" href="{base}{materiale.href}" download>
						⬇️ {materiale.etichetta}
					</a>
				{/each}
			</div>
		{/if}

		<div class="scheda">
			<h2>Altri argomenti del {anno.numero} anno</h2>
			<ul class="altri">
				{#each anno.argomenti as altro (altro.slug)}
					<li>
						{#if altro.slug === argomento.slug}
							<span aria-current="page">{altro.icona} {altro.titolo}</span>
						{:else}
							<a href="{base}/{anno.slug}/{altro.slug}/">{altro.icona} {altro.titolo}</a>
						{/if}
					</li>
				{/each}
			</ul>
		</div>

		<button class="pulsante secondario stampa" onclick={() => window.print()}>
			🖨️ Stampa / salva in PDF
		</button>
	</aside>
</div>

<nav class="contenitore navigazione nascondi-stampa" aria-label="Argomenti precedente e successivo">
	{#if precedente}
		<a class="pulsante secondario" href="{base}/{anno.slug}/{precedente.slug}/">
			← {precedente.titolo}
		</a>
	{:else}
		<span></span>
	{/if}
	{#if successivo}
		<a class="pulsante" href="{base}/{anno.slug}/{successivo.slug}/">{successivo.titolo} →</a>
	{:else}
		<a class="pulsante" href="{base}/{anno.slug}/">Torna al {anno.titolo.toLowerCase()} →</a>
	{/if}
</nav>

<style>
	.testata {
		background:
			radial-gradient(circle at 88% 0%, rgba(179, 0, 27, 0.32), transparent 42%),
			linear-gradient(135deg, var(--blu-scuro), var(--blu));
		color: #fff;
		padding: 48px 0 52px;
	}

	.briciole {
		opacity: 0.85;
		margin-bottom: 22px;
		font-size: 0.92rem;
	}

	.briciole a {
		color: #fff;
	}

	.icona {
		font-size: 3rem;
		line-height: 1;
		margin-bottom: 12px;
	}

	h1 {
		font-size: clamp(2rem, 5vw, 3.2rem);
		line-height: 1.12;
	}

	.sottotitolo {
		font-size: 1.2rem;
		font-weight: 700;
		margin: 8px 0 14px;
	}

	.descrizione {
		max-width: 760px;
		opacity: 0.94;
	}

	.materia {
		margin-top: 16px;
		font-weight: 700;
		opacity: 0.92;
	}

	.foto-argomento {
		margin-bottom: 22px;
		background: var(--superficie);
		border: 1px solid var(--bordo);
		border-radius: var(--raggio);
		overflow: hidden;
		box-shadow: var(--ombra);
	}

	.foto-argomento img {
		display: block;
		width: 100%;
		max-height: 460px;
		object-fit: cover;
	}

	.foto-argomento figcaption {
		padding: 14px 20px;
		color: var(--testo-2);
		font-size: 0.92rem;
	}

	.fonte-foto {
		display: block;
		margin-top: 4px;
		font-size: 0.82rem;
	}

	.concetti {
		display: flex;
		gap: 8px;
		flex-wrap: wrap;
		list-style: none;
		margin-top: 22px;
	}

	.concetti .chip {
		background: rgba(255, 255, 255, 0.14);
		border-color: rgba(255, 255, 255, 0.35);
		color: #fff;
	}

	.impaginazione {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 300px;
		gap: 36px;
		padding-top: 52px;
		align-items: start;
	}

	.blocco-testo {
		background: var(--superficie);
		border: 1px solid var(--bordo);
		border-radius: var(--raggio);
		padding: 30px;
		margin-bottom: 22px;
		box-shadow: var(--ombra);
	}

	.blocco-testo h2 {
		color: var(--rosso);
		margin-bottom: 14px;
		font-size: 1.45rem;
	}

	.blocco-testo p {
		margin-bottom: 14px;
		color: var(--testo);
	}

	.blocco-testo p:last-child {
		margin-bottom: 0;
	}

	.riflessione {
		background: var(--superficie-2);
		border-left: 6px solid var(--blu);
		border-radius: var(--raggio);
		padding: 30px;
		margin-bottom: 22px;
	}

	.riflessione h2 {
		margin-bottom: 12px;
		font-size: 1.35rem;
	}

	.fonti {
		padding: 6px 30px;
		color: var(--testo-2);
	}

	.fonti h2 {
		font-size: 1.1rem;
		margin-bottom: 8px;
		color: var(--testo);
	}

	.fonti ul {
		padding-left: 20px;
	}

	aside {
		position: sticky;
		top: 96px;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	.scheda {
		background: var(--superficie);
		border: 1px solid var(--bordo);
		border-radius: var(--raggio);
		padding: 22px;
		box-shadow: var(--ombra);
	}

	.scheda h2 {
		font-size: 1rem;
		margin-bottom: 12px;
	}

	.scheda ul {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 8px;
		color: var(--testo-2);
		font-size: 0.95rem;
	}

	.altri a {
		text-decoration: none;
		font-weight: 600;
	}

	.altri a:hover {
		text-decoration: underline;
	}

	.materiale {
		display: block;
		padding: 11px 14px;
		border-radius: 12px;
		background: var(--superficie-2);
		border: 1px solid var(--bordo);
		text-decoration: none;
		font-weight: 700;
		margin-bottom: 10px;
	}

	.stampa {
		width: 100%;
	}

	.navigazione {
		display: flex;
		justify-content: space-between;
		gap: 14px;
		flex-wrap: wrap;
		margin-top: 44px;
	}

	@media (max-width: 900px) {
		.impaginazione {
			grid-template-columns: 1fr;
		}

		aside {
			position: static;
		}
	}
</style>
