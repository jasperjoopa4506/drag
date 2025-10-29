const lists = document.querySelectorAll(".list");
const container = document.querySelector(".container");

lists.forEach(list => {
  list.addEventListener("dragstart", e => {
    list.classList.add('dragging');
  })

  list.addEventListener("dragend", e => {
    list.classList.remove('dragging');
  })
})

container.addEventListener("dragover", e => {
  e.preventDefault();
  const afterElement = getListAfterElement(container, e.clientY);
  
  const dragging = document.querySelector(".dragging");
  if (afterElement == null) container.appendChild(dragging);
  else container.insertBefore(dragging, afterElement);
})

function getListAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll(".list:not(.dragging)")];

  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset)
      return { offset: offset, element: child };
    else return closest;
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}