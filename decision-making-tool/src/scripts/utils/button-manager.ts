export function disableButtons(elements: (HTMLButtonElement | HTMLInputElement)[]): void {
  elements.forEach(element => {
    element.disabled = true;
    element.classList.add('disabled');
  });
}

export function enableButtons(elements: (HTMLButtonElement | HTMLInputElement)[]): void {
  elements.forEach(element => {
    element.disabled = false;
    element.classList.remove('disabled');
  });
}