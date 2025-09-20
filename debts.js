export function render(container){
  let debts = JSON.parse(localStorage.getItem("debts") || "[]");
  let expenses = JSON.parse(localStorage.getItem("expenses") || "[]");

  container.innerHTML = `
    <h2>🧾 Saldos Pendientes & Gastos</h2>
    <h3>Registrar Deuda</h3>
    <form id="addDebt">
      <input type="text" id="dClient" placeholder="Cliente" required>
      <input type="text" id="dProduct" placeholder="Producto" required>
      <input type="number" id="dAmount" placeholder="Cantidad" required>
      <button type="submit">Registrar</button>
    </form>
    <h3>Registrar Gasto</h3>
    <form id="addExpense">
      <input type="text" id="eName" placeholder="Descripción" required>
      <input type="number" id="ePrice" placeholder="Precio" required>
      <button type="submit">Registrar</button>
    </form>
    <h3>Deudas</h3>
    <ul id="debtList"></ul>
    <h3>Gastos</h3>
    <ul id="expenseList"></ul>
  `;

  function load(){
    const dl = container.querySelector("#debtList");
    dl.innerHTML="";
    debts.forEach(d=>{
      dl.innerHTML += `<li>${d.client} - ${d.product} x${d.amount}</li>`;
    });

    const el = container.querySelector("#expenseList");
    el.innerHTML="";
    expenses.forEach(e=>{
      el.innerHTML += `<li>${e.name} - $${e.price}</li>`;
    });
  }

  container.querySelector("#addDebt").onsubmit=(e)=>{
    e.preventDefault();
    debts.push({
      client: container.querySelector("#dClient").value,
      product: container.querySelector("#dProduct").value,
      amount: container.querySelector("#dAmount").value
    });
    localStorage.setItem("debts", JSON.stringify(debts));
    load();
    e.target.reset();
  };

  container.querySelector("#addExpense").onsubmit=(e)=>{
    e.preventDefault();
    expenses.push({
      name: container.querySelector("#eName").value,
      price: parseFloat(container.querySelector("#ePrice").value)
    });
    localStorage.setItem("expenses", JSON.stringify(expenses));
    load();
    e.target.reset();
  };

  load();
}