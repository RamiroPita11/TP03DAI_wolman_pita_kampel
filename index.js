const fs = require("fs");
const data = fs.readFileSync("productos.json", "utf-8");
const productos = JSON.parse(data);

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