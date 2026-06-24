const datos = ["Elemento 1", "Elemento 2", "Elemento 3", "Elemento 4", "Elemento 5", "Elemento 6"];

const contenedor = document.getElementById('contenedor-flex');
const boton = document.getElementById('btn-interaccion');

function renderizar() {
    // Limpiamos el contenedor antes de dibujar
    contenedor.innerHTML = ''; 
    
    // Recorremos el arreglo y creamos un div por cada elemento
    elementos.forEach(item => {
        const div = document.createElement('div');
        div.textContent = item;
        // Agregamos al contenedor
        contenedor.appendChild(div);
    })
} 
boton.addEventListener('click', () => {
    elementos.reverse();
    renderizar();
});

renderizar();