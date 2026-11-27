import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Inputsteste() {

    const [textoCampo, setTextoCampo] = useState<string>('');
    const [numeroCampo, setNumeroCampo] = useState<number>(0);

    function armazenarNumero(texto: string) {
        if (Number.isNaN(texto)) {
            setNumeroCampo(0)
        } else {
            setNumeroCampo(Number.parseFloat(texto))
        }
    }

    const [digitos, setDigitos] = useState('');
    const preenchido = digitos.padStart(3, '0');
    const texto = `${preenchido.slice(0, -2)},${preenchido.slice(-2)}`

    function alterarPreco(valorDigitado: string) {
        const somenteDigitos = valorDigitado.replace(/\D/g, '');
        setDigitos(somenteDigitos.replace(/^0+/, ''));


        const numeroOpcao1 = Number.parseFloat(texto.replace(',', '.'));
        const numeroOpcaao2 = Number.parseFloat(digitos) / 100;

    }

    return (
        <View>
            <Text>Campo com mias linhas</Text>
            <TextInput style={styles.campoTexto}
                onChangeText={(texto) => { setTextoCampo(texto) }}
                value={textoCampo}
                multiline
            />

            <Text>Campo de senhas</Text>
            <TextInput style={styles.campoTexto}
                onChangeText={(texto) => { setTextoCampo(texto) }}
                value={textoCampo}
                secureTextEntry={true}
            />
            <Text>Campo com Placeholder</Text>
            <TextInput style={styles.campoTexto}
                placeholder="Digite seu nome"
                placeholderTextColor={'gray'}

            />

            <Text>Campo com teclado numérico</Text>
            <TextInput style={styles.campoTexto}
                keyboardType="numeric"
                onChangeText={(texto) => { alterarPreco(texto) }}
                value={texto}
            />
        </View>
    )

}

const styles = StyleSheet.create({

    campoTexto: {
        borderWidth: 2,
        borderColor: '#045220',
        borderRadius: 5,
        margin: 10,
        marginTop: 20
    }

})