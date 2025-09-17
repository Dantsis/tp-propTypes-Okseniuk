import React, { useMemo, useCallback, useState } from 'react'
import OrderList from './components/OrderList.jsx'
import OrderFilter from './components/OrderFilter.jsx'
import OrderStats from './components/OrderStats.jsx'
import NewOrderForm from './components/NewOrderForm.jsx'
import seed from './data/seed.js'

export default function App() {
  const [orders, setOrders] = useState(seed)
  const [filter, setFilter] = useState('all')

  const filteredOrders = useMemo(() => {
    if (filter === 'all') return orders
    return orders.filter(o => o.status === filter)
  }, [orders, filter])

  const stats = useMemo(() => {
    const total = orders.length
    const pending = orders.filter(o => o.status === 'pending').length
    const shipped = orders.filter(o => o.status === 'shipped').length
    const delivered = orders.filter(o => o.status === 'delivered').length
    return { total, pending, shipped, delivered }
  }, [orders])

  const handleFilterChange = useCallback((value) => {
    setFilter(value)
  }, [])

  const handleAddOrder = useCallback((newOrder) => {
    const nextId = orders.length ? Math.max(...orders.map(o => o.id)) + 1 : 1
    setOrders(prev => [{ ...newOrder, id: nextId }, ...prev])
    setFilter('all')
  }, [orders])

  return (
    <div className="container">
      <header>
        <h1>StankMail — Gestión de Pedidos</h1>
      </header>

      <section className="dashboard">
        <div className="panel">
          <h2>Filtros</h2>
          <OrderFilter filter={filter} onChange={handleFilterChange} />
        </div>

        <div className="panel">
          <h2>Estadísticas</h2>
          <OrderStats
            total={stats.total}
            pending={stats.pending}
            shipped={stats.shipped}
            delivered={stats.delivered}
          />
        </div>
      </section>

      <section className="panel">
        <h2>Nuevo Pedido</h2>
        <NewOrderForm onAdd={handleAddOrder} />
      </section>

      <section className="panel">
        <h2>Lista de Pedidos</h2>
        <OrderList orders={filteredOrders} />
      </section>
    </div>
  )
}

