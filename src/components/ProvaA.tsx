import { useState } from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";


type ContadorProps = {
    titulo?: string,
    vagas: number
}

function Contador(props: ContadorProps) {
    return (
        <View>
            <Text>Titulo: {props.titulo}</Text>
            <Text>Vagas Disponíveis: {props.vagas}</Text>
        </View>
    )
}

export default function ProvaA() {
    const [vagasSala, setVagasSala] = useState<number>(5)

    function pegarVaga() {
        setVagasSala((Anterior) => Anterior - 1);
        console.log("Vagas Disponiveis: " + vagasSala)
    }

    return (

        <View style = {styles.container}>
            <Contador titulo="Sala de Aula" vagas={vagasSala} />

            <Pressable onPress={() => { pegarVaga() }} disabled={vagasSala === 0} style = {[styles.botao, vagasSala === 0  && styles.cinza]}>
                <View>
                    <Text>
                        adquirir vaga
                    </Text>
                </View>
            </Pressable>

            {
                vagasSala === 0 && <Text> Vagas Esgostadas!</Text>
            }
        </View>
    )


}


const styles = StyleSheet.create({

container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    botao: {
        backgroundColor: '#1d74d8',
        margin: 10,
        padding: 10,
        borderRadius: 5
    },

    cinza: {
        backgroundColor: '#d8d8d8'
    },

})