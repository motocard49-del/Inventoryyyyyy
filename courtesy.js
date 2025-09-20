export function render(container){
  let courtesy = JSON.parse(localStorage.getItem("courtesy") || "[]");

  container.innerHTML = `
    <h2>🎁 Cenas y Cortesías</h2>
    <form id="addCourtesy">
      <input type="text" id="cName" placeholder="Producto o Cena" required>
      <input type="number" id="cQty" placeholder="Cantidad" required>
      <select id="cType">
        <option>Cena</option>
        <option>Cortesía</option>
      </select>
      <button type="submit">Registrar</button>
    </form>
    <ul id="cList"></ul>
  `;

  const list = container.querySelector("#cList");

  function load(){
    list.innerHTML="";
    courtesy.forEach(c=>{
      const li = document.createElement("li");
      li.textContent = `${c.name} (${c.type}) x${c.qty}`;
      list.appendChild(li);
    });
  }

  container.querySelector("#addCourtesy").onsubmit=(e)=>{
    e.preventDefault();
    const name = container.querySelector("#cName").value;
    const qty = parseInt(container.querySelector("#cQty").value);
    const type = container.querySelector("#cType").value;
    courtesy.push({name,qty,type});
    localStorage.setItem("courtesy",JSON.stringify(courtesy));
    load();
    e.target.reset();
  };

  load();
}