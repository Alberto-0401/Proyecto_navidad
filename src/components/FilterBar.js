import React from 'react';
import { View, Pressable, Text, StyleSheet, ScrollView } from 'react-native';

const POSICIONES = ['Todos', 'GK', 'DEF', 'MID', 'FWD'];

const COLORES_POSICION = {
  Todos: '#555',
  GK: '#e67e22',
  DEF: '#2980b9',
  MID: '#27ae60',
  FWD: '#c0392b',
};

export default function FilterBar({ selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.contenedor}
    >
      {POSICIONES.map((pos) => {
        const activo = selected === pos;
        const color = COLORES_POSICION[pos];
        return (
          <Pressable
            key={pos}
            style={[
              styles.boton,
              { borderColor: color },
              activo && { backgroundColor: color },
            ]}
            onPress={() => onSelect(pos)}
          >
            <Text style={[styles.etiqueta, activo && styles.etiquetaActiva]}>
              {pos}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
  },
  contenedor: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  boton: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 2,
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: '700',
    color: '#555',
  },
  etiquetaActiva: {
    color: '#fff',
  },
});
