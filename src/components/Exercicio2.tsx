import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';



type ResumoPedidoProps = {
    nome: String,
    preco: number,
    quantidade: number
}
function ResumoPedido(props: ResumoPedidoProps) {
    return (
        <>
            <Text style={styles.textoResumo}>Titulo: {props.nome}</Text>
            <Text style={styles.textoResumo}>Preco: {props.preco.toFixed(2)}</Text>
            <Text style={styles.textoResumo}>Quantidade: {props.quantidade}</Text>
            <Text style={styles.textoResumo}>Valor Total: {(props.quantidade * props.preco).toFixed(2)}</Text>
        </>
    )
}


export default function Exercicio2() {
    const nome = 'GTA 6'
    const preco = 550.90

    const [quantidade, setQuantidade] = useState<number>(1);

    function adicionar() {
        setQuantidade((valorAnterior) => valorAnterior + 1)
        console.log("Produtos: " + quantidade)
    }

    function retirar() {
        setQuantidade((valorAnterior) => valorAnterior - 1)
        console.log("Produtos: " + quantidade)
    }

    return (
        <View style={styles.container}>
            <ResumoPedido nome={nome} preco={preco} quantidade={quantidade}/>
            <Pressable onPress={() => { adicionar() }}>
                <View style={styles.botao}>
                    <Text style={styles.textoBotao}>
                        +
                    </Text>
                </View>
            </Pressable>
            <Pressable onPress={() => { retirar() }} disabled={quantidade === 1}>
                <View style={[styles.botao, styles.vermelho, quantidade <= 1 && styles.cinza]}>
                    <Text style={styles.textoBotao}  >
                        -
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
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5
    },

    vermelho: {
        backgroundColor: '#d81d1d',
        paddingHorizontal: 22
    },

    textoBotao: {
        color: '#ffffff',
        fontSize: 20
    },

    cinza: {
        backgroundColor: '#d8d8d8',
        fontSize: 20
    },

    textoResumo: {
        fontSize: 20,
        color: '#1d74d8',
        fontWeight: 'bold',
        padding:5
    }
})