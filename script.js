console.log("Hello, JS!");

const storeName = "TechPulse";
let featuredProductsCount = 4;
//const-ით გამოცხადებულ ცვლადს ახალ მნიშვნელობას ვერ გადავაწერთ (გამოიწვევს TypeError-ს),
//რადგან const ბლოკის ფარგლებში იცავს ცვლადის მინიჭებას/მითითებას;
//ხოლო let-ით შექმნილი ცვლადის განახლება შესაძლებელია.

const introText = `მაღაზია ${storeName} გთავაზობთ ${featuredProductsCount} პოპულარულ გაჯეტს.`;

console.log(introText);
console.log(storeName.length, storeName.toUpperCase());

const hasEnoughProducts = featuredProductsCount === 4;
const isCatalogEmpty = !hasEnoughProducts;

console.log(hasEnoughProducts, isCatalogEmpty);
console.log(typeof hasEnoughProducts);

const headerEl = document.getElementById("main-header");
const firstCard = document.querySelector(".product-card");
const allCards = document.querySelectorAll(".product-card");

console.log(headerEl);
console.log(firstCard);
console.log(allCards.length);

const missing = document.querySelector(".nothing");
if (missing) {
  missing.textContent = "OK";
}
//if (missing) შემოწმების გარეშე 'missing.textContent = ...' გამოიწვევდა შეცდომას (TypeError),
//რადგან querySelector-მა ვერ იპოვა ელემენტი და დააბრუნა null, ხოლო null-ს textContent თვისება არ აქვს.

const pageHeading = document.querySelector("h1, h2");
if (pageHeading) {
  pageHeading.textContent = "TechPulse - პოპულარული გაჯეტები";
}

const promoTarget = document.querySelector(".badge, .hero p, p");
if (promoTarget) {
  promoTarget.innerHTML = "<b>ახალი კოლექცია<b> - სწრაფი მიწოდება";
}
//innerHTML არჩეულ ელემენტებში არსებულ შიგთავსს HTML-ად (ტეგებად) აანალიზებს და ცვლის,
//ხოლო textContent ყველაფერს უბრალო ტექსტად აღიქვამს და ტეგებს სიმბოლოებად ბეჭდავს.
//მომხმარებლის ტექსტს innerHTML-ში პირდაპირ არ ვსვამთ:
//უცხო პირს შეუძლია ჩასვას <script> ტეგით მავნე კოდი, რომელიც სხვა მომხმარებლების ბრაუზერში შესრულდება.

if (firstCard) {
  firstCard.classList.add("active");
  firstCard.classList.add("featured");
  firstCard.classList.remove("featured");
  firstCard.classList.toggle("active");

  console.log("has active:", firstCard.classList.contains("active"));
  console.log("has featured:", firstCard.classList.contains("featured"));
}

const navLink = document.querySelector("a");
if (navLink) {
  navLink.setAttribute("href", "https://github.com");
}

const actionBtn = document.querySelector(".anim-btn");
if (actionBtn) {
  actionBtn.setAttribute("disabled", "");
}

//defer ატრიბუტი აიძულებს ბრაუზერს, რომ script.js პარალელურად გადმოწეროს HTML-ის წაკითხვის/დამუშავებისას,
//მაგრამ შეასრულოს მხოლოდ მას შემდეგ, რაც მთლიან HTML დოკუმენტი (DOM ელემენტები) ჩაიტვირთება.
//ამიტომ კოდი უშეცდომოდ პოულობს ელემენტებს მაშინაც კი, როცა <script> <head>-შია.
//defer-ის გარეშე <head>-ში ჩასმული სკრიპტი გაეშვებოდა მანამ, სანამ ქვედა ელემენტები შეიქმნებოდა,
//რაც გამოიწვევდა null-ს და შეცდომას (TypeError), თუ ელემენტზე მივმართავდით.

const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("open");
});

const search = document.querySelector("#search-input");
const output = document.querySelector("#search-output");

search.addEventListener("input", (event) => {
  output.textContent = event.target.value;
});

firstCard.addEventListener("click", (event) => {
  firstCard.classList.toggle("active");
  console.log(event.target);
});

//1. click (მენიუს ღილაკზე) - მენიუს გახსნა/დახურვისთვის (.open კლასის გადასართავად)
//2. input (ძიების ველზე) - აკრეფილი ტექსტის გვერდზე გამოსატანად (event.target.value)
//3. click (ბარათზე) - ბარათის გამოსაყოფად (classList) და console-ში event.target-ის დასაბეჭდად
