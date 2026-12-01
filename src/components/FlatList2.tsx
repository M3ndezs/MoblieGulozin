import { FlatList, StyleSheet, Text, View } from "react-native";


type Produto = {
    nome: string;
    preco: number;
}

export default function FlatList2() {

    const listarProdutos: Produto[] = [
        { nome: 'água cristal', preco: 3.50 },
        { nome: 'coca cola 2L', preco: 14.99 },
        { nome: 'chettos', preco: 8.90 },
        { nome: 'achocolatado', preco: 12.45 }
    ]



    return (

        <FlatList
            style={styles.lista}
            data={listarProdutos}
            renderItem={(item) => {
                return (
                    <View style={styles.card}>
                        <Text style={styles.text}>Nome: {item.item.nome}</Text>
                        <Text style={styles.text}>Preço: {item.item.preco.toFixed(2)}</Text>
                    </View>
                )
            }}

            ListHeaderComponent={() => {
                return (
                    <View>
                        <Text style={styles.campoTitulo}>Lista de Produtos</Text>
                    </View>
                );
            }}

            ListFooterComponent={() => {
                return (
                    <View>
                        <Text> {listarProdutos.length} Produto(s)</Text>
                    </View>
                );
            }}

            ItemSeparatorComponent={() => {
                return(
<View style ={styles.separador}></View>
                );
            }}
        />

    );
}

const styles = StyleSheet.create({

    card: {
        borderWidth: 2,
        borderRadius: 5,
        padding: 5
    },

    text: {
        fontSize: 20,
    },

    lista: {
        height: 200
    },

    campoTitulo: {
        fontSize: 40,
        color: '#1713ff'
    },

    separador: {
        borderWidth: 2,
        borderColor: 'red'
    }

})