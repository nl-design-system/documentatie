class MyCopyButton extends HTMLElement {
  #button: HTMLButtonElement | null = null;

  connectedCallback() {
    if (!('clipboard' in navigator)) return;
    this.setAttribute('can-copy', 'true');

    this.#button = this.querySelector('button');
    this.#button?.addEventListener('click', this.copyToClipboard);
  }

  disconnectedCallback() {
    this.#button?.removeEventListener('click', this.copyToClipboard);
  }

  copyToClipboard = async () => {
    const template: HTMLTemplateElement | null = this.querySelector('template');

    const content = template?.content.textContent;
    if (!content) return;

    try {
      await navigator.clipboard.writeText(content);
    } catch (e) {
      console.error(e);
    }
  };
}

customElements.define('ma-copy-button', MyCopyButton);
