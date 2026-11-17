import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function Inicio() {
  return (
    <ThemedView style={styles.contenedor}>
      <ThemedText type="subtitle" style={styles.titulo}>
        Conversor de unidades
      </ThemedText>
      <ThemedText themeColor="textSecondary" style={styles.titulo}>
        Sistema métrico e imperial
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    padding: Spacing.four,
    gap: Spacing.three,
  },
  titulo: {
    textAlign: 'center',
  },
});
