import { useState } from "react";
import { Alert, Button, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Exercicio3() {
    const [nome, setNome] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [senha, setSenha] = useState<string>('');
    const [confirmaSenha, setConfirmaSenha] = useState<string>('');

    const [senhaVisivel, setSenhaVisivel] = useState<boolean>(false);
    const [confirmaSenhaVisivel, setConfirmaSenhaVisivel] = useState<boolean>(false);
    const [erroVisivel, setErroVisivel] = useState<boolean>(false)

    const [erroNome, setErroNome] = useState<boolean>(false)
    const [erroEmail, setErroEmail] = useState<boolean>(false)
    const [erroSenha, setErroSenha] = useState<boolean>(false)
    const [erroConfirmaSenha, setErroConfirmaSenha] = useState<boolean>(false)


    function validarCampos(): boolean {
        setErroVisivel(true);


        setErroNome(false);
        setErroEmail(false);
        setErroSenha(false);
        setErroConfirmaSenha(false);

        if (nome.trim() === '') {
            setErroNome(true)

        }

        if (email.trim() === '') {
            setErroEmail(true)

        }

        if (senha.trim().length < 6) {
            setErroSenha(true)

        }

        if (confirmaSenha.trim().length < 6) {
            setErroConfirmaSenha(true)

        }

        if (senha !== confirmaSenha) {
            setErroConfirmaSenha(true)

        }

        return true
    }


    function cadastrar() {

        if (!validarCampos()) {
            Alert.alert('Não foi possível cadastrar, preecha os campos corretamente')
            return
        }

        Alert.alert('Dados válidos', 'Os campos foram validados e o cadastro pode continuar.')
    }



    return (
        <View style={styles.container}>

            <Text style={styles.tituloCampo}>Nome</Text>
            <TextInput style={[styles.campoTexto, (erroVisivel && erroNome) && styles.campoErrado]}
                value={nome}
                onChangeText={(text) => { setNome(text); setErroVisivel(false) }}
            />
            {
                (erroVisivel === true && erroNome) && <Text style ={styles.textoErro}>Preencha o nome</Text>
            }

            <Text style={styles.tituloCampo}>Email</Text>
            <TextInput style={[styles.campoTexto, (erroVisivel && erroEmail) && styles.campoErrado]}
                value={email}
                onChangeText={(text) => { setEmail(text); setErroVisivel(false) }}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            {
                (erroVisivel === true && erroEmail) && <Text style ={styles.textoErro}>Preencha o email</Text>
            }

            <Text style={styles.tituloCampo}>Senha</Text>
            <View style={styles.painelSenha}>
                <TextInput style={[
                    styles.campoTexto,
                    styles.campoSenha,
                    (erroVisivel && erroSenha) && styles.campoErrado
                ]}
                    value={senha}
                    onChangeText={(text) => { setSenha(text); setErroVisivel(false) }}
                    secureTextEntry={!senhaVisivel}
                />
                {
                    (erroVisivel === true && erroSenha) && <Text style ={styles.textoErro}>Senha precisa ter mais de 6 dígitos</Text>
                }

                <Pressable style={styles.botaoVizualizar}
                    onPress={() => { setSenhaVisivel((anterior) => !anterior) }}>
                    <Text style={styles.tituloCampo}>

                        {
                            senhaVisivel ?
                                '🙈'
                                :
                                '🐵'
                        }
                    </Text>
                </Pressable>
            </View>

            <Text style={styles.tituloCampo}>Confirmar Senha</Text>
            <View style={styles.painelSenha}>
                <TextInput style={[
                    styles.campoTexto,
                    styles.campoSenha,
                    (erroVisivel && erroConfirmaSenha) && styles.campoErrado
                ]}
                    value={confirmaSenha}
                    onChangeText={(text) => { setConfirmaSenha(text); setErroVisivel(false) }}
                    secureTextEntry={!confirmaSenhaVisivel}
                />
                {
                    (erroVisivel === true && erroConfirmaSenha) && <Text style ={styles.textoErro}>Senhas diferentes</Text>
                }

                <Pressable style={styles.botaoVizualizar}
                    onPress={() => { setConfirmaSenhaVisivel((anterior) => !anterior) }}>
                    <Text style={styles.tituloCampo}>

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
                (erroVisivel === true) && <Text style ={styles.textoErro}> Erro Encontrado</Text>
            }

            <Button title={"Cadastrar"}
                onPress={cadastrar}
            />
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
        flexDirection: 'row'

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