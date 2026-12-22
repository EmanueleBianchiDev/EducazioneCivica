<script>
	import { base } from '$app/paths';
	import { anni, studente, tuttiGliArgomenti } from '$lib/data/argomenti.js';
	import ArgomentoCard from '$lib/components/ArgomentoCard.svelte';

	let ricerca = $state('');
	let filtroAnno = $state('tutti');

	const risultati = $derived(
		tuttiGliArgomenti.filter(({ anno, argomento }) => {
			const testo = `${argomento.titolo} ${argomento.sottotitolo} ${argomento.concetti.join(' ')}`
				.toLowerCase()
				.normalize('NFD')
				.replace(/[\u0300-\u036f]/g, '');
			const query = ricerca
				.toLowerCase()
				.normalize('NFD')
				.replace(/[\u0300-\u036f]/g, '')
				.trim();
			return (filtroAnno === 'tutti' || anno.slug === filtroAnno) && testo.includes(query);
		})
	);
</script>

<svelte:head>
	<title>Educazione Civica — Portfolio di {studente.nome}</title>
</svelte:head>

<section class="hero">
	<div class="contenitore">
		<p class="occhiello">Istituto Agnelli · Torino · Triennio</p>
		<h1>Il mio percorso di<br />Educazione Civica</h1>
		<p class="introduzione">
			Mi chiamo <strong>{studente.nome}</strong> e sono uno studente dell’Istituto Tecnico,
			indirizzo informatico, dell’Istituto Agnelli di Torino. Ora sono in quinta e in questo sito
			raccolgo le attività svolte in Educazione Civica durante il triennio: dalla legalità e la
			lotta alla mafia, ai diritti delle persone e alle nuove dipendenze.
		</p>
		<div class="azioni">
			<a class="pulsante" href="#percorso">Scopri il percorso</a>
			<a class="pulsante secondario" href="{base}/studente/">Chi sono</a>
		</div>
		<ul class="numeri">
			<li><strong>3</strong><span>anni di percorso</span></li>
			<li><strong>{tuttiGliArgomenti.length}</strong><span>argomenti trattati</span></li>
			<li><strong>5°</strong><span>anno in corso</span></li>
		</ul>
	</div>
</section>

