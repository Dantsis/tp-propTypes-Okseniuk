import React, { useCallback, useMemo, useState } from 'react'
import PropTypes from 'prop-types'

const emptyItem = { productId: '', name: '', quantity: 1, price: 0 }

export default function NewOrderForm({ onAdd }) {
  const [customer, setCustomer] = useState('')
  const [status, setStatus] = useState('pending')
  const [items, setItems] = useState([{ ...emptyItem }])
  const [errors, setErrors] = useState({})

  const canSubmit = useMemo(() => {
    const nameOk = customer.trim().length >= 3
    const itemsOk = items.length > 0 && items.every(it =>
      it.name.trim().length > 0 &&
      Number(it.quantity) > 0 &&
      Number(it.price) >= 0
    )
    return nameOk && itemsOk
  }, [customer, items])

  const handleItemChange = useCallback((index, field, value) => {
    setItems(prev => {
      const next = [...prev]
      next[index] = { ...next[index], [field]: field === 'name' ? value : (field === 'productId' ? Number(value) : Number(value)) }
      if (field === 'name') next[index].name = value
      return next
    })
  }, [])

  const handleAddItem = useCallback(() => {
    setItems(prev => [...prev, { ...emptyItem }])
  }, [])

  const handleRemoveItem = useCallback((idx) => {
    setItems(prev => prev.filter((_, i) => i !== idx))
  }, [])

  const validate = useCallback(() => {
    const e = {}
    if (customer.trim().length < 3) e.customer = 'Mínimo 3 caracteres'
    if (items.length === 0) e.items = 'Agregá al menos un producto'
    items.forEach((it, i) => {
      if (!it.name.trim()) e[`item_${i}_name`] = 'Nombre requerido'
      if (!(Number(it.quantity) > 0)) e[`item_${i}_quantity`] = 'Cantidad > 0'
      if (Number.isNaN(Number(it.price))) e[`item_${i}_price`] = 'Precio numérico'
    })
    setErrors(e)
    return Object.keys(e).length === 0
  }, [customer, items])

  const onSubmit = useCallback((ev) => {
    ev.preventDefault()
    if (!validate()) return

    const normalizedItems = items.map((it, i) => ({
      productId: Number(it.productId) || i + 1,
      name: it.name.trim(),
      quantity: Number(it.quantity),
      price: Number(it.price)
    }))

    const newOrder = {
      customer: customer.trim(),
      items: normalizedItems,
      status,
      date: new Date()
    }

    onAdd(newOrder)


    setCustomer('')
    setStatus('pending')
    setItems([{ ...emptyItem }])
    setErrors({})
  }, [customer, items, onAdd, status, validate])

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__row">
        <label>Cliente</label>
        <input
          value={customer}
          onChange={e => setCustomer(e.target.value)}
          placeholder="Nombre del cliente"
        />
        {errors.customer && <span className="error">{errors.customer}</span>}
      </div>

      <div className="form__row">
        <label>Estado</label>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="pending">pending</option>
          <option value="shipped">shipped</option>
          <option value="delivered">delivered</option>
        </select>
      </div>

      <div className="form__row">
        <label>Productos</label>
        {errors.items && <span className="error">{errors.items}</span>}
      </div>

      {items.map((it, idx) => (
        <div className="item-row" key={idx}>
          <input
            type="number"
            min="1"
            placeholder="ID"
            value={it.productId}
            onChange={e => handleItemChange(idx, 'productId', e.target.value)}
            title="productId (opcional)"
          />
          <input
            placeholder="Nombre"
            value={it.name}
            onChange={e => handleItemChange(idx, 'name', e.target.value)}
          />
          <input
            type="number"
            min="1"
            placeholder="Cantidad"
            value={it.quantity}
            onChange={e => handleItemChange(idx, 'quantity', e.target.value)}
          />
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Precio"
            value={it.price}
            onChange={e => handleItemChange(idx, 'price', e.target.value)}
          />
          <button type="button" className="btn btn--ghost" onClick={() => handleRemoveItem(idx)}>Quitar</button>

          {errors[`item_${idx}_name`] && <span className="error">{errors[`item_${idx}_name`]}</span>}
          {errors[`item_${idx}_quantity`] && <span className="error">{errors[`item_${idx}_quantity`]}</span>}
          {errors[`item_${idx}_price`] && <span className="error">{errors[`item_${idx}_price`]}</span>}
        </div>
      ))}

      <div className="form__actions">
        <button type="button" className="btn btn--ghost" onClick={handleAddItem}>+ Agregar ítem</button>
        <button type="submit" className="btn" disabled={!canSubmit}>Crear pedido</button>
      </div>
    </form>
  )
}

NewOrderForm.propTypes = {
  onAdd: PropTypes.func
}
