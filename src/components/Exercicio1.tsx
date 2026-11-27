import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type ContadorProps = {
    titulo?: string,
    quantidade: number
}

function Contador(props: ContadorProps) {
    return (
        <View style={styles.cardContador}>
            <Text style = {styles.textoContador}>Titulo: {props.titulo}</Text>
            <Text style = {styles.textoContador}>Quantidade: {props.quantidade}</Text>
        </View>
    )
}

export default function Exercicio1() {

    const [pessoas, setPessoas] = useState(0);

    function entrou() {
        console.log("Entrou")
        setPessoas((valorAnterior) => valorAnterior + 1);
        console.log("Pessoas na sala: " + pessoas)
    }

    function saiu() {
        console.log("Saiu")
        setPessoas((valorAnterior) => valorAnterior - 1);
        console.log("Pessoas na sala: " + pessoas)
    }

    return (
        <View
            style={styles.container}>
            <Contador titulo={'Alunos'} quantidade={pessoas}/>
                <Pressable onPress={() => { entrou() }}>
                    <View style={styles.botao}>
                        <Text style={styles.textoBotao}>
                            Entrou
                        </Text>
                    </View>
                </Pressable>
                <Pressable onPress={() => { saiu() }} disabled={pessoas === 0}>
                    <View style={[styles.botao, styles.vermelho, pessoas <= 0 && styles.cinza]}>
                        <Text style={styles.textoBotao}>
                            Saiu
                        </Text>
                    </View>
                </Pressable>
            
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

    vermelho: {
        backgroundColor: '#d81d1d'
    },

    cinza: {
        backgroundColor: '#d8d8d8'
    },

    textoBotao: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },

    cardContador: {
        borderWidth: 2,
        borderRadius: 5,
        borderColor: 'gray'
    },

    textoContador: {
        fontSize: 22,
        fontWeight: 'bold',
        padding: 10,
    }
})