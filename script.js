// Lógica interactiva del Sistema de Ventas
let totalAcumulado = 0;

// Obtener elementos del HTML
const totalVentasTxt = document.getElementById('total-ventas');
const btnVender = document.getElementById('btn-vender');

// Función para actualizar el panel de ingresos
function realizarVenta() {
    totalAcumulado += 150;
    totalVentasTxt.innerText = `$${totalAcumulado.toFixed(2)}`;
    console.log(`Venta realizada con éxito. Total actual: $${totalAcumulado}`);
}

// Escuchar el evento click del botón
btnVender.addEventListener('click', realizarVenta);