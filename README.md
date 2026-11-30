# El contador colorido

Abre `index.html` en el navegador. Consulta el comportamiento esperado de esta aplicación en [esta demo](https://omiras.github.io/counter-project/). Al pulsar **Lower count** el número baja; con **Add count** sube. Los negativos se muestran en rojo, los positivos en verde y el cero en gris oscuro.

## Recuerda

Para recuperar un elemento del DOM, usa `document.querySelector` con su selector CSS:

```js
const boton = document.querySelector("#increment");
const pantalla = document.querySelector("#counter");
```

Para asociar una función al clic del botón, usa `addEventListener`. Dentro de la función puedes actualizar el texto y el color:

```js
boton.addEventListener("click", function () {
  pantalla.textContent = "1";
  pantalla.style.color = "green";
});
```

## Tu turno

Completa `app.js`: guarda el valor del contador, asocia una función a cada botón y actualiza `#counter` tras cada clic. Comprueba los cambios de signo y el regreso a cero. Como alternativa, puedes cambiar el color añadiendo o quitando clases CSS.


