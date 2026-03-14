import TodoWidget from "./widgets/todo"

const app = document.getElementById("app");
const todoWidgetContainer = document.createElement("div");
app!.appendChild(todoWidgetContainer);

const todoWidget = new TodoWidget()
todoWidget.mount(todoWidgetContainer)