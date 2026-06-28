// ClearPAI — datos mock (sin backend ni lógica real)
// Todos los importes en euros.

export const user = {
  name: 'Antonio',
  monthlySubscriptionSpend: 47.97,
  monthlySavings: 18.99,
  activeSubscriptions: 6,
  activeTrials: 2,
  priceIncreases: 1,
  potentialSavings: 24.98,
}

// Evolución del gasto mensual en suscripciones (mini gráfica del dashboard)
export const spendHistory = [
  { month: 'Mar', value: 42.97 },
  { month: 'Abr', value: 45.97 },
  { month: 'May', value: 45.97 },
  { month: 'Jun', value: 47.97 },
]

// Evolución del ahorro acumulado al mes (pantalla de ahorro)
export const savingsHistory = [
  { month: 'Ene', value: 0 },
  { month: 'Feb', value: 4.99 },
  { month: 'Mar', value: 4.99 },
  { month: 'Abr', value: 12.99 },
  { month: 'May', value: 18.99 },
  { month: 'Jun', value: 18.99 },
]

export const savingsAchievements = [
  {
    title: 'Primer cobro evitado',
    description: 'Detuviste un cargo antes de que llegara.',
    done: true,
  },
  {
    title: 'Suscripción olvidada cancelada',
    description: 'Diste de baja un servicio que ya no usabas.',
    done: true,
  },
  {
    title: 'Free trial bajo control',
    description: 'Programaste un aviso antes del fin de prueba.',
    done: true,
  },
]

export const subscriptions = [
  {
    id: 'netflix',
    name: 'Netflix',
    price: 17.99,
    previousPrice: 15.99,
    frequency: 'Mensual',
    status: 'Subida detectada',
    nextCharge: '3 julio',
    detection: 'Automática',
    category: 'Entretenimiento',
    color: '#E50914',
    initial: 'N',
    history: [
      { month: 'Abril', value: 15.99 },
      { month: 'Mayo', value: 15.99 },
      { month: 'Junio', value: 17.99 },
    ],
  },
  {
    id: 'spotify',
    name: 'Spotify',
    price: 10.99,
    frequency: 'Mensual',
    status: 'Activa',
    nextCharge: '8 julio',
    detection: 'Automática',
    category: 'Música',
    color: '#1DB954',
    initial: 'S',
    history: [
      { month: 'Abril', value: 10.99 },
      { month: 'Mayo', value: 10.99 },
      { month: 'Junio', value: 10.99 },
    ],
  },
  {
    id: 'icloud',
    name: 'iCloud',
    price: 2.99,
    frequency: 'Mensual',
    status: 'Activa',
    nextCharge: '11 julio',
    detection: 'Automática',
    category: 'Cloud',
    color: '#3693F3',
    initial: 'i',
    history: [
      { month: 'Abril', value: 2.99 },
      { month: 'Mayo', value: 2.99 },
      { month: 'Junio', value: 2.99 },
    ],
  },
  {
    id: 'adobe',
    name: 'Adobe',
    price: 12.99,
    frequency: 'Mensual',
    status: 'Añadida manualmente',
    nextCharge: '15 julio',
    detection: 'Manual',
    category: 'Productividad',
    color: '#FA0F00',
    initial: 'A',
    history: [
      { month: 'Abril', value: 12.99 },
      { month: 'Mayo', value: 12.99 },
      { month: 'Junio', value: 12.99 },
    ],
  },
  {
    id: 'prime',
    name: 'Amazon Prime',
    price: 4.99,
    frequency: 'Mensual',
    status: 'Activa',
    nextCharge: '20 julio',
    detection: 'Automática',
    category: 'Compras',
    color: '#FF9900',
    initial: 'a',
    history: [
      { month: 'Abril', value: 4.99 },
      { month: 'Mayo', value: 4.99 },
      { month: 'Junio', value: 4.99 },
    ],
  },
]

export const trials = [
  {
    id: 'notion-ai',
    name: 'Notion AI',
    endsIn: '3 días',
    endDate: '1 julio',
    priceAfterTrial: 9.99,
    category: 'Productividad',
    status: 'Recordatorio programado',
    reminder: { option: '3 días antes', iso: null, date: null },
    color: '#0F172A',
    initial: 'N',
  },
  {
    id: 'duolingo-max',
    name: 'Duolingo Max',
    endsIn: '6 días',
    endDate: '4 julio',
    priceAfterTrial: 29.99,
    category: 'Educación',
    status: 'Requiere revisión',
    reminder: null,
    color: '#58CC02',
    initial: 'D',
  },
]

// Movimientos bancarios para vincular al añadir una suscripción manual
export const bankMovements = [
  { id: 'adobe-mov', merchant: 'ADOBE SYSTEMS', amount: 12.99, date: '15 junio' },
  { id: 'google-mov', merchant: 'GOOGLE STORAGE', amount: 1.99, date: '10 junio' },
  { id: 'canva-mov', merchant: 'PAYPAL *CANVA', amount: 11.99, date: '7 junio' },
]

export const categories = [
  'Entretenimiento',
  'Música',
  'Cloud',
  'Productividad',
  'Compras',
  'Educación',
  'Otros',
]
