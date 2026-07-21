function mostrarInfo(id) {

    let descripciones = document.querySelectorAll(".descripcion");

    descripciones.forEach(descripcion => {

        if (descripcion.id !== id) {

            descripcion.style.display = "none";

        }

    });

    let descripcion = document.getElementById(id);

    if (descripcion.style.display === "block") {

        descripcion.style.display = "none";

    } else {

        descripcion.style.display = "block";

    }

}


// CARRUSEL

const slides = document.querySelector(".slides");

const cajas = document.querySelectorAll(".box");

const next = document.querySelector(".next");

const prev = document.querySelector(".prev");

let contador = 0;

const visibles = 3;

const anchoCaja = 340;


function moverCarrusel() {

    slides.style.transform =
        `translateX(-${contador * anchoCaja}px)`;

}


next.addEventListener("click", () => {

    if (contador < cajas.length - visibles) {

        contador++;

        moverCarrusel();

    }

});


prev.addEventListener("click", () => {

    if (contador > 0) {

        contador--;

        moverCarrusel();

    }

});



// DOCENTES

function mostrarDocentes() {

    let galeria = document.getElementById("galeria-docentes");

    if (galeria.style.display === "block") {

        galeria.style.display = "none";

    } else {

        galeria.style.display = "block";

    }

}


// PRACTICAS

function mostrarpracticas() {

    let galeria = document.getElementById("galeria-practicas");

    if (galeria.style.display === "block") {

        galeria.style.display = "none";

    } else {

        galeria.style.display = "block";

    }

}



// EMPRENDIMIENTO

function mostraremprendimiento() {

    let galeria = document.getElementById("galeria-emprendimiento");

    if (galeria.style.display === "block") {

        galeria.style.display = "none";

    } else {

        galeria.style.display = "block";

    }

}



// CERTIFICACION

function mostrarcertificacion() {

    let galeria = document.getElementById("galeria-certificacion");

    if (galeria.style.display === "block") {

        galeria.style.display = "none";

    } else {

        galeria.style.display = "block";

    }

}


// AMPLIAR IMAGEN

function ampliarImagen(imagen) {

    document.getElementById("modal").style.display = "flex";

    document.getElementById("imagen-grande").src = imagen.src;

}


function cerrarImagen() {

    document.getElementById("modal").style.display = "none";

}



// FORMULARIO

function abrirFormulario() {

    document.getElementById("modalFormulario").style.display = "flex";

}


function cerrarFormulario() {

    document.getElementById("modalFormulario").style.display = "none";

}



// CERRAR AL HACER CLIC FUERA

window.onclick = function (event) {

    let modalImagen = document.getElementById("modal");

    let modalFormulario = document.getElementById("modalFormulario");


    if (event.target == modalImagen) {

        modalImagen.style.display = "none";

    }


    if (event.target == modalFormulario) {

        modalFormulario.style.display = "none";

    }

}