import * as Inventory from "./js/modules/inventory.js";
import * as Sales from "./js/modules/sales.js";
import * as Courtesy from "./js/modules/courtesy.js";
import * as Debts from "./js/modules/debts.js";
import * as Report from "./js/modules/report.js";

const app = document.getElementById("app");

const modules = {
  inventory: Inventory,
  sales: Sales,
  courtesy: Courtesy,
  debts: Debts,
  report: Report,
};

document.querySelectorAll("#menu button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mod = btn.dataset.module;
    app.innerHTML = "";
    modules[mod].render(app);
  });
});