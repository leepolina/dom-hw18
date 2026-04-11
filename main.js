//1

// const categories = document.querySelectorAll("#categories .item");

// console.log(`In this list ${categories.length} such categories`);

// categories.forEach((category) => {
//   const title = category.querySelector("h2").textContent;
//   const items = category.querySelectorAll("li").length;

//   console.log(`Category: ${title}`);
//   console.log(`Quantity: ${items}`);
// });

//2
// const ingredients = [
//   "Картопля",
//   "Гриби",
//   "Часник",
//   "Помідори",
//   "Зелень",
//   "Приправи",
// ];

// const list = document.querySelector("#ingredients");

// const items = ingredients.map((item) => {
//   const li = document.createElement("li");
//   li.textContent = item;
//   return li;
// });

// list.append(...items);

//3

// const images = [
//   {
//     url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
//     alt: "White and Black Long Fur Cat",
//   },
//   {
//     url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
//     alt: "Orange and White Koi Fish Near Yellow Koi Fish",
//   },
//   {
//     url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
//     alt: "Group of Horses Running",
//   },
// ];

// const gallery = document.querySelector("#gallery");

// const markup = images
//   .map(
//     (image) => `
//     <li>
//       <img src="${image.url}" alt="${image.alt}">
//     </li>`,
//   )
//   .join("");

// gallery.insertAdjacentHTML("beforeend", markup);

//4

let counterValue = 0;

const valueEl = document.querySelector("#value");
const decrementBtn = document.querySelector("[data-action='decrement']");
const incrementBtn = document.querySelector("[data-action='increment']");

incrementBtn.addEventListener("click", () => {
  counterValue += 1;
  valueEl.textContent = counterValue;
});

decrementBtn.addEventListener("click", () => {
  counterValue -= 1;
  valueEl.textContent = counterValue;
});
