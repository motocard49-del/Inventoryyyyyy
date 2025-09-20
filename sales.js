import { jsPDF } from "jspdf";

export function render(container){
  const inventory = JSON.parse(localStorage.getItem("inventory") || "[]");
  let orders = JSON.parse(localStorage.getItem("orders") || "[]");

  container.innerHTML = `
    <h2>💵 Ventas & Comandas</h2>
    <form id="newOrderForm">
      <input type="text" id="clientName" placeholder="Cliente/Comanda" required>
      <button type="submit">Nueva Comanda</button>
    </form>
    <div id="orders"></div>
  `;

  const ordersDiv = container.querySelector("#orders");

  function renderOrders(){
    ordersDiv.innerHTML = "";
    orders.forEach((order, idx)=>{
      const div = document.createElement("div");
      div.innerHTML = `<h3>${order.client} - Total: $${order.total}</h3>`;
      const ul = document.createElement("ul");
      order.items.forEach(it=>{
        ul.innerHTML += `<li>${it.name} x${it.qty} - $${it.price}</li>`;
      });
      div.appendChild(ul);

      const btnPDF = document.createElement("button");
      btnPDF.textContent = "Generar PDF";
      btnPDF.onclick = ()=> generatePDF(order);
      div.appendChild(btnPDF);

      ordersDiv.appendChild(div);
    });
  }

  function generatePDF(order){
    const doc = new jsPDF();
    doc.text(`Comanda - ${order.client}`, 10, 20);
    let y = 30;
    order.items.forEach(it=>{
      doc.text(`${it.name} x${it.qty} - $${it.price}`, 10, y);
      y+=10;
    });
    doc.text(`Total: $${order.total}`, 10, y+10);
    doc.save(`${order.client}.pdf`);
  }

  container.querySelector("#newOrderForm").onsubmit = (e)=>{
    e.preventDefault();
    const client = container.querySelector("#clientName").value;
    orders.push({client, items:[], total:0});
    localStorage.setItem("orders", JSON.stringify(orders));
    renderOrders();
    e.target.reset();
  };

  renderOrders();
}