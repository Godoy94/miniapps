export function press(root: ParentNode, name: string): void {
  const button = [...root.querySelectorAll('button')].find((element) => {
    const label = element.getAttribute('aria-label') ?? element.textContent?.trim() ?? '';
    return label === name;
  });
  if (!button) {
    throw new Error(`Botão não encontrado: ${name}`);
  }
  button.click();
}

export function typeKeys(keys: string): void {
  for (const key of keys) {
    window.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  }
}

export function text(root: ParentNode, selector: string): string {
  return root.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}
