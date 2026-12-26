<script>
  // Cookie notice. Sits above the mini player, so listening is never blocked.
  import { t, PARENT_SITE } from '$lib/strings.js';
  import { consent, saveChoice } from '$lib/consent.svelte.js';
  import { acceptAnalytics, declineAnalytics } from '$lib/analytics.js';

  function answer(value) {
    saveChoice(value);
    if (value === 'sim') acceptAnalytics();
    else declineAnalytics();
  }
</script>

{#if consent.open}
  <section class="consent" aria-label={t.cookies}>
    <p>{t.cookiesText} <a href="{PARENT_SITE}/privacidade/">{t.cookiesPolicy}</a></p>
    <div>
      <button onclick={() => answer('nao')}>{t.cookiesDecline}</button>
      <button onclick={() => answer('sim')}>{t.cookiesAccept}</button>
    </div>
  </section>
{/if}

<style>
  .consent { position: fixed; z-index: 30; left: 12px; right: 12px; bottom: calc(12px + var(--player-h) + env(safe-area-inset-bottom)); max-width: 536px; margin: 0 auto; background: var(--card); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius); padding: 14px 16px; box-shadow: 0 10px 24px rgba(90, 50, 40, .28); font-size: 15px; line-height: 1.45; }
  p { margin: 0 0 10px; }
  a { color: var(--rose); text-decoration: underline; }
  div { display: flex; gap: 8px; }
  button { flex: 1; min-height: 44px; border: 2px solid var(--rose); border-radius: 999px; color: var(--rose); font-weight: 600; }
</style>
