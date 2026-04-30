// Ejemplo de condicional anidado  Proceso de pago en una web primero revisar si el carrito tiene productos y luego qué método de pago usa el cliente.//

let carrito = 5;
let metodoPago = "efectivo";

if (carrito > 0) {
  console.log("Procediendo al pago.");

  if (metodoPago === "tarjeta") {
    console.log("Procesando pago con tarjeta.");
  } else if (metodoPago === "efectivo") {
    console.log("Procesando pago con efectivo.");
  } else {
    console.log("Método de pago no reconocido.");
  }
} else {
  console.log("Tu carrito está vacío.");
}

//ejemplo de operadores lógicos  para verificar si un usuario es mayor de edad y tiene una membresía activa para acceder a contenido exclusivo.//
let edad = 18;
let membresiaActiva = true;

if (edad >= 18 && membresiaActiva === true) {
  console.log("Acceso concedido al contenido exclusivo.");
} else {
  console.log("Acceso denegado. Debes ser mayor de edad y tener membresía.");
}

//ejemplo de un array con sus 3 metodos mas usados push, shift e includes.//
let frutas = ["manzana", "banana", "naranja"];
console.log("mis frutas son: ", frutas);

// Usando push //
frutas.push("patilla");
console.log(frutas);

// Usando shift //
frutas.shift();
console.log(frutas);

// Usando includes //
let estara = frutas.includes("manzana");
console.log(estara);

//ejemplo de un objeto usando 3 funciones.//

const prender = (objeto) => {
  console.log(`Prendiendo el ${objeto.marca} ${objeto.modelo}`);
};

const cambiarcancion = (objeto, cancion) => {
  console.log(
    `Cambiando a la canción ${cancion} en el ${objeto.marca} ${objeto.modelo}`,
  );
};

const apagar = (objeto) => {
  console.log(`Apagando el ${objeto.marca} ${objeto.modelo}`);
};

let reproductor = {
  marca: "Sony",
  modelo: "xyz",
  color: "negro",
  encender: prender,
  cambiarCancion: cambiarcancion,
  apagar: apagar,
};

reproductor.encender(reproductor);
reproductor.cambiarCancion(reproductor, "nueva");
reproductor.apagar(reproductor);

//ejemplo de arrays con ciclos//

let numeros = [1, 2, 3, 4, 5];
for (let i = 0; i < numeros.length; i++) {
  console.log(numeros[i]);
}

const colores = ["Verde", "Rojo", "Azul"];
colores.forEach((color) => {
  console.log("El color actual es: " + color);
});

//ejemplo de promesas//
// const retirodinero = new Promise((resolve, reject) => {
//   const saldo = false;
//   if (saldo) {
//     resolve("Retiro exitoso");
//   } else {
//     reject("Saldo insuficiente");
//   }
// });

// retirodinero
//   .then((mensaje) => {
//     console.log(mensaje);
//   })
//   .catch((error) => {
//     console.error(error);
//   });

const pedido = new Promise((resolve, reject) => {
  const llego = false;
  if (llego) {
    resolve("Pedido entregado");
  } else {
    reject("Pedido en camino");
  }
});

pedido
  .then((mensaje) => {
    console.log(mensaje);
  })
  .catch((error) => {
    console.error(error);
  });
