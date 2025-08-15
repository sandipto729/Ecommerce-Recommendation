import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api'

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE_URL}/products`)
      setProducts(response.data)
      setError('')
    } catch (err) {
      setError('Failed to fetch products. Please make sure the server is running.')
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push('★')
    }
    if (hasHalfStar) {
      stars.push('☆')
    }
    while (stars.length < 5) {
      stars.push('☆')
    }
    return stars.join('')
  }

  if (loading) {
    return <div className="container loading">Loading products...</div>
  }

  return (
    <div className="container">
      <div className="home-header">
        <h1 className="home-title">Welcome to RecommendShop</h1>
        <p className="home-subtitle">Discover amazing products with smart recommendations</p>
      </div>

      {error && <div className="error">{error}</div>}

      {products.length === 0 && !error ? (
        <div className="loading">
          <p>No products found. <Link to="/add-product">Add the first product!</Link></p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="product-card">
              <img 
                src={product.imageUrl || 'https://via.placeholder.com/300x200?text=No+Image'} 
                alt={product.name}
                className="product-image"
              />
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <span className="product-category">{product.category}</span>
                {product.brand && <div className="product-brand">by {product.brand}</div>}
                <div className="product-price">${parseFloat(product.price).toFixed(2)}</div>
                {product.rating && (
                  <div className="product-rating">
                    <span className="stars">{renderStars(product.rating)}</span>
                    <span>({product.rating}/5)</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home
