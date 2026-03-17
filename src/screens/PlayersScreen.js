import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Modal,
} from 'react-native';
import PlayerCard from '../components/PlayerCard';
import FilterBar from '../components/FilterBar';
import { getPlayers } from '../services/api';
import EditPlayerModal from './EditPlayerModal';
import StatsModal from './StatsModal';

export default function PlayersScreen() {
  const [jugadores, setJugadores] = useState([]);
  const [filtro, setFiltro] = useState('Todos');
  const [cargando, setCargando] = useState(true);
  const [recargando, setRecargando] = useState(false);

  const [jugadorSeleccionado, setJugadorSeleccionado] = useState(null);
  const [modalEditarVisible, setModalEditarVisible] = useState(false);
  const [modalStatsVisible, setModalStatsVisible] = useState(false);

  const cargarJugadores = async () => {
    try {
      const datos = await getPlayers();
      setJugadores(datos);
    } catch (e) {
      console.error('Error cargando jugadores:', e);
    } finally {
      setCargando(false);
      setRecargando(false);
    }
  };

  useEffect(() => {
    cargarJugadores();
  }, []);

  const alRecargar = () => {
    setRecargando(true);
    cargarJugadores();
  };

  const abrirEditar = (jugador) => {
    setJugadorSeleccionado(jugador);
    setModalEditarVisible(true);
  };

  const abrirStats = (jugador) => {
    setJugadorSeleccionado(jugador);
    setModalStatsVisible(true);
  };

  const jugadoresFiltrados =
    filtro === 'Todos' ? jugadores : jugadores.filter((j) => j.position === filtro);

  if (cargando) {
    return (
      <View style={styles.centrado}>
        <ActivityIndicator size="large" color="#2980b9" />
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <FilterBar selected={filtro} onSelect={setFiltro} />
      <FlatList
        data={jugadoresFiltrados}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <PlayerCard
            player={item}
            onEdit={() => abrirEditar(item)}
            onStats={() => abrirStats(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay jugadores en esta posición</Text>
        }
        contentContainerStyle={styles.lista}
        refreshControl={
          <RefreshControl refreshing={recargando} onRefresh={alRecargar} />
        }
      />

      <Pressable style={styles.botonFlotante} onPress={() => abrirEditar(null)}>
        <Text style={styles.textoBotonFlotante}>+</Text>
      </Pressable>

      <Modal visible={modalEditarVisible} animationType="slide">
        <EditPlayerModal
          jugador={jugadorSeleccionado}
          onCerrar={() => setModalEditarVisible(false)}
          onGuardado={cargarJugadores}
        />
      </Modal>

      <Modal visible={modalStatsVisible} animationType="slide">
        <StatsModal
          jugador={jugadorSeleccionado}
          onCerrar={() => setModalStatsVisible(false)}
          onGuardado={cargarJugadores}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  centrado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lista: {
    paddingBottom: 90,
    paddingTop: 4,
  },
  vacio: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888',
    fontSize: 15,
  },
  botonFlotante: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#2980b9',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  textoBotonFlotante: {
    color: '#fff',
    fontSize: 30,
    lineHeight: 32,
    fontWeight: '300',
  },
});
