import React, { useMemo, useState } from 'react'

import MobileShell from './components/MobileShell'
import BottomNav from './components/BottomNav'
import NotificationsSheet from './components/NotificationsSheet'
import Toast from './components/Toast'

import Dashboard from './screens/Dashboard'
import SubscriptionsList from './screens/SubscriptionsList'
import SubscriptionDetail from './screens/SubscriptionDetail'
import AddSubscription from './screens/AddSubscription'
import Trials from './screens/Trials'
import AddTrial from './screens/AddTrial'
import ScheduleTrialCancellation from './screens/ScheduleTrialCancellation'
import CancelTrial from './screens/CancelTrial'
import CancelSubscription from './screens/CancelSubscription'
import Savings from './screens/Savings'
import Settings from './screens/Settings'

import {
  user as initialUser,
  subscriptions as initialSubs,
  trials as initialTrials,
  spendHistory,
  savingsHistory as baseSavingsHistory,
  savingsAchievements,
} from './data/mockData'

// Which bottom-nav tab should be highlighted for each screen
const tabForScreen = {
  dashboard: 'dashboard',
  subscriptions: 'subscriptions',
  'subscription-detail': 'subscriptions',
  'add-subscription': 'subscriptions',
  'cancel-subscription': 'subscriptions',
  trials: 'trials',
  'add-trial': 'trials',
  'schedule-cancel': 'trials',
  'cancel-trial': 'trials',
  savings: 'savings',
  settings: 'settings',
}

