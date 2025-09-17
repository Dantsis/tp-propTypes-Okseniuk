import React from 'react'
import PropTypes from 'prop-types'

export default function OrderFilter({ filter = 'all', onChange }) {
  return (
    <div className="filter">
      <label htmlFor="filter">Estado:</label>
      <select
        id="filter"
        value={filter}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="all">Todos</option>
        <option value="pending">pending</option>
        <option value="shipped">shipped</option>
        <option value="delivered">delivered</option>
      </select>
    </div>
  )
}

OrderFilter.propTypes = {
  filter: PropTypes.oneOf(['all', 'pending', 'shipped', 'delivered']),
  onChange: PropTypes.func
}
