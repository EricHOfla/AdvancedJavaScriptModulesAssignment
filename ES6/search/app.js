// app.js

import { searchById, searchByName, filterByAge } from "./search.js";

console.log(`Result (ID 1):`, searchById(1));
console.log(`Result (ID 10):`, searchById(10));

console.log(`Search name (joLiVeT):`, searchByName("joLiVeT"));
console.log(`Search name (unknown):`, searchByName("xxxx"));

console.log(
  `Students aged 21 and above:`,
  filterByAge(21)
);
