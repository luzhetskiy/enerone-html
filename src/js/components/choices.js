import Choices from "choices.js"

window.choicesInstances = []

document.querySelectorAll('[data-choices]')?.forEach((element) => {

  const choice = new Choices(element, {
    allowHTML: true,
    searchEnabled: false,
    itemSelectText: null,
    shouldSort: false,
    loadingText: "Загрузка...",
    noResultsText: "Результаты не найдены",
    noChoicesText: "Нет вариантов для выбора",
  })

  window.choicesInstances.push({
    element,
    instance: choice
  })

  const inner = choice.containerInner.element;

  if (!inner.querySelector('.icon')) {
    inner.insertAdjacentHTML(
      'beforeend',
      `
        <span class="icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.5 5L8 11L14.5 5" stroke="currentColor"/>
          </svg>
        </span>
      `
    );
  }
})
