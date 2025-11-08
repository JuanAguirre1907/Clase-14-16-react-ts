
import { useState } from "react";

function Cuadrado ( { value, onCuadradoClick } ) {

    return (

        <button className="cuadrado" onClick={ onCuadradoClick }> { value }</button>
    )
}

function Tablero ( { xsiguiente, cuadrados, jugar} ) {

    function handleClick(i) {

        if (calcularGanador(cuadrados) || cuadrados[i] ) {

            return;
        }
        const siguienteCuadrados = cuadrados.slice();
        if (xsiguiente) {
            siguienteCuadrados[i] = "X"; 
        } else {
            siguienteCuadrados[i] = "O";
        }
        jugar(siguienteCuadrados);
    }
    const ganador = calcularGanador(cuadrados);
    let estado;
    if (ganador) {

        estado = "Ganador: " + ganador;
    } else {

        estado = "Siguiente Jugador: " + (xsiguiente ? "X" : "O")
    }

    return (

        <>
            <h3>Juego de Tres en Linea</h3>
            <div className="estado">{ estado }</div>
            <div className="board-row">
                <Cuadrado value = { cuadrados[0] } onCuadradoClick = { () => handleClick(0)} />
                <Cuadrado value = { cuadrados[1] } onCuadradoClick = { () => handleClick(1)} />
                <Cuadrado value = { cuadrados[2] } onCuadradoClick = { () => handleClick(2)} />
            </div>

            <div className="board-row">
                <Cuadrado value = { cuadrados[3] } onCuadradoClick = { () => handleClick(3)} />
                <Cuadrado value = { cuadrados[4] } onCuadradoClick = { () => handleClick(4)} />
                <Cuadrado value = { cuadrados[5] } onCuadradoClick = { () => handleClick(5)} />
            </div>

            <div className="board-row">
                <Cuadrado value = { cuadrados[6] } onCuadradoClick = { () => handleClick(6)} />
                <Cuadrado value = { cuadrados[7] } onCuadradoClick = { () => handleClick(7)} />
                <Cuadrado value = { cuadrados[8] } onCuadradoClick = { () => handleClick(8)} />
            </div>

        </>
    )

}

export default function Juego () {

    const [historia, setHistoria] = useState([Array(9).fill(null)]);
    const [actualMovimiento, setActualMovimiento] = useState(0);
    const xsiguiente = actualMovimiento % 2 === 0;
    const actualCuadrados = historia[actualMovimiento];

    function handlePlay(siguienteCuadrados) {

        const siguienteHistoria = [...historia.slice(0, actualMovimiento + 1), siguienteCuadrados];
        setHistoria(siguienteHistoria);
        setActualMovimiento(siguienteHistoria.length - 1);
    }

    function brincaA(siguienteMovimiento) {

        setActualMovimiento(siguienteMovimiento);
    }

    const movimientos = historia.map( (cuadrados, movimiento) => {

        let descripcion;
        if (movimiento > 0) {

            descripcion = "movimiento #" + movimiento;
        } else {

            descripcion = "Iniciar Juego";
        } 
        return (
            
            <li key={ movimiento }>
                <button onClick={ () => brincaA(movimiento)}> { descripcion }</button>
            </li>
        )
    })

    return (

        <div className="game">
            <div className="game-board">
                <Tablero xsiguiente={xsiguiente} cuadrados={ actualCuadrados } jugar = { handlePlay }/>
            </div>
            <div className="game-info">
                <ol> { movimientos } </ol>
            </div>
        </div>
    )
}
function calcularGanador ( cuadrados ) {
    const linea = [

        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    for (let i = 0; i < linea.length; i++) {

        const [a, b, c] = linea[i];
        if (cuadrados[a] && cuadrados[a] === cuadrados[b] && cuadrados[a] === cuadrados[c]) {

            return cuadrados[a];
        }
    } 
    return null;
}