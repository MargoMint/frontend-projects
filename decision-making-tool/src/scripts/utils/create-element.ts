export type ElementOptions = {
  classNames?: string[];
  textContent?: string;
  attributes?: Record<string, string>;
  events?: Record<string, EventListener>;
};

export default function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  options: ElementOptions = {},
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (options.classNames) {
    options.classNames.forEach((className) => element.classList.add(className));
  }
  if (options.textContent) {
    element.textContent = options.textContent;
  }
  if (options.attributes) {
    Object.entries(options.attributes).forEach(([key, value]) =>
      element.setAttribute(key, value),
    );
  }
  if (options.events) {
    Object.entries(options.events).forEach(([event, listener]) =>
      element.addEventListener(event, listener),
    );
  }
  return element;
}
