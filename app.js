// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar amigos a la lista
function agregarAmigo() {
    // Capturar el valor del input
    let inputAmigo = document.getElementById('amigo').value.trim();

    // Validación: Campo vacío
    if (inputAmigo === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }

    // Agregar nombre al array
    amigos.push(inputAmigo);

    // Limpiar campo de entrada
    document.getElementById('amigo').value = '';

    // Actualizar visualmente la lista de amigos
    actualizarListaAmigos();
}

// Función para actualizar la lista visualmente en el HTML
function actualizarListaAmigos() {
    // Seleccionar el UL donde se mostrarán los amigos
    let lista = document.getElementById('listaAmigos');

    // Limpiar la lista antes de volver a renderizar
    lista.innerHTML = '';

    // Recorrer el array de amigos y crear <li> por cada uno
    for (let i = 0; i < amigos.length; i++) {
        let item = document.createElement('li');
        item.textContent = amigos[i];
        lista.appendChild(item);
    }
}

// Función para sortear un amigo al azar
function sortearAmigo() {
    // Validar que el array no esté vacío
    if (amigos.length === 0) {
        alert('No hay amigos en la lista para sortear.');
        return;
    }

    // Generar índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtener el nombre sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // Mostrar el resultado en el UL de resultado
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>${amigoSorteado} es tu amigo secreto 🎉</li>`;
}
