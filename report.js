import { jsPDF } from "jspdf";

export function render(container){
  container.innerHTML = `
    <h2>📄 Reporte Diario</h2>
    <button id="genReport">Generar PDF</button>
    <pre id="preview"></pre>
  `;

  container.querySelector("#genReport").onclick = ()=>{
    const inventory = JSON.parse(localStorage.getItem("inventory") || "[]");
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const courtesy = JSON.parse(localStorage.getItem("courtesy") || "[]");
    const debts = JSON.parse(localStorage.getItem("debts") || "[]");
    const expenses = JSON.parse(localStorage.getItem("expenses") || "[]");

    let totalVentas = 0;
    orders.forEach(o=> totalVentas+=o.total);
    let totalGastos = 0;
    expenses.forEach(e=> totalGastos+=e.price);

    const resumen = `
Ventas: $${totalVentas}
Gastos: $${totalGastos}
Deudas: ${debts.length}
Cortesías/Cenas: ${courtesy.length}
Inventario restante: ${inventory.length} productos
    `;

    container.querySelector("#preview").textContent = resumen;

    const doc = new jsPDF();
    doc.text("Reporte Diario - Offside and Pool", 10, 20);
    doc.text(resumen, 10, 40);
    doc.save("Reporte_Diario.pdf");
  };
}