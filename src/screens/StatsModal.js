import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert, ScrollView } from 'react-native';
import { updatePlayer } from '../services/api';
import FilaEstadistica from '../components/FilaEstadistica';

export default function StatsModal({ jugador, onCerrar, onGuardado }) {
  const [estadisticas, setEstadisticas] = useState({
    goles: jugador.stats.goles,
    asistencias: jugador.stats.asistencias,
    partidos: jugador.stats.partidos,
    tarjetasAmarillas: jugador.stats.tarjetasAmarillas,
    tarjetasRojas: jugador.stats.tarjetasRojas,
  });
  const [guardando, setGuardando] = useState(false);

  const cambiarEstadistica = (clave, incremento) => {
    setEstadisticas((anterior) => {
      const nuevas = {
        goles: anterior.goles,
        asistencias: anterior.asistencias,
        partidos: anterior.partidos,
        tarjetasAmarillas: anterior.tarjetasAmarillas,
        tarjetasRojas: anterior.tarjetasRojas,
      };
      nuevas[clave] = Math.max(0, (anterior[clave] ?? 0) + incremento);
      return nuevas;
    });
  };

  const guardarEstadisticas = async () => {
    setGuardando(true);
    try {
      await updatePlayer(jugador.id, {
        id: jugador.id,
        name: jugador.name,
        number: jugador.number,
        position: jugador.position,
        stats: estadisticas,
      });
      onGuardado();
      onCerrar();
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar. Comprueba la conexión con el servidor.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <View style={styles.flex}>
      <View style={styles.cabecera}>
        <Text style={styles.titulo}>Estadísticas</Text>
        <Pressable onPress={onCerrar}>
          <Text style={styles.cerrar}>✕</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.nombreJugador}>{jugador.name}</Text>
        <Text style={styles.subtitulo}>Estadísticas de temporada</Text>

        <FilaEstadistica icono="⚽" etiqueta="Goles"              valor={estadisticas.goles}             onCambiar={(i) => cambiarEstadistica('goles', i)} />
        <FilaEstadistica icono="🎯" etiqueta="Asistencias"        valor={estadisticas.asistencias}       onCambiar={(i) => cambiarEstadistica('asistencias', i)} />
        <FilaEstadistica icono="📅" etiqueta="Partidos jugados"   valor={estadisticas.partidos}          onCambiar={(i) => cambiarEstadistica('partidos', i)} />
        <FilaEstadistica icono="🟨" etiqueta="Tarjetas amarillas" valor={estadisticas.tarjetasAmarillas} onCambiar={(i) => cambiarEstadistica('tarjetasAmarillas', i)} />
        <FilaEstadistica icono="🟥" etiqueta="Tarjetas rojas"     valor={estadisticas.tarjetasRojas}     onCambiar={(i) => cambiarEstadistica('tarjetasRojas', i)} />

        <Pressable
          style={[styles.botonGuardar, guardando && styles.botonGuardarDesactivado]}
          onPress={guardarEstadisticas}
          disabled={guardando}
        >
          <Text style={styles.textoBotonGuardar}>
            {guardando ? 'Guardando...' : 'Guardar estadísticas'}
          </Text>
        </Pressable>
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
  nombreJugador: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a2e',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
    marginBottom: 28,
    marginTop: 4,
  },
  botonGuardar: {
    backgroundColor: '#2980b9',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  botonGuardarDesactivado: {
    opacity: 0.6,
  },
  textoBotonGuardar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
});
