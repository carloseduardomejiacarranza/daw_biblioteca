// PARTE YA PREPARADA: consultar, mostrar y buscar libros.
const lista = document.getElementById("catalogo");
const contador = document.getElementById("contador");
const buscador = document.getElementById("buscador");
let libros = [];

function mostrarLibros(libros) {
    lista.replaceChildren();
    libros.forEach(function (libro) {
        const articulo = document.createElement("article");
        articulo.classList.add("libro");
        const titulo = document.createElement("h3");
        const descripcion = document.createElement("p");
        titulo.textContent = libro.Titulo;
        descripcion.textContent = libro.Autor;
        articulo.append(titulo, descripcion);
        lista.appendChild(articulo);
    });
    contador.textContent = "Libros disponibles: " + libros.length;
}

buscador.addEventListener("input", function () {
    const texto = buscador.value.toLowerCase();
    const filtrados = libros.filter(function (libro) {
        return libro.Titulo.toLowerCase().includes(texto) ||
               libro.Autor.toLowerCase().includes(texto);
    });
    mostrarLibros(filtrados);
});

async function cargarLibros() {
    try {
        contador.textContent = "Cargando libros...";
        const respuesta = await fetch("/libros");
        if (!respuesta.ok) {
            throw new Error("HTTP " + respuesta.status);
        }
        const datos = await respuesta.json();
        libros = datos.Libros;
        mostrarLibros(libros);
    } catch (error) {
        contador.textContent = "No se pudieron cargar los libros.";
        console.log(error);
    }
}
cargarLibros();

// ÚNICA PARTE DE JAVASCRIPT QUE VAMOS A COMPLETAR EN CLASE.
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    // 01. Recoger los datos del formulario.
    const id = document.getElementById("id").value;
    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;

    // 02. Agrupar los datos en un objeto JavaScript.
    const nuevo_libro = { id: id, titulo: titulo, autor: autor };

    // 03. Realizar el fetch con POST.
    const respuesta = await fetch("/libros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevo_libro)
    });

    // 04. Recibir la respuesta del backend.
    const datos = await respuesta.json();

    // 05. Comprobar el resultado y actualizar el catálogo.
    if (!respuesta.ok) {
        alert("No se pudo registrar el libro.");
        return;
    }
    if (datos.mensaje) {
        alert(datos.mensaje);
        return;
    }

    libros = datos.Libros;
    buscador.value = "";
    mostrarLibros(libros);
    formulario.reset();
});
