document.addEventListener("DOMContentLoaded", function () {

const form = document.getElementById("orderForm");

// ====== GET ALL TOTAL ELEMENTS ======
const totalPriceEl = document.getElementById("totalPrice");
const totalCaloriesEl = document.getElementById("totalCalories");
const totalProteinEl = document.getElementById("totalProtein");
const totalCarbsEl = document.getElementById("totalCarbs");
const totalFatEl = document.getElementById("totalFat");

// Hidden inputs (Formspree)
const inputPrice = document.getElementById("totalPriceInput");
const inputCalories = document.getElementById("totalCaloriesInput");
const inputProtein = document.getElementById("totalProteinInput");
const inputCarbs = document.getElementById("totalCarbsInput");
const inputFat = document.getElementById("totalFatInput");

// ====== ALL CHECKBOXES ======
const checkboxes = document.querySelectorAll('input[type="checkbox"]');

// ====== ENABLE QUANTITY WHEN SELECTED ======
checkboxes.forEach(cb => {
  const qty = cb.parentElement.querySelector(".quantity");

  cb.addEventListener("change", function () {
    if (cb.checked) {
      qty.disabled = false;
    } else {
      qty.disabled = true;
      qty.value = 1;
    }
    calculateAll();
  });

  qty.addEventListener("input", calculateAll);
});

// ====== CALCULATE FUNCTION ======
function calculateAll() {

let totalPrice = 0;
let totalCalories = 0;
let totalProtein = 0;
let totalCarbs = 0;
let totalFat = 0;

// ===== LOOP ALL MEALS =====
document.querySelectorAll(".meal").forEach(meal => {

let mealPrice = 0;
let mealCal = 0;
let mealP = 0;
let mealC = 0;
let mealF = 0;

// section elements
const priceDisplay = meal.querySelector(".price-display");
const calDisplay = meal.querySelector(".calories-display");
const pDisplay = meal.querySelector(".protein-display");
const cDisplay = meal.querySelector(".carbs-display");
const fDisplay = meal.querySelector(".fat-display");

meal.querySelectorAll("input[type='checkbox']").forEach(cb => {

if (cb.checked) {

const qty = cb.parentElement.querySelector(".quantity").value;

const price = Number(cb.dataset.price);
const cal = Number(cb.dataset.calories);
const p = Number(cb.dataset.protein);
const c = Number(cb.dataset.carbs);
const f = Number(cb.dataset.fat);

mealPrice += price * qty;
mealCal += cal * qty;
mealP += p * qty;
mealC += c * qty;
mealF += f * qty;

}

});

// update meal section
if (priceDisplay) priceDisplay.innerText = "Price: " + mealPrice + " DH";
if (calDisplay) calDisplay.innerText = "Calories: " + mealCal;
if (pDisplay) pDisplay.innerText = "P: " + mealP;
if (cDisplay) cDisplay.innerText = "C: " + mealC;
if (fDisplay) fDisplay.innerText = "F: " + mealF;

// add to total
totalPrice += mealPrice;
totalCalories += mealCal;
totalProtein += mealP;
totalCarbs += mealC;
totalFat += mealF;

});

// ===== UPDATE TOTAL UI =====
totalPriceEl.innerText = "Price: " + totalPrice + " DH";
totalCaloriesEl.innerText = "Calories: " + totalCalories;
totalProteinEl.innerText = "P: " + totalProtein;
totalCarbsEl.innerText = "C: " + totalCarbs;
totalFatEl.innerText = "F: " + totalFat;

// ===== UPDATE FORMSPREE INPUTS =====
inputPrice.value = totalPrice;
inputCalories.value = totalCalories;
inputProtein.value = totalProtein;
inputCarbs.value = totalCarbs;
inputFat.value = totalFat;

}

// initial run
calculateAll();

// ===== BEFORE SUBMIT =====
form.addEventListener("submit", function () {
calculateAll();
});

});