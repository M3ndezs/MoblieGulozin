import React, { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ExemploSala() {
  const [contador, setContador] = useState(0);

  function incrementar() {
    setContador(anterior => anterior + 1);
  }

  function diminuir() {
    setContador(anterior => Math.max(0, anterior - 1));
  }

  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>Sala</Text>
      <Text style={styles.texto}>Pessoas dentro da sala: {contador}</Text>
      {/* title é o rótulo e onPress é a ação (ambos obrigatórios).
          color muda o fundo no Android e o texto no iOS.
          accessibilityLabel descreve a ação ao leitor de tela. */}
      <View style={styles.espaco}>
        <Button
          title="Adicionar pessoa"
          onPress={incrementar}
          color="#1d4ed8"
          accessibilityLabel="Adicionar uma pessoa a sala"
        />
      </View>
      {/* disabled impede a ação; neste caso, só é possível zerar após somar. */}
      <View style={styles.espaco}>
        <Button
          title="Remover pessoa"
          onPress={diminuir}
          color="#d81d90"
          disabled={contador === 0}
          accessibilityLabel="Remover uma pessoa da sala"
        />
      </View>


      <Text>Compare a aparência no Android e no iOS.</Text>
      {/* Button não aceita style. Use uma View para margem/largura.
          Para customizar borda, conteúdo e feedback, use Pressable. */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  conteudo: { padding: 20 },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  texto: { fontSize: 16, marginBottom: 16 },
  espaco: { marginBottom: 12 },
});
