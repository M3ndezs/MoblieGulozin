import { FlatList, StyleSheet, Text, View } from "react-native";


type Aluno = {
id: string
nome: string
idade: number
}

export default function ListaAlunos() {

    const listarAlunos: Aluno[] = [
{ id: '1', nome: 'Isadora', idade: 18},
{ id: '2', nome: 'Eduardo', idade: 20},
{ id: '3', nome: 'Henrique', idade: 16},
{ id: '4', nome: 'Benjamin', idade: 18},
{ id: '5', nome: 'Lucius', idade: 19}
    ]



    return (

        <FlatList
            style={styles.lista}
            data={listarAlunos}
            renderItem={(item) => {
                return (
                    <View style={styles.card}>
                        <Text style={styles.text}>ID: {item.item.id}</Text>
                        <Text style={styles.text}>Nome: {item.item.nome}</Text>
                        <Text style={styles.text}>Idade: {item.item.idade}</Text>
                    </View>
                )
            }}

            ListHeaderComponent={() => {
                return (
                    <View>
                        <Text style={styles.campoTitulo}>Lista de Alunos</Text>
                    </View>
                );
            }}

            ListFooterComponent={() => {
                return (
                    <View>
                        <Text> {listarAlunos.length} Aluno(s)</Text>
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