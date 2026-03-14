class TodoWidget {
  #targetElement;

  #rootElement;

  #listElement;

  #footerElement;
  #inputElement;
  #addButtonElement;

  mount(targetElement) {
    this.#targetElement = targetElement;
    this.#rootElement = document.createElement("div");

    targetElement.appendChild(this.#rootElement);

    this.#footerElement = document.createElement("form");
    this.#rootElement.appendChild(this.#footerElement);

    this.#inputElement = document.createElement("textarea");
    this.#footerElement.appendChild(this.#inputElement);

    this.#addButtonElement = document.createElement("button");
    this.#addButtonElement.textContent = "Add";
    this.#addButtonElement.addEventListener("click", (event) => {
      event.preventDefault();

      const itemText = this.#inputElement.value;
      this.addItem(itemText);
    });
    this.#footerElement.appendChild(this.#addButtonElement);

    this.#listElement = document.createElement("ul");
    this.#rootElement.appendChild(this.#listElement);
  }

  addItem(itemText) {
    if (!itemText) {
      console.warn("cannot add empty item");
      return;
    }

    const itemElement = document.createElement("li");
    itemElement.textContent = itemText;

    this.#listElement.appendChild(itemElement);
  }
}
