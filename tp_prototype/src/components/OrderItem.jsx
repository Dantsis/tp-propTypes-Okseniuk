import React from 'react'
import PropTypes from 'prop-types'


const money = (n) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(n)

const ItemsTable = React.memo(function ItemsTable({ items }) {
  const subtotal = items.reduce((acc, it) => acc + it.quantity * it.price, 0)
  return (
    <div className="items">
      <table>
        <thead>
          <tr>
            <th>Producto</th><th>Cant.</th><th>Precio</th><th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.productId}>
              <td>{it.name}</td>
              <td>{it.quantity}</td>
              <td>{money(it.price)}</td>
              <td>{money(it.quantity * it.price)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3} style={{ textAlign: 'right', fontWeight: 600 }}>Total</td>
            <td style={{ fontWeight: 700 }}>{money(subtotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
})

export default function OrderItem({
  id,
  customer = 'Cliente',
  items = [],
  status = 'pending',
  date = new Date()
}) {
  return (
    <article className="order">
      <header className="order__head">
        <div>
          <h3>Pedido #{id}</h3>
          <p><strong>Cliente:</strong> {customer}</p>
        </div>
        <div className={`badge badge--${status}`}>{status}</div>
      </header>
      <p className="muted">
        <strong>Fecha:</strong> {date.toLocaleString()}
      </p>
      <ItemsTable items={items} />
    </article>
  )
}


const quantityGreaterThanZero = (props, propName, componentName) => {
  const v = props[propName]
  if (typeof v !== 'number' || Number.isNaN(v)) {
    return new Error(`${componentName}: "${propName}" debe ser un número`)
  }
  if (v <= 0) {
    return new Error(`${componentName}: "${propName}" debe ser mayor a 0`)
  }
}

const minLen = (min) => (props, propName, componentName) => {
  const v = props[propName]
  if (typeof v !== 'string') {
    return new Error(`${componentName}: "${propName}" debe ser string`)
  }
  if (v.trim().length < min) {
    return new Error(`${componentName}: "${propName}" debe tener al menos ${min} caracteres`)
  }
}

OrderItem.propTypes = {
  id: PropTypes.number.isRequired,
  customer: minLen(3), 
  items: PropTypes.arrayOf(PropTypes.exact({
    productId: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    quantity: quantityGreaterThanZero, 
    price: PropTypes.number.isRequired
  })).isRequired,
  status: PropTypes.oneOf(['pending', 'shipped', 'delivered']),
  date: PropTypes.instanceOf(Date)
}
