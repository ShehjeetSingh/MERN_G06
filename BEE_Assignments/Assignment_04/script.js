const out = document.getElementById("out");
const log = (msg, cls = "") => {
  out.innerHTML += `<div class="${cls}">${msg}</div>`;
  console.log(msg);
};

// Step 1: check if the dish is available
function checkAvailability(dish, inStock) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (inStock) resolve(dish);
      else reject(`Sorry, ${dish} is out of stock.`);
    }, 1000);
  });
}

// Step 2: take payment
function makePayment(dish) {
  return new Promise(resolve => {
    setTimeout(() => resolve({ dish, orderId: "ORD" + Math.floor(Math.random() * 9000 + 1000) }), 1000);
  });
}

// Step 3: cook the food
function prepareFood(order) {
  return new Promise(resolve => setTimeout(() => resolve(order), 1500));
}

// Step 4: deliver
function deliver(order) {
  return new Promise(resolve => setTimeout(() => resolve(`Order ${order.orderId} (${order.dish}) delivered!`), 1000));
}

document.getElementById("orderBtn").addEventListener("click", () => {
  const dish = document.getElementById("dish").value;
  const inStock = document.getElementById("stock").value === "yes";
  out.innerHTML = "";
  log("Order placed. Checking availability...");

  checkAvailability(dish, inStock)
    .then(d => { log(`✔ ${d} is available. Processing payment...`); return makePayment(d); })
    .then(order => { log(`✔ Payment done. Order ID: ${order.orderId}. Preparing food...`); return prepareFood(order); })
    .then(order => { log("✔ Food is ready. Out for delivery..."); return deliver(order); })
    .then(msg => log("🎉 " + msg, "ok"))
    .catch(err => log("✘ " + err, "bad"))
    .finally(() => log("--- Order process finished ---"));
});
