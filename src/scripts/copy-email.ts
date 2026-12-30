export function initCopyEmail(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-copy-email]');

  buttons.forEach((btn) => {
    let resetTimer: number | undefined;

    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email');
      if (!email) return;

      let copied = false;
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        // Fallback for restricted clipboard contexts
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      if (!copied) return;

      const tooltip = btn.querySelector<HTMLElement>('.copy-tooltip');
      if (!tooltip) return;

      tooltip.classList.add('is-visible');
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        tooltip.classList.remove('is-visible');
      }, 1800);
    });
  });
}
