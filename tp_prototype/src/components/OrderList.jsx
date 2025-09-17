import React from 'react'
import PropTypes from 'prop-types'
import OrderItem from './OrderItem.jsx'

const OrderList = React.memo(function OrderList({ orders }) {
  if (!orders.length) {
    return <p className="muted">No hay pedidos para mostrar.</p>
  }
  return (
    <div className="orders">
      {orders.map(o => (
        <OrderItem
          key={o.id}
          id={o.id}
          customer={o.customer}
          items={o.items}
          status={o.status}
          date={o.date}
        />
      ))}
    </div>
  )
})

OrderList.propTypes = {
  orders: PropTypes.arrayOf(PropTypes.object).isRequired
}

export default OrderList
