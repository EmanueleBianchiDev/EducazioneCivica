<script>
	import '../app.css';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import { anni, studente } from '$lib/data/argomenti.js';

	let { children } = $props();

	let tema = $state('light');
	let menuAperto = $state(false);

	onMount(() => {
		const salvato = localStorage.getItem('tema');
		if (salvato === 'dark' || salvato === 'light') {
			tema = salvato;
		} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
			tema = 'dark';
		}
		document.documentElement.dataset.theme = tema;
	});

	function cambiaTema() {
		tema = tema === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = tema;
		localStorage.setItem('tema', tema);
	}

	const percorso = $derived(page.url.pathname.replace(base, '') || '/');
	const attivo = (href) => (href === '/' ? percorso === '/' : percorso.startsWith(href));
</script>

<header class="sito">
	<div class="contenitore barra">
		<a class="logo" href="{base}/">
			<span class="marchio" aria-hidden="true">EC</span>
			<span>
				<strong>Educazione Civica</strong>
				<small>Portfolio di {studente.nome}</small>
			</span>
		</a>

		<button
			class="hamburger"
			aria-label="Apri o chiudi il menu"
			aria-expanded={menuAperto}
			onclick={() => (menuAperto = !menuAperto)}
		>
			☰
		</button>

		<nav class={{ aperto: menuAperto }}>
			<a href="{base}/" class={{ attivo: attivo('/') }}>Home</a>
			{#each anni as anno (anno.slug)}
				<a href="{base}/{anno.slug}/" class={{ attivo: attivo('/' + anno.slug + '/') }}>
					{anno.numero} anno
				</a>
			{/each}
			<a href="{base}/studente/" class={{ attivo: attivo('/studente/') }}>Studente</a>
			<a href="{base}/contatti/" class={{ attivo: attivo('/contatti/') }}>Contatti</a>
			<button class="tema" onclick={cambiaTema} aria-label="Cambia tema chiaro o scuro">
				{tema === 'dark' ? '☀️ Chiaro' : '🌙 Scuro'}
			</button>
		</nav>
	</div>
</header>

<main>
	{@render children()}
</main>

<footer class="sito">
	<div class="contenitore">
		<p><strong>Portfolio di Educazione Civica</strong> — {studente.nome}</p>
		<p>{studente.scuola} · {studente.citta}</p>
		<p class="nota">Progetto realizzato con Svelte &amp; SvelteKit per il percorso del triennio.</p>
	</div>
</footer>

<style>
	header.sito {
		position: sticky;
		top: 0;
		z-index: 50;
		background: color-mix(in srgb, var(--superficie) 88%, transparent);
		backdrop-filter: blur(12px);
		border-bottom: 3px solid var(--rosso);
	}

	.barra {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding-top: 12px;
		padding-bottom: 12px;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: 12px;
		text-decoration: none;
		color: var(--testo);
	}

	.logo strong {
		display: block;
		line-height: 1.15;
	}

	.logo small {
		color: var(--testo-2);
	}

	.marchio {
		display: grid;
		place-items: center;
		width: 46px;
		height: 46px;
		border-radius: 12px;
		background: linear-gradient(135deg, var(--blu-scuro), var(--blu));
		color: #fff;
		font-weight: 800;
		border-top: 5px solid var(--rosso);
	}

	nav {
		display: flex;
		align-items: center;
		gap: 6px;
		flex-wrap: wrap;
	}

	nav a {
		padding: 8px 14px;
		border-radius: 999px;
		text-decoration: none;
		font-weight: 600;
		color: var(--testo);
	}

	nav a:hover {
		background: var(--superficie-2);
	}

	nav a.attivo {
		background: var(--blu);
		color: #fff;
	}

	.tema {
		padding: 8px 14px;
		border-radius: 999px;
		border: 1px solid var(--bordo);
		background: var(--superficie-2);
		color: var(--testo);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.hamburger {
		display: none;
		border: 1px solid var(--bordo);
		background: var(--superficie-2);
		color: var(--testo);
		border-radius: 10px;
		padding: 8px 14px;
		font-size: 1.1rem;
		cursor: pointer;
	}

	main {
		min-height: 70vh;
	}

	footer.sito {
		margin-top: 70px;
		background: var(--blu-scuro);
		color: #dbe7f3;
		padding: 36px 0;
		text-align: center;
	}

	footer .nota {
		margin-top: 8px;
		font-size: 0.9rem;
		opacity: 0.8;
	}

	@media (max-width: 820px) {
		.hamburger {
			display: block;
		}

		nav {
			display: none;
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			flex-direction: column;
			align-items: stretch;
			background: var(--superficie);
			border-bottom: 1px solid var(--bordo);
			padding: 14px 20px 20px;
		}

		nav.aperto {
			display: flex;
		}

		nav a,
		.tema {
			text-align: left;
		}
	}
</style>
