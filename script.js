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

//menuBtn.addEventListener("click", () => {
//  menu.classList.toggle("open");
//});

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


const total = 70;
const isMember = true;
const hasCoupon = false;
const hour = 14;
//const hour = 20;

console.log({total, isMember, hasCoupon, hour });

console.log("total >= 50:", total >= 50);
console.log("total === 50:", total === 50);
console.log("total !== 50:", total !== 50);
console.log("total > 100:", total > 100);
console.log("total < 100:", total < 100);
console.log("total <= 70:", total <= 70);
console.log('5 === "5":', 5 === "5");
console.log('5 == "5":', 5 == "5");
// === ამოწმებს როგორც მნიშვნელობას, ისე ტიპს (strict equality),
//ხოლო == ჯერ აკეთებს ტიპების გარდაქმნას და მერე ადარებს (loose equality).
//მაგალითად: 5 === "5" არის false, ხოლო9 5 == "5" არის true.

const isWorkingHours = hour >= 18 && hour < 22;
const hasDiscountEligibility = isMember || hasCoupon;
const isClosed = !isWorkingHours;

console.log("isWorkingHours:", isWorkingHours);
console.log("hasDiscountEligibility:", hasDiscountEligibility);
console.log("დაკეტილია:", isClosed);

let discount = 0;
if (total >= 150) {
  discount= 15;
} else if (total >= 100) {
  discount= 10;
} else if (total >= 50) {
  discount = 5;
}

const delivery = total >= 50 ? 0 : 5;
console.log("discount:", discount, "delivery:", delivery);

//გადამოწმების შედეგები (total: 50, 100, 150; hour: 10, 22):
//total = 50->5%, 100->10%, 150->15% (delivery: 0); hour: 10, 22->დაკეტილია


//boolean------

const itemsCount = 2;
const isBlocked = false;
const isOpen = hour >= 18 && hour < 22;
const hasItems = itemsCount > 0;
const canOrder = isOpen && hasItems && !isBlocked;

console.log({ isOpen, isMember, hasItems, canOrder });


console.log("canOrder:", canOrder);


const badge = document.querySelector(".status");
if (badge) {
  badge.classList.remove("open", "closed");
  if (isOpen) {
    badge.textContent = "ღიაა";
    badge.classList.add("open");
  } else {
    badge.textContent = "დაკეტილია";
    badge.classList.add("closed");
  }
}


let isMenuOpen = false;

if (typeof menuBtn !== "undefined" && typeof menu !== "undefined" && menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;
    menu.classList.toggle("open", isMenuOpen);
    menuBtn.setAttribute("aria-expanded", String(isMenuOpen));
  });
}
//წინა დავალებაში უკვე იხსნებოდა toggle("open")-ით, 
//შესაბამისად მოხდა 78-80 ხაზების დაკომენტარება რომ კონფლიქტი არ მოხდეს


//შეკევთის ფორმა---------

const orderForm = document.querySelector("#order-form");
const orderNameInput = document.querySelector("#order-name");
const orderQtyInput = document.querySelector("#order-qty");
const orderMessage = document.querySelector(".order-section .message");

if (orderForm && orderNameInput && orderQtyInput && orderMessage) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const customerName = orderNameInput.value.trim();
    const qty = Number(orderQtyInput.value);
    //guard clause-ები რიგის მიხედვით:
    if (customerName === "") {
      orderMessage.textContent = "შეიყვანე სახელი";
      return;
    }

    if (Number.isNaN(qty) || qty < 1) {
      orderMessage.textContent = "მინიმუმ 1 ერთეული";
      return;
    }

    if (qty > 10) {
      orderMessage.textContent = "მაქსიმუმ 10 ერთეული";
      return;
    }
     
    if (!isOpen) {
      orderMessage.textContent = "მაღაზია დაკეტილია";
      return;
    }

    //ფასდაკლება (else if) და მიტანა (ternary):
    const unitPrice = 12;
    const subtotal = qty * unitPrice;

    let discountRate = 0;
    if (subtotal >= 150) {
      discountRate = 0.15;
    } else if (subtotal >= 100) {
      discountRate = 0.1;
    } else if (subtotal >= 50) {
      discountRate = 0.05;
    }

    const discountedTotal = subtotal * (1 - discountRate);
    const deliveryFee = discountedTotal >= 50 ? 0 : 5;
    const finalTotal = discountedTotal + deliveryFee;

    orderMessage.textContent = `${customerName}, სულ: ${finalTotal} \u20BE (მიტანა: ${deliveryFee} \u20BE)`;
  })
}
//guard clause სჯობს ჩადგმულ if/else-ს: შეცდომები ადრევე ჩერდება (return)
//და ვალიდური შეკვეთის ლოიგიკა მარჯვნივ არ "მიცურავს".