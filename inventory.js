export function render(container){
  container.innerHTML = `
    <h2>📦 Inventario</h2>
    <form id="addItemForm">
      <input type="text" id="itemName" placeholder="Nombre del producto" required>
      <select id="itemCategory">
        <option>Comida</option>
        <option>Bebidas</option>
        <option>Snacks</option>
        <option>Cigarros</option>
        <option>Billar</option>
        <option>Otros</option>
      </select>
      <input type="number" id="itemQty" placeholder="Cantidad" required>
      <button type="submit">Agregar</button>
    </form>
    <ul id="itemList"></ul>
  `;

  const list = container.querySelector("#itemList");

  function loadItems(){
    list.innerHTML = "";
    const items = JSON.parse(localStorage.getItem("inventory") || "[]");
    items.forEach((item,i)=>{
      const li = document.createElement("li");
      li.textContent = `${item.name} - ${item.category} - ${item.qty}`;
      list.appendChild(li);
    });
  }

  container.querySelector("#addItemForm").onsubmit = (e)=>{
    e.preventDefault();
    const name = container.querySelector("#itemName").value;
    const category = container.querySelector("#itemCategory").value;
    const qty = parseInt(container.querySelector("#itemQty").value);

    const items = JSON.parse(localStorage.getItem("inventory") || "[]");
    items.push({name,category,qty});
    localStorage.setItem("inventory", JSON.stringify(items));
    loadItems();
    e.target.reset();
  };

  loadItems();
}