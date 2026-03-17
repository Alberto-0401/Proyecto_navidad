import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const COLORES_POSICION = {
  GK: '#e67e22',
  DEF: '#2980b9',
  MID: '#27ae60',
  FWD: '#c0392b',
};

export default function PlayerCard({ player: jugador, onEdit, onStats }) {
  const color = COLORES_POSICION[jugador.position] ?? '#555';

  return (
    <View style={styles.tarjeta}>
      <View style={styles.izquierda}>
        <View style={[styles.insignia, { backgroundColor: color }]}>
          <Text style={styles.textoInsignia}>{jugador.position}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.nombre}>{jugador.name}</Text>
          <Text style={styles.dorsal}>Dorsal #{jugador.number}</Text>
        </View>
      </View>
      <View style={styles.acciones}>
        <Pressable style={[styles.boton, styles.botonStats]} onPress={onStats}>
          <Text style={styles.textoBoton}>Stats</Text>
        </Pressable>
        <Pressable style={[styles.boton, styles.botonEditar]} onPress={onEdit}>
          <Text style={styles.textoBoton}>Editar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginVertical: 5,
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  izquierda: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  insignia: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textoInsignia: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
  },
  info: {
    flex: 1,
  },
  nombre: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  dorsal: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  acciones: {
    flexDirection: 'row',
    gap: 6,
  },
  boton: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  botonStats: {
    backgroundColor: '#27ae60',
  },
  botonEditar: {
    backgroundColor: '#2980b9',
  },
  textoBoton: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
});
