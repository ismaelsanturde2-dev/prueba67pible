/**
 * Categorías disponibles para filtrar elementos en el catálogo de "Lentos y Curiosos".
 */
export type CategoriaElemento = 'Todos' | 'Vehiculos' | 'Zonas' | 'Ediciones';

/**
 * Representa un elemento del videojuego "Lentos y Curiosos"
 * (Fiat 500 clásico low-poly perseguido por la policía con 3 minutos para escapar).
 */
export interface ElementoJuego {
  id: number;
  titulo: string;
  categoria: Exclude<CategoriaElemento, 'Todos'>;
  velocidadMaxKmh: number;
  tiempoLimiteSegundos: number;
  destacado: boolean;
  descripcion: string;
  etiquetaEstado: string;
}

/**
 * Datos del cuestionario de registro de pilotos.
 */
export interface RegistroJugador {
  nickname: string;
  email: string;
  plataforma: 'PC (Windows/Linux)' | 'Navegador Web' | 'Consola';
  aceptaNoticias: boolean;
}
