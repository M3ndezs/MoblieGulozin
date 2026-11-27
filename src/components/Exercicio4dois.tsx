import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function Exercicio4dois() {

    const [nome, setNome] = useState<string>('');


    return (
        <View>
            <TextInput style = {styles.campoTexto}

                onChangeText={(texto) => { setNome(texto) }}
                value={nome}
            />
            <Text> Bem vindo {nome}! </Text>

        </View>
    )
}

const styles = StyleSheet.create({

campoTexto:{
    borderWidth: 1,
    borderColor: '#0051ff',
    borderRadius: 5,
}

})