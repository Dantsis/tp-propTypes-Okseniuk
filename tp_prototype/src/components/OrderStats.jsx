import React from 'react'
import PropTypes from 'prop-types'

export default function OrderStats({ total, pending, shipped, delivered }) {
  return (
    <div className="stats">
      <div className="stat"><span className="stat__num">{total}</span><span className="stat__label">Total</span></div>
      <div className="stat"><span className="stat__num">{pending}</span><span className="stat__label">Pending</span></div>
      <div className="stat"><span className="stat__num">{shipped}</span><span className="stat__label">Shipped</span></div>
      <div className="stat"><span className="stat__num">{delivered}</span><span className="stat__label">Delivered</span></div>
    </div>
  )
}

OrderStats.propTypes = {
  total: PropTypes.number.isRequired,
  pending: PropTypes.number.isRequired,
  shipped: PropTypes.number.isRequired,
  delivered: PropTypes.number.isRequired
}
