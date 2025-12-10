import { addTask, removeTask, listTasks } from "./todo.js";

addTask("Study JavaScript");
addTask("Do Assignment");
addTask("Review ES6");

removeTask("Do Assignment");

console.log(listTasks());