<section id="percorso" class="contenitore blocco">
	<h2 class="sezione-titolo">Il percorso, anno per anno</h2>
	<p class="sezione-sottotitolo">
		Ogni anno ha affrontato un tema diverso, ma il filo conduttore è sempre lo stesso: diventare
		cittadini consapevoli, in vista anche dell’Esame di Stato.
	</p>

	<div class="timeline">
		{#each anni as anno (anno.slug)}
			<article class="anno-card">
				<span class="numero">{anno.numero}</span>
				<h3>{anno.titolo}</h3>
				<p class="tema">{anno.tema}</p>
				<p>{anno.descrizione}</p>
				<ul>
					{#if anno.argomenti.length === 0}
						<li class="in-corso-nota">🚧 Argomenti in arrivo durante l’anno</li>
					{/if}
					{#each anno.argomenti as argomento (argomento.slug)}
						<li>
							<a href="{base}/{anno.slug}/{argomento.slug}/">
								{argomento.icona} {argomento.titolo}
							</a>
						</li>
					{/each}
				</ul>
				<a class="pulsante secondario" href="{base}/{anno.slug}/">Vai al {anno.numero} anno</a>
			</article>
		{/each}
	</div>
</section>

<section class="contenitore blocco">
	<h2 class="sezione-titolo">Tutti gli argomenti</h2>
	<p class="sezione-sottotitolo">Cerca un argomento o filtra per anno scolastico.</p>

	<div class="strumenti nascondi-stampa">
		<input
			type="search"
			placeholder="Cerca: mafia, Costituzione, diritti…"
			bind:value={ricerca}
			aria-label="Cerca un argomento"
		/>
		<div class="filtri" role="group" aria-label="Filtra per anno">
			<button class={{ attivo: filtroAnno === 'tutti' }} onclick={() => (filtroAnno = 'tutti')}>
				Tutti
			</button>
			{#each anni as anno (anno.slug)}
				<button class={{ attivo: filtroAnno === anno.slug }} onclick={() => (filtroAnno = anno.slug)}>
					{anno.numero} anno
				</button>
			{/each}
		</div>
	</div>

	{#if risultati.length > 0}
		<div class="griglia">
			{#each risultati as { anno, argomento } (argomento.slug)}
				<ArgomentoCard {anno} {argomento} />
			{/each}
		</div>
	{:else}
		<p class="vuoto">Nessun argomento trovato per “{ricerca}”. Prova con un’altra parola.</p>
	{/if}
</section>

<section class="contenitore blocco">
	<div class="riflessione-finale">
		<h2>Che cosa mi porto a casa</h2>
		<p>
			Questo progetto non è solo una raccolta di materiali, ma una riflessione sul mio percorso di
			crescita personale e formativa. Dalla terza alla quinta ho capito che l’Educazione Civica
			non è una materia come le altre: riguarda il modo in cui viviamo insieme agli altri,
			rispettiamo le regole, difendiamo i diritti e partecipiamo alla vita della comunità,
			anche online.
		</p>
	</div>
</section>

<style>
	.hero {
		background:
			radial-gradient(circle at 85% 10%, rgba(179, 0, 27, 0.35), transparent 45%),
			linear-gradient(135deg, var(--blu-scuro), var(--blu));
		color: #fff;
		padding: 76px 0 64px;
	}

	.occhiello {
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		font-size: 0.82rem;
		opacity: 0.85;
		margin-bottom: 14px;
	}

	h1 {
		font-size: clamp(2.3rem, 6vw, 3.9rem);
		line-height: 1.08;
		margin-bottom: 20px;
	}

	.introduzione {
		max-width: 740px;
		font-size: 1.1rem;
		opacity: 0.95;
	}

	.azioni {
		display: flex;
		gap: 12px;
		flex-wrap: wrap;
		margin: 30px 0 40px;
	}

	.hero .pulsante.secondario {
		background: rgba(255, 255, 255, 0.14);
		color: #fff;
		border-color: rgba(255, 255, 255, 0.4);
	}

	.numeri {
		display: flex;
		gap: 18px;
		flex-wrap: wrap;
		list-style: none;
	}

	.numeri li {
		background: rgba(255, 255, 255, 0.12);
		border: 1px solid rgba(255, 255, 255, 0.25);
		border-radius: 16px;
		padding: 14px 22px;
		display: flex;
		flex-direction: column;
	}

	.numeri strong {
		font-size: 1.7rem;
		line-height: 1.1;
	}

	.numeri span {
		font-size: 0.85rem;
		opacity: 0.85;
	}

	.blocco {
		padding-top: 64px;
	}

	.timeline {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
		gap: 22px;
	}

	.anno-card {
		position: relative;
		background: var(--superficie);
		border: 1px solid var(--bordo);
		border-top: 6px solid var(--blu);
		border-radius: var(--raggio);
		padding: 28px;
		box-shadow: var(--ombra);
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.anno-card:nth-child(2) {
		border-top-color: var(--rosso);
	}

	.numero {
		font-size: 2.6rem;
		font-weight: 800;
		color: var(--blu);
		line-height: 1;
	}

	.anno-card:nth-child(2) .numero {
		color: var(--rosso);
	}

	.tema {
		font-weight: 700;
	}

	.anno-card p {
		color: var(--testo-2);
	}

	.anno-card ul {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin: 8px 0 16px;
		flex: 1;
	}

	.anno-card ul a {
		text-decoration: none;
		font-weight: 600;
	}

	.anno-card ul a:hover {
		text-decoration: underline;
	}

	.anno-card .pulsante {
		align-self: flex-start;
	}

	.strumenti {
		display: flex;
		gap: 14px;
		flex-wrap: wrap;
		align-items: center;
		margin-bottom: 26px;
	}

	input[type='search'] {
		flex: 1 1 280px;
		padding: 13px 18px;
		border-radius: 999px;
		border: 1px solid var(--bordo);
		background: var(--superficie);
		color: var(--testo);
		font: inherit;
	}

	.filtri {
		display: flex;
		gap: 8px;
		flex-wrap: wrap;
	}

	.filtri button {
		padding: 11px 18px;
		border-radius: 999px;
		border: 1px solid var(--bordo);
		background: var(--superficie);
		color: var(--testo);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.filtri button.attivo {
		background: var(--rosso);
		border-color: var(--rosso);
		color: #fff;
	}

	.griglia {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 22px;
	}

	.vuoto {
		background: var(--superficie);
		border: 1px dashed var(--bordo);
		border-radius: var(--raggio);
		padding: 28px;
		text-align: center;
		color: var(--testo-2);
	}

	.riflessione-finale {
		background: var(--superficie);
		border-left: 6px solid var(--rosso);
		border-radius: var(--raggio);
		padding: 34px;
		box-shadow: var(--ombra);
	}

	.riflessione-finale h2 {
		margin-bottom: 12px;
	}

	.riflessione-finale p {
		color: var(--testo-2);
		max-width: 820px;
	}
</style>
