const formulario = document.getElementById('form-persona');
const tablaCuerpo = document.getElementById('cuerpo-tabla');

formulario.addEventListener('submit', (e) => {
    e.preventDefault(); 


    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const edad = document.getElementById('edad').value;
    const alturaCm = parseFloat(document.getElementById('altura').value);
    const peso = parseFloat(document.getElementById('peso').value);
})