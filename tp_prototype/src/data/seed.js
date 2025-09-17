
const seed = [
    {
      id: 101,
      customer: 'Federico Kurozwan',
      date: new Date('2025-09-01T10:10:00'),
      status: 'pending',
      items: [
        { productId: 1, name: 'Boxer XY', quantity: 2, price: 8500 },
        { productId: 2, name: 'Auto de juguete', quantity: 1, price: 56000 }
      ]
    },
    {
      id: 102,
      customer: 'Ari Urbano',
      date: new Date('2025-09-02T15:20:00'),
      status: 'shipped',
      items: [
        { productId: 10, name: 'Camiseta del Bayern Munchen', quantity: 1, price: 32000 }
      ]
    },
    {
      id: 103,
      customer: 'Sanchez Toranzo',
      date: new Date('2025-09-05T09:00:00'),
      status: 'delivered',
      items: [
        { productId: 3, name: 'Santi Muhafra de juguete', quantity: 1, price: 74000 },
        { productId: 4, name: 'Cadena de plata', quantity: 1, price: 12000 }
      ]
    }
  ]
  
  export default seed
  