export default function App() {
  const [subs, setSubs] = useState(initialSubs)
  const [trials, setTrials] = useState(initialTrials)
  const [monthlySavings, setMonthlySavings] = useState(initialUser.monthlySavings)
  const [view, setView] = useState({ name: 'dashboard', params: {} })
  const [notifOpen, setNotifOpen] = useState(false)
  const [toast, setToast] = useState('')

  function go(name, params = {}) {
    setView({ name, params })
  }

  function showToast(message) {
    setToast(message)
    setTimeout(() => setToast(''), 2200)
  }

  // ----- Mutations (mock state) -----
  function markReviewed(id) {
    setSubs((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'Activa' } : s)),
    )
    showToast('Marcada como revisada')
    go('subscriptions')
  }

  function confirmCancellation(id) {
    const sub = subs.find((s) => s.id === id)
    setSubs((prev) => prev.map((s) => (s.id === id ? { ...s, status: 'Cancelada' } : s)))
    if (sub) setMonthlySavings((v) => Math.round((v + sub.price) * 100) / 100)
  }

  // ----- Trials -----
  // Programar un recordatorio (no cancela, solo avisa)
  function scheduleReminder(id, reminder) {
    setTrials((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: 'Recordatorio programado', reminder } : t,
      ),
    )
  }

  // Cancelar la prueba: la marcamos cancelada y contamos el cobro evitado como ahorro
  function cancelTrial(id) {
    const t = trials.find((x) => x.id === id)
    setTrials((prev) => prev.map((x) => (x.id === id ? { ...x, status: 'Cancelada' } : x)))
    if (t) setMonthlySavings((v) => Math.round((v + t.priceAfterTrial) * 100) / 100)
  }

  // Mantener: la prueba pasa a ser una suscripción activa
  function keepTrial(id) {
    const t = trials.find((x) => x.id === id)
    if (!t) return
    setTrials((prev) => prev.filter((x) => x.id !== id))
    setSubs((prev) => [
      {
        id: `sub-${t.id}`,
        name: t.name,
        price: t.priceAfterTrial,
        frequency: 'Mensual',
        status: 'Activa',
        nextCharge: t.endDate,
        detection: 'Manual',
        category: t.category || 'Otros',
        color: t.color,
        initial: t.initial,
        history: [{ month: 'Ahora', value: t.priceAfterTrial }],
      },
      ...prev,
    ])
    showToast('Movida a suscripciones activas')
    go('subscriptions')
  }

  // Editar precio tras la prueba y/o fecha de fin
  function editTrial(id, changes) {
    setTrials((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)))
    showToast('Free trial actualizado')
  }

  // Añadir un free trial nuevo
  function addTrial(data) {
    setTrials((prev) => [
      { id: `trial-${Date.now()}`, status: 'Requiere revisión', reminder: null, ...data },
      ...prev,
    ])
    showToast('Free trial añadido')
  }

  // ----- Derived data -----
  const activeSubsCount = subs.filter((s) => s.status !== 'Cancelada').length
  const summary = {
    activeSubscriptions: activeSubsCount,
    activeTrials: trials.filter((t) => t.status !== 'Cancelada').length,
    priceIncreases: subs.filter((s) => s.status === 'Subida detectada').length,
    potentialSavings: initialUser.potentialSavings,
  }

  const alerts = useMemo(() => {
    const list = []
    const netflix = subs.find((s) => s.status === 'Subida detectada')
    if (netflix) {
      list.push({
        id: 'alert-' + netflix.id,
        name: netflix.name,
        initial: netflix.initial,
        color: netflix.color,
        tag: 'Subida detectada',
        tone: 'warning',
        detail: `Ha pasado de ${netflix.previousPrice.toFixed(2).replace('.', ',')} € a ${netflix.price.toFixed(2).replace('.', ',')} €.`,
        onClick: () => go('subscription-detail', { id: netflix.id }),
      })
    }
    const trial = trials.find(
      (t) => t.status === 'Requiere revisión' || t.status === 'Recordatorio programado',
    )
    if (trial) {
      list.push({
        id: 'alert-' + trial.id,
        name: trial.name,
        initial: trial.initial,
        color: trial.color,
        tag: 'Free trial',
        tone: 'blue',
        detail: `Termina en ${trial.endsIn}.`,
        onClick: () => go('trials'),
      })
    }
    return list
  }, [subs, trials])

  const dynamicUser = { ...initialUser, monthlySavings, activeSubscriptions: activeSubsCount }

  // Savings history with the live current month value
  const savingsHistory = baseSavingsHistory.map((d, i) =>
    i === baseSavingsHistory.length - 1 ? { ...d, value: monthlySavings } : d,
  )

  const activeTab = tabForScreen[view.name] || 'dashboard'

  function renderScreen() {
    switch (view.name) {
      case 'dashboard':
        return (
          <Dashboard
            user={dynamicUser}
            spendHistory={spendHistory}
            alerts={alerts}
            summary={summary}
            notifications={alerts.length}
            onBell={() => setNotifOpen(true)}
            go={go}
          />
        )
      case 'subscriptions':
        return <SubscriptionsList subscriptions={subs} go={go} />
      case 'subscription-detail':
        return (
          <SubscriptionDetail
            subscription={subs.find((s) => s.id === view.params.id)}
            go={go}
            onMarkReviewed={markReviewed}
          />
        )
      case 'add-subscription':
        return <AddSubscription go={go} />
      case 'trials':
        return <Trials trials={trials} go={go} onKeep={keepTrial} onEdit={editTrial} />
      case 'add-trial':
        return <AddTrial go={go} onSave={addTrial} />
      case 'schedule-cancel':
        return (
          <ScheduleTrialCancellation
            trial={trials.find((t) => t.id === view.params.id)}
            go={go}
            onScheduled={scheduleReminder}
          />
        )
      case 'cancel-trial':
        return (
          <CancelTrial
            trial={trials.find((t) => t.id === view.params.id)}
            go={go}
            onConfirmed={cancelTrial}
          />
        )
      case 'cancel-subscription':
        return (
          <CancelSubscription
            subscription={subs.find((s) => s.id === view.params.id)}
            go={go}
            onConfirmed={confirmCancellation}
          />
        )
      case 'savings':
        return (
          <Savings
            monthlySavings={monthlySavings}
            savingsHistory={savingsHistory}
            achievements={savingsAchievements}
          />
        )
      case 'settings':
        return <Settings user={dynamicUser} />
      default:
        return null
    }
  }

  return (
    <MobileShell>
      <div className="relative h-full overflow-hidden bg-canvas">
        {renderScreen()}
        <Toast message={toast} />
        <NotificationsSheet open={notifOpen} onClose={() => setNotifOpen(false)} />
        <BottomNav active={activeTab} onNavigate={(tab) => go(tab)} />
      </div>
    </MobileShell>
  )
}
