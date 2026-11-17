import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function Conversor({ titulo, metricas, imperiales }) {
  const theme = useTheme();
  const [cantidad, setCantidad] = useState('');
  const [origen, setOrigen] = useState(metricas[0]);
  const [abierto, setAbierto] = useState(false);

  const numero = parseFloat(cantidad.replace(',', '.'));
  const unidades = metricas.concat(imperiales);
  const destino = metricas.includes(origen) ? imperiales : metricas;

  function elegir(unidad) {
    setOrigen(unidad);
    setAbierto(false);
  }

  return (
    <SafeAreaView style={[styles.pantalla, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.contenedor}>
        <ThemedText type="subtitle">{titulo}</ThemedText>

        <ThemedView type="backgroundElement" style={styles.campo}>
          <TextInput
            style={[styles.entrada, { color: theme.text }]}
            keyboardType="numeric"
            placeholder="Cantidad"
            placeholderTextColor={theme.textSecondary}
            value={cantidad}
            onChangeText={setCantidad}
          />
          <Pressable
            style={[styles.selector, { borderColor: theme.backgroundSelected }]}
            onPress={() => setAbierto(!abierto)}>
            <ThemedText>{origen.nombre} ▾</ThemedText>
          </Pressable>
        </ThemedView>

        {abierto && (
          <ThemedView type="backgroundElement" style={styles.lista}>
            {unidades.map((unidad) => (
              <Pressable key={unidad.nombre} style={styles.opcion} onPress={() => elegir(unidad)}>
                <ThemedText type={unidad === origen ? 'smallBold' : 'small'}>
                  {unidad.nombre}
                </ThemedText>
              </Pressable>
            ))}
          </ThemedView>
        )}

        {!isNaN(numero) && (
          <>
            <ThemedText type="smallBold">Resultado</ThemedText>
            {destino.map((unidad) => (
              <ThemedView key={unidad.nombre} type="backgroundElement" style={styles.fila}>
                <ThemedText>{unidad.nombre}</ThemedText>
                <ThemedText>{Number(((numero * origen.valor) / unidad.valor).toPrecision(6))}</ThemedText>
              </ThemedView>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
  },
  contenedor: {
    padding: Spacing.four,
    paddingBottom: 120,
    gap: Spacing.three,
  },
  campo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.three,
  },
  entrada: {
    flex: 1,
    fontSize: 18,
    padding: Spacing.three,
  },
  selector: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderLeftWidth: 1,
  },
  lista: {
    borderRadius: Spacing.three,
    paddingVertical: Spacing.two,
  },
  opcion: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
});
