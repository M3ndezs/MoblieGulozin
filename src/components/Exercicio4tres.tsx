import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function Exercicio4tres() {

const [exibirDetalhes, setExibirDetalhes] = useState <boolean>(false)


    return (

        <View>

            <Text> Salgadinho </Text>

{exibirDetalhes
&&
<Text>Marca: Chettos, Sabor: requeijão, Validade: 31/12/2055 </Text>}


            <Pressable
            
            onPress={()=> setExibirDetalhes((anterior) => !anterior)}>
                <Text>
                    {exibirDetalhes? 'Ocultar Detalhes' : 'Exibir Detalhes' }
                </Text>
            </Pressable>

        </View>

    );


}
