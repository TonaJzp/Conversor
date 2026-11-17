import { Conversor } from '@/components/conversor';

const metricas = [
  { nombre: 'Milímetros', valor: 0.001 },
  { nombre: 'Centímetros', valor: 0.01 },
  { nombre: 'Metros', valor: 1 },
  { nombre: 'Kilómetros', valor: 1000 },
];

const imperiales = [
  { nombre: 'Pulgadas', valor: 0.0254 },
  { nombre: 'Pies', valor: 0.3048 },
  { nombre: 'Yardas', valor: 0.9144 },
  { nombre: 'Millas', valor: 1609.344 },
];

export default function Longitud() {
  return <Conversor titulo="Longitud" metricas={metricas} imperiales={imperiales} />;
}
