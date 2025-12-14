document.addEventListener("DOMContentLoaded", () => {

const addCarForm = document.getElementById("addCarForm");

addCarForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("carName").value;
  const price = document.getElementById("carPrice").value;
  const image = document.getElementById("carImage").value;

  const carDiv = document.createElement("div");
  carDiv.className = "car";
  carDiv.innerHTML = `
    <img src="${image}" />
    <h2>${name}</h2>
    <p>${price}</p>
    <button>Contact Seller</button>
  `;

  document.querySelector(".cars").appendChild(carDiv);

  addCarForm.reset();
});


const cars = [
  {
    name: "Toyota Corolla",
    price: "$9,500",
    image: "./images/ToyotaCorolla.jpg"
  },
  {
    name: "Honda Civic", 
    price: "$11,200",
    image: "./images/HondaCivic.jpg"
  },
  {
    name: "Ford Mustang",
    price: "$18,000",
    image: "./images/FordMustang.jpg"
  }
];

const carsContainer = document.querySelector(".cars");

cars.forEach(car => {
  const carDiv = document.createElement("div");
  carDiv.className = "car";

  carDiv.innerHTML = `
    <img src="${car.image}" />
    <h2>${car.name}</h2>
    <p>${car.price}</p>
    <button onclick="window.location.href='mailto:seller@example.com?subject=${encodeURIComponent(car.name)}'">
  Contact Seller
</button>
  `;

  carsContainer.appendChild(carDiv);
});


const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  document.querySelectorAll(".car").forEach(car => {
    const name = car.querySelector("h2").textContent.toLowerCase();
    car.style.display = name.includes(value) ? "block" : "none";
  });
});
});
