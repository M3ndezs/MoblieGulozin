import { useState } from "react";
import { Text, View } from "react-native";

export default function Exercicio4um() {

    return (
        <Produto nome="geladeira" preco={3000.00} emPromocao={false} />
    );


    type ProdutoProps = {
        nome: string;
        preco: number;
        emPromocao: boolean;
    };

    function Produto(props: ProdutoProps) {
        return (
            <View>
                <Text>Nome: {props.nome}</Text>
                <Text>Preço: {props.preco.toFixed(2)}</Text>
                {props.emPromocao && <Text>Em Promoção!</Text>}
            </View>
        );
    }
}