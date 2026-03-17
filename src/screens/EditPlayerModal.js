import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { createPlayer, updatePlayer, deletePlayer } from '../services/api';

const POSICIONES = ['GK', 'DEF', 'MID', 'FWD'];

const COLORES_POSICION = {
  GK: '#e67e22',
  DEF: '#2980b9',
  MID: '#27ae60',
  FWD: '#c0392b',
};

export default function EditPlayerModal({ jugador, onCerrar, onGuardado }) {
  const idJugador = jugador ? jugador.id : null;

  const [nombre, setNombre] = useState(jugador ? jugador.name : '');
  const [dorsal, setDorsal] = useState(jugador ? String(jugador.number) : '');
  const [posicion, setPosicion] = useState(jugador ? jugador.position : 'GK');
  const [guardando, setGuardando] = useState(false);

  const guardarJugador = async () => {
    if (!nombre.trim()) {
      Alert.alert('Error', 'El nombre no puede estar vacío');
      return;
    }
    const dorsalNumero = parseInt(dorsal, 10);
    if (isNaN(dorsalNumero) || dorsalNumero < 1 || dorsalNumero > 99) {
      Alert.alert('Error', 'El dorsal debe ser un número entre 1 y 99');
      return;
    }

    setGuardando(true);
    try {
      if (jugador) {
        await updatePlayer(idJugador, {
          id: idJugador,
          name: nombre.trim(),
          number: dorsalNumero,
          position: posicion,
          stats: jugador.stats,
        });
      } else {
        await createPlayer({
          name: nombre.trim(),
          number: dorsalNumero,
          position: posicion,
          stats: {
            goles: 0,
            asistencias: 0,
            partidos: 0,
            tarjetasAmarillas: 0,
            tarjetasRojas: 0,
          },
        });
      }
      onGuardado();
      onCerrar();
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar. Comprueba la conexión con el servidor.');
    } finally {
      setGuardando(false);
    }
  };

  const eliminarJugador = () => {
    Alert.alert(
      'Eliminar jugador',
      `¿Seguro que quieres eliminar a ${jugador.name}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await deletePlayer(idJugador);
              onGuardado();
              onCerrar();
            } catch (e) {
              Alert.alert('Error', 'No se pudo eliminar el jugador.');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.flex}>
      <View style={styles.cabecera}>
        <Text style={styles.titulo}>{jugador ? 'Editar jugador' : 'Nuevo jugador'}</Text>
        <Pressable onPress={onCerrar}>
          <Text style={styles.cerrar}>✕</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.etiqueta}>Nombre</Text>
        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre completo"
          placeholderTextColor="#aaa"
        />

        <Text style={styles.etiqueta}>Dorsal</Text>
        <TextInput
          style={styles.input}
          value={dorsal}
          onChangeText={setDorsal}
          placeholder="1 – 99"
          placeholderTextColor="#aaa"
          keyboardType="number-pad"
          maxLength={2}
        />

        <Text style={styles.etiqueta}>Posición</Text>
        <View style={styles.filaPosicion}>
          {POSICIONES.map((pos) => {
            const activo = posicion === pos;
            const color = COLORES_POSICION[pos];
            return (
              <Pressable
                key={pos}
                style={[
                  styles.botonPosicion,
                  { borderColor: color },
                  activo && { backgroundColor: color },
                ]}
                onPress={() => setPosicion(pos)}
              >
                <Text style={[styles.textoPosicion, activo && { color: '#fff' }]}>
                  {pos}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={[styles.botonGuardar, guardando && styles.botonGuardarDesactivado]}
          onPress={guardarJugador}
          disabled={guardando}
        >
          <Text style={styles.textoBotonGuardar}>
            {guardando ? 'Guardando...' : 'Guardar'}
          </Text>
        </Pressable>

        {jugador && (
          <Pressable style={styles.botonEliminar} onPress={eliminarJugador}>
            <Text style={styles.textoBotonEliminar}>Eliminar jugador</Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  cabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  titulo: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1a1a2e',
  },
  cerrar: {
    fontSize: 18,
    color: '#888',
    fontWeight: '700',
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: '700',
    color: '#555',
    marginBottom: 6,
    marginTop: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    color: '#1a1a2e',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filaPosicion: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  botonPosicion: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
  },
  textoPosicion: {
    fontWeight: '800',
    fontSize: 13,
    color: '#555',
  },
  botonGuardar: {
    backgroundColor: '#2980b9',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 30,
  },
  botonGuardarDesactivado: {
    opacity: 0.6,
  },
  textoBotonGuardar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  botonEliminar: {
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1.5,
    borderColor: '#c0392b',
  },
  textoBotonEliminar: {
    color: '#c0392b',
    fontSize: 15,
    fontWeight: '700',
  },
});
