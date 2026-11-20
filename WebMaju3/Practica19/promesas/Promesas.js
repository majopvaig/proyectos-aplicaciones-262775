function obtenerDatos(){
    // Tiene tres estados:
    // Pending -> Se está realizando la petición
    // Resolve/Éxito -> La petición salió bien
    // Reject/Error -> Algo salió mal
    return new Promise((resolve, reject)=>{
        console.log("[obtenerDatos] Iniciando obtención de datos");
        setTimeout(()=>{
            let exito = true;
            if(exito){
                resolve("Datos obtenidos correctamente!");
            } else {
                reject("Ocurrió un error al solicitar datos.");
            }
        }, 2000);
    })
}

// Consumo básico de promesa con .then y .catch()
console.log("Iniciando obtención de datos!");
obtenerDatos()
    .then((resultado)=>{
       console.log("Resultado obtenido: ", resultado);
    })
    .catch((error)=>{
        console.log("Error: ", error);
    })

function buscarUsuario(){
    return new Promsise((resolve, reject)=>{
        setTimeout(()=>{
            let exito = true;
            if(exito){
                let usuario = {
                    nombre: "maria",
                    edad: 20
                }
                resolve(usuario);
            } else {
                reject("No se pudo obtener el usuario :(!");
            }
        }, 4000);
    });
}

console.log("buscarUsuario con encadenamiento!");
buscarUsuario()
    .then(usuario => {
        console.log("Usuario encontrado: ", usuario);
        // Retornar un valor, aquí lo pasa al sigueinte .then()
        return usuario.nombre.toUpperCase();
    })
    .then(nombreMayuscula => {
        console.log("Presentando nombre: ", nombreMayuscula);
    })
    .catch(error=>{
        console.log("Error: ", error);
    })
    .finally(() => {
        console.log("Fin del flujo");
    })