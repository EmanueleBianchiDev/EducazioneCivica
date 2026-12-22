<script>
	import { base } from '$app/paths';
	import { studente, anni } from '$lib/data/argomenti.js';
</script>

<svelte:head>
	<title>Studente — Educazione Civica</title>
	<meta
		name="description"
		content="Profilo di Emanuele Bianchi, studente di Informatica all'Istituto Agnelli di Torino."
	/>
</svelte:head>

<section class="contenitore blocco">
	<h1 class="sezione-titolo">Lo studente</h1>
	<p class="sezione-sottotitolo">Chi ha realizzato questo portfolio.</p>

	<div class="impaginazione">
		<div class="scheda profilo">
			<div class="iniziali" aria-hidden="true">EB</div>
			<h2>{studente.nome}</h2>
			<dl>
				<div>
					<dt>Scuola</dt>
					<dd>{studente.scuola}</dd>
				</div>
				<div>
					<dt>Città</dt>
					<dd>{studente.citta}</dd>
				</div>
				<div>
					<dt>Indirizzo</dt>
					<dd>{studente.indirizzo}</dd>
				</div>
				<div>
					<dt>Percorso</dt>
					<dd>Educazione Civica nel triennio (3°, 4° e 5° anno)</dd>
				</div>
			</dl>
			<div class="azioni">
				<a class="pulsante" href={studente.portfolio} target="_blank" rel="noreferrer">
					Il mio portfolio
				</a>
				<a class="pulsante secondario" href={studente.github} target="_blank" rel="noreferrer">
					GitHub
				</a>
			</div>
		</div>

		<div class="scheda">
			<h2>Presentazione</h2>
			<p>
				Sono uno studente di Informatica e questo sito è il risultato del mio percorso di
				Educazione Civica nel triennio. Ho scelto di realizzarlo con
				<strong>Svelte &amp; SvelteKit</strong>, le tecnologie studiate in TPSI, unendo così le
				competenze tecniche dell’indirizzo informatico ai temi affrontati in Educazione Civica.
			</p>
			<p>
				Il percorso è partito in terza dalla legalità, dalla lotta alla mafia e dal calcolatore
				di codice fiscale, è continuato in quarta con la violenza di genere, Saviano, il gioco
				d’azzardo e il proibizionismo, e prosegue ora in quinta, in vista dell’Esame di Stato.
			</p>
			<h3>Le tappe del percorso</h3>
			<ul class="tappe">
				{#each anni as anno (anno.slug)}
					<li>
						<a href="{base}/{anno.slug}/">
							<strong>{anno.numero} anno</strong> — {anno.tema}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="scheda mappa">
		<h2>La mia scuola</h2>
		<p>{studente.scuola}, {studente.citta}.</p>
		<iframe
			title="Mappa dell'Istituto Internazionale Edoardo Agnelli"
			src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2680.1290037513277!2d7.642668976080043!3d45.03218087107019!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47886d706fcb68d7%3A0x693e73eef90c3217!2sIstituto%20Internazionale%20Edoardo%20Agnelli!5e1!3m2!1sit!2sit"
			loading="lazy"
			referrerpolicy="no-referrer-when-downgrade"
			allowfullscreen
		></iframe>
	</div>
</section>

<style>
	.blocco {
		padding-top: 56px;
	}

	.impaginazione {
		display: grid;
		grid-template-columns: 360px minmax(0, 1fr);
		gap: 22px;
		align-items: start;
	}

	.scheda {
		background: var(--superficie);
		border: 1px solid var(--bordo);
		border-radius: var(--raggio);
		padding: 30px;
		box-shadow: var(--ombra);
	}

	.profilo {
		text-align: center;
		border-top: 6px solid var(--rosso);
	}

	.iniziali {
		width: 96px;
		height: 96px;
		margin: 0 auto 16px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--blu-scuro), var(--blu));
		color: #fff;
		font-size: 2rem;
		font-weight: 800;
	}

	dl {
		text-align: left;
		margin: 22px 0;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	dt {
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--rosso);
	}

	dd {
		font-weight: 600;
	}

	.azioni {
		display: flex;
		gap: 10px;
		justify-content: center;
		flex-wrap: wrap;
	}

	.scheda p {
		color: var(--testo-2);
		margin-bottom: 16px;
	}

	.scheda h3 {
		margin: 22px 0 10px;
	}

	.tappe {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.tappe a {
		display: block;
		padding: 13px 16px;
		border-radius: 12px;
		background: var(--superficie-2);
		border: 1px solid var(--bordo);
		text-decoration: none;
		color: var(--testo);
	}

	.tappe a:hover {
		border-color: var(--blu);
	}

	.mappa {
		margin-top: 22px;
	}

	.mappa iframe {
		width: 100%;
		height: 380px;
		border: 0;
		border-radius: 14px;
		margin-top: 8px;
	}

	@media (max-width: 860px) {
		.impaginazione {
			grid-template-columns: 1fr;
		}
	}
</style>
