import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function FilaEstadistica({ icono, etiqueta, valor, onCambiar }) {
  return (
    <View style={styles.fila}>
      <Text style={styles.icono}>{icono}</Text>
      <Text style={styles.etiqueta}>{etiqueta}</Text>
      <View style={styles.contador}>
        <Pressable style={[styles.boton, styles.botonMenos]} onPress={() => onCambiar(-1)}>
          <Text style={styles.textoBoton}>−</Text>
        </Pressable>
        <Text style={styles.valor}>{valor}</Text>
        <Pressable style={[styles.boton, styles.botonMas]} onPress={() => onCambiar(1)}>
          <Text style={styles.textoBoton}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  icono: {
    fontSize: 22,
    marginRight: 12,
    width: 32,
    textAlign: 'center',
  },
  etiqueta: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  contador: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  boton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonMenos: {
    backgroundColor: '#e74c3c',
  },
  botonMas: {
    backgroundColor: '#27ae60',
  },
  textoBoton: {
    color: '#fff',
    fontSize: 20,
    lineHeight: 22,
    fontWeight: '700',
  },
  valor: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a1a2e',
    minWidth: 32,
    textAlign: 'center',
  },
});
