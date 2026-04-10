import fs from "fs";
import dayjs from "dayjs";
import axios from "axios";
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const data = fs.readFileSync("productos.json", "utf-8");
const productos = JSON.parse(data);


/*
console.log(productos);

function agregarProducto(nombre, precio) {
    fs.readFile("productos.json", "utf-8", (err, data) => {
        if (err) throw err;

        const productos = JSON.parse(data);

        productos.push({ nombre, precio });

        fs.writeFile("productos.json", JSON.stringify(productos, null, 2), (err) => {
            if (err) throw err;
            console.log("Producto agregado");
        });
    });
}
agregarProducto("Monitor", 120000);
agregarProducto("Rami", 0);

let fecha;
let hora;
function mostrarFecha() {
    const actual = dayjs();

    const fecha = actual.format("DD/MM/YYYY");
    const hora = actual.format("HH:mm");

    console.log("Fecha actual:", fecha);
    console.log("Hora actual:", hora);
}

mostrarFecha(); 

async function obtenerPais(nombrePais) {
    try {
        const response = await axios.get(`https://restcountries.com/v3.1/name/${nombrePais}`);

        const pais = response.data[0];

        console.log("País:", pais.name.common);
        console.log("Capital:", pais.capital[0]);
        console.log("Región:", pais.region);

    } catch (error) {
        console.log(error);
    }
}

obtenerPais("argentina");


function buscarProducto(nombre) {
    const producto = productos.find(p => p.nombre === nombre);

    if (producto) {
        console.log("Ya existe el producto: " + producto.nombre + " " + producto.precio);
    } else {
        productos.push({ nombre, precio });
        console.log("Producto agregado");
    }
}
buscarProducto("Monitor")


function crearCSV() {
    fs.readFile("productos.json", "utf-8", (err, data) => {
        if (err) throw err;

        const productos = JSON.parse(data);

        const encabezado = "nombre,precio";
        const filas = productos.map(p => `${p.nombre},${p.precio}`);
        const contenido = [encabezado, ...filas].join("\n");

        fs.writeFile("productos.csv", contenido, (err) => {
            if (err) throw err;
            console.log("CSV creado correctamente");
        });
    });
}

crearCSV();



    let contador = 1;

    const intervalo = setInterval(() => {
        console.log(contador);

        if (contador === 10) {
            clearInterval(intervalo);
            console.log("Fin del contador");
        }

        contador++;
    }, 1000);

function analizarTexto(texto) {
    texto = texto.toLowerCase()
    const caracteres = texto.length;
    const palabras = texto.split(" ").length;
    let vocales = 0;
    let consonantes = 0;

    for (let letra of texto) {

        if ("aeiou".includes(letra)) {
            vocales++;
        } else if (letra >= "a" && letra <= "z") {
            consonantes++;
        }
    }

    console.log(`
Caracteres: ${caracteres}
Palabras: ${palabras}
Vocales: ${vocales}
Consonantes: ${consonantes}
`);

}

analizarTexto("Hola mundo")
*/

function validarPassword(password) {
    let tieneMaysc = false;
    let tieneNum = false;
    if (password.length >= 8) {
        for (let letra of password) {
            if (letra >= "0" && letra <= "9"){
                tieneNum = true;
            }
            else if (letra >= "A" && letra <= "Z") {
                tieneMaysc = true;
            }
        }
    }
    else {
        console.log("Contraseña no válida");
    }
    if (tieneNum == true && tieneMaysc == true) {
        console.log("Contraseña válida");
    }
    else {
        console.log("Contraseña no válida");

    }
}
validarPassword("Contraseña");

