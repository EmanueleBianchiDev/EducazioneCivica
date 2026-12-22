<script>
	import { studente } from '$lib/data/argomenti.js';
</script>

<svelte:head>
	<title>Contatti — Educazione Civica</title>
</svelte:head>

<section class="contenitore blocco">
	<h1 class="sezione-titolo">Contatti</h1>
	<p class="sezione-sottotitolo">Dove trovare {studente.nome} e gli altri suoi progetti.</p>

	<div class="griglia">
		<a class="scheda" href={studente.portfolio} target="_blank" rel="noreferrer">
			<span class="icona" aria-hidden="true">🌐</span>
			<h2>Portfolio personale</h2>
			<p>I progetti di programmazione e sviluppo web di Emanuele.</p>
			<span class="leggi">emanuelebianchidev.github.io/Portfolio →</span>
		</a>

		<a class="scheda" href={studente.github} target="_blank" rel="noreferrer">
			<span class="icona" aria-hidden="true">💻</span>
			<h2>GitHub</h2>
			<p>Il codice sorgente dei progetti, compreso questo sito in SvelteKit.</p>
			<span class="leggi">github.com/EmanueleBianchiDev →</span>
		</a>

		<div class="scheda">
			<span class="icona" aria-hidden="true">🏫</span>
			<h2>Scuola</h2>
			<p>{studente.scuola}<br />{studente.citta} — {studente.indirizzo}</p>
		</div>
	</div>
</section>

<style>
	.blocco {
		padding-top: 56px;
	}

	.griglia {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
		gap: 22px;
	}

	.scheda {
		background: var(--superficie);
		border: 1px solid var(--bordo);
		border-radius: var(--raggio);
		padding: 28px;
		box-shadow: var(--ombra);
		text-decoration: none;
		color: var(--testo);
		display: flex;
		flex-direction: column;
		gap: 8px;
		transition:
			transform 0.25s ease,
			border-color 0.25s ease;
	}

	a.scheda:hover {
		transform: translateY(-5px);
		border-color: var(--blu);
	}

	.icona {
		font-size: 2.2rem;
	}

	.scheda p {
		color: var(--testo-2);
		flex: 1;
	}

	.leggi {
		font-weight: 700;
		color: var(--blu);
		word-break: break-all;
	}
</style>
