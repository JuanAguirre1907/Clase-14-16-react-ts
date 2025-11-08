function Terminacion(cadena1: string, cadena2: string): void {
    if( cadena1.endsWith(cadena2)){
        console.log(cadena2 + " es la terminacion de " + cadena1);
    }
    else{
        console.log(cadena2 + " no es la terminacion de " + cadena1);
    }
}
Terminacion("telefono", "ia");
