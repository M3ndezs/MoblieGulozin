import { useState } from "react";
import { StyleSheet, TextInput, View, Text, Button } from "react-native";

export default function Exercicio4quatro() {

    const [email, setEmail] = useState<string>('');
    const [erro, setErro] = useState<boolean>(false);
    const [validou, setValidou] = useState<boolean>(false);


    function validarEmail() {
 setValidou(false);

        if(email.trim() === ''){
            setErro(true)
            return
        }
        if(!email.includes('@')){
            setErro(true)
            return
        }

        setErro(false);
        setValidou(true);
    }

return(
    <View>
<Text> Email </Text>

            <TextInput style = {[styles.campoTexto, erro && styles.campoErro]}

                onChangeText={setEmail}
                value={email}
            />
 {
                erro && <Text>Preencha um e-mail válido</Text>
            }
            
            {
                validou && <Text>E-mail válido</Text>
            }
            <Button 
                title="Validar"
                onPress={validarEmail}/>   
        </View>
)

}


const styles = StyleSheet.create({

    campoTexto: {
        borderWidth: 1,
        borderColor: '#0051ff',
        borderRadius: 5,
    },

    campoErro: {
        borderColor: 'red'
    }

})

