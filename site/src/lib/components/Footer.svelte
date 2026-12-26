<script>
  // Links to the parent site (project page and privacy policy). Plain <a href> so crawlers follow them.
  import { t, PARENT_SITE } from '$lib/strings.js';
  import { consent } from '$lib/consent.svelte.js';
  let { cookies = false } = $props(); // only when analytics is configured
</script>

<footer class="footer">
  <nav aria-label="Rodapé">
    <a href="{PARENT_SITE}/biblia/">{t.footerAbout}</a>
    <span aria-hidden="true">·</span>
    <a href="{PARENT_SITE}/privacidade/">{t.footerPrivacy}</a>
    {#if cookies}
      <span aria-hidden="true">·</span>
      <button onclick={() => (consent.open = true)}>{t.cookies}</button>
    {/if}
  </nav>
  <p><a href="{PARENT_SITE}/">{t.footerBy}</a></p>
</footer>

<style>
  .footer { max-width: 560px; margin: 0 auto; padding: 8px 20px calc(28px + var(--player-h) + env(safe-area-inset-bottom)); text-align: center; font-size: 13px; color: var(--muted); }
  nav { display: flex; justify-content: center; gap: 10px; }
  a, button { color: var(--rose); }
  button { font-size: inherit; padding: 0; }
  p { margin: 8px 0 0; font-size: 12px; }
  p a { color: var(--muted); letter-spacing: .08em; }
</style>
