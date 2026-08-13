import { useState, useEffect } from "react"

const Formulario = () => {
    const [materiaA, setMateriaA] = useState(0);
    const [materiaB, setMateriaB] = useState(0);
    const [materiaC, setMateriaC] = useState(0);
    const [nome, setNome] = useState('');

    useEffect(() => {
        console.log("o componente iniciou");

        return () => {
            console.log("o componente finalizou")
        }        

    }, []);

////mount
////update
////onmount



    //useEffect(() => {
    //    console.log("o estado nome mudou");
    //}, [nome]);

    //useEffect(() => {
    //    console.log("o estado materiaC mudou para: " + materiaC);
    //}, [materiaA, materiaB, materiaC]);



    
    const alteraNome = (evento) => {
        //console.log(evento.target.value)
        // setNome(evento.target.value)
        setNome(estadoAnterior => {
            //console.log(estadoAnterior);

            return evento.target.value;
        })
    }

    const renderizaResultado = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        //console.log(soma);
        //console.log(media);

        if  (media >= 7) {
            return (
                <p>Ola {nome}, você foi aprovado</p>
            )
        } else {
            return (
                <p>Ola {nome}, você não foi aprovado</p>
            )
        }
    }

    return (
        <form>
            <input type="text" placeholder="Seu nome" onChange={alteraNome} />
            <input type="number" placeholder="Nota matéria A" onChange={({ target }) => setMateriaA(parseInt(target.value))} />
            <input type="number" placeholder="Nota matéria B" onChange={evento => setMateriaB(parseInt(evento.target.value))} />
            <input type="number" placeholder="Nota matéria C" onChange={evento => setMateriaC(parseInt(evento.target.value))} />
            {renderizaResultado()}
        </form>
    )
}
export default Formulario