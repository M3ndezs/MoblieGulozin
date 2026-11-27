import { useState } from "react";
import { Button, Pressable, Text, TextInput, View, StyleSheet } from "react-native";

export default function ProvaB() {

    const [senha, setSenha] = useState<string>('');
    const [confirmaSenha, setConfirmaSenha] = useState<string>('');
    const [senhaVisivel, setSenhaVisivel] = useState<boolean>(false);
    const [confirmaSenhaVisivel, setConfirmaSenhaVisivel] = useState<boolean>(false);
    const [erro, setErro] = useState<boolean>(false)
    const [erroConfirmaSenha, setErroConfirmaSenha] = useState<boolean>(false)
    const [validou, setValidou] = useState<boolean>(false)

    function validar() {
        setErro(false)
        setErroConfirmaSenha(false)
        setValidou(false)

        if (senha.trim().length < 6 || senha.trim() === ('')) {
            setErro(true)
            return
        }

        if (senha !== confirmaSenha || confirmaSenha.trim() === ('')) {
            setErroConfirmaSenha(true)
            return
        }
        setErro(false)
        setErroConfirmaSenha(false)
        setValidou(true)
    }

    return (

        <View style={styles.container}>

            <Text style={styles.tituloCampo}> Senha</Text>
            <View style={styles.painelSenha}>
                <TextInput style={[styles.campoTexto, styles.campoSenha, erro && styles.campoErrado]}
                    value={senha}
                    onChangeText={(text) => { setSenha(text); setErro(false) }}
                    secureTextEntry={!senhaVisivel}
                />

                <Pressable style={styles.botaoVizualizar}
                    onPress={() => { setSenhaVisivel((anterior) => !anterior) }}>

                    <Text>
                        {
                            senhaVisivel ?
                                '🙈'
                                :
                                '🐵'
                        }
                    </Text>

                </Pressable>
            </View>
            {
                (erro === true) && <Text style={styles.textoErro}>Senha precisa ter mais de 6 dígitos</Text>
            }



            <Text style={styles.tituloCampo}> Confirmar Senha</Text>
            <View style={styles.painelSenha}>
                <TextInput style={[styles.campoTexto, styles.campoSenha, erroConfirmaSenha && styles.campoErrado]}
                    value={confirmaSenha}
                    onChangeText={(text) => { setConfirmaSenha(text); setErroConfirmaSenha(false) }}
                    secureTextEntry={!confirmaSenhaVisivel}
                />


                <Pressable style={styles.botaoVizualizar}
                    onPress={() => { setConfirmaSenhaVisivel((anterior) => !anterior) }}>

                    <Text>
                        {
                            confirmaSenhaVisivel ?
                                '🙈'
                                :
                                '🐵'
                        }
                    </Text>

                </Pressable>
            </View>
            {
                (erroConfirmaSenha === true) && <Text style={styles.textoErro}>Senhas diferentes</Text>
            }

            {
                validou && <Text>Senha válida</Text>
            }


            <Button
                title="Validar"
                onPress={validar} />

        </View>

    )

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 5
    },

    tituloCampo: {
        fontSize: 15,
        margin: 10
    },
    campoTexto: {
        borderWidth: 2,
        borderRadius: 5,
        borderColor: 'blue',
        marginVertical: 5,
        marginHorizontal: 10,

    },

    painelSenha: {
        flexDirection: "row",

    },

    campoSenha: {
        flex: 1
    },

    botaoVizualizar: {
        justifyContent: 'center'
    },

    campoErrado: {
        borderColor: 'red',
    },

    textoErro: {
        color: 'red',
        marginHorizontal: 10,
        marginBottom: 5,
    },
})
