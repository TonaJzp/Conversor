import { Conversor } from '@/components/conversor';

const metricas = [
  { nombre: 'Miligramos', valor: 0.001 },
  { nombre: 'Gramos', valor: 1 },
  { nombre: 'Kilogramos', valor: 1000 },
];

const imperiales = [
  { nombre: 'Onzas', valor: 28.349523125 },
  { nombre: 'Libras', valor: 453.59237 },
];

export default function Peso() {
  return <Conversor titulo="Peso" metricas={metricas} imperiales={imperiales} />;
}
