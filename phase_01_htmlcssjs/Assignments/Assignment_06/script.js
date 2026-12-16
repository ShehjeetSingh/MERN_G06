const BASE = "https://fakestoreapi.com/products";
const out = document.getElementById("out");
const val = id => document.getElementById(id).value;

function show(label, data) {
  out.textContent = label + "\n\n" + JSON.stringify(data, null, 2);
  console.log(label, data);
}

// one helper used by every request
async function request(method, url, body) {
  out.textContent = `${method} ${url} ...`;
  try {
    const options = { method, headers: { "Content-Type": "application/json" } };
    if (body) options.body = JSON.stringify(body);

    const res = await fetch(url, options);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    show(`${method} success (status ${res.status})`, data);
  } catch (err) {
    out.innerHTML = `<span class="bad">${method} failed: ${err.message}</span>`;
  }
}

// GET - read all products (showing only first 5 to keep it short)
document.getElementById("getBtn").onclick = async () => {
  try {
    out.textContent = "GET " + BASE + " ...";
    const res = await fetch(BASE);
    const data = await res.json();
    show(`GET success - ${data.length} products (first 5 shown)`,
      data.slice(0, 5).map(p => ({ id: p.id, title: p.title, price: p.price })));
  } catch (err) {
    out.innerHTML = `<span class="bad">GET failed: ${err.message}</span>`;
  }
};

// POST - create a new product
document.getElementById("postBtn").onclick = () =>
  request("POST", BASE, { title: val("ptitle"), price: Number(val("pprice")), category: val("pcat"),
    description: "Added from Assignment 6", image: "https://i.pravatar.cc" });

// PUT - replace the whole product
document.getElementById("putBtn").onclick = () =>
  request("PUT", `${BASE}/${val("pid")}`, { title: val("ptitle"), price: Number(val("pprice")),
    category: val("pcat"), description: "Fully replaced using PUT", image: "https://i.pravatar.cc" });

// PATCH - update only the price
document.getElementById("patchBtn").onclick = () =>
  request("PATCH", `${BASE}/${val("pid")}`, { price: Number(val("pprice")) });

// DELETE - remove a product
document.getElementById("delBtn").onclick = () =>
  request("DELETE", `${BASE}/${val("pid")}`);
