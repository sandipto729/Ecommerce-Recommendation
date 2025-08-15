import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProductDetails()
    fetchRecommendations()
  }, [id])

  const fetchProductDetails = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE_URL}/products/${id}`)
      setProduct(response.data)
      setError('')
    } catch (err) {
      setError('Failed to fetch product details.')
      console.error('Error fetching product:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchRecommendations = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products/${id}/recommendations`)
      setRecommendations(response.data)
    } catch (err) {
      console.error('Error fetching recommendations:', err)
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
    return <div className="container loading">Loading product details...</div>
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
        <Link to="/" className="btn">Back to Home</Link>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container">
        <div className="error">Product not found</div>
        <Link to="/" className="btn">Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="product-detail">
        <div className="product-detail-content">
          <div>
            <img 
              src={product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'} 
              alt={product.name}
              className="product-detail-image"
            />
          </div>
          <div className="product-detail-info">
            <h1>{product.name}</h1>
            <span className="product-category">{product.category}</span>
            {product.brand && <div className="product-brand">Brand: {product.brand}</div>}
            <div className="product-price">${parseFloat(product.price).toFixed(2)}</div>
            {product.rating && (
              <div className="product-rating">
                <span className="stars">{renderStars(product.rating)}</span>
                <span>({product.rating}/5)</span>
              </div>
            )}
            {product.description && (
              <div className="product-description">
                <h3>Description</h3>
                <p>{product.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {recommendations.length > 0 && (
        <div className="recommendations">
          <h2>Recommended Products</h2>
          <div className="products-grid">
            {recommendations.map((recProduct) => (
              <Link key={recProduct.id} to={`/product/${recProduct.id}`} className="product-card">
                <img 
                  src={recProduct.imageUrl || 'https://via.placeholder.com/300x200?text=No+Image'} 
                  alt={recProduct.name}
                  className="product-image"
                />
                <div className="product-info">
                  <h3 className="product-name">{recProduct.name}</h3>
                  <span className="product-category">{recProduct.category}</span>
                  {recProduct.brand && <div className="product-brand">by {recProduct.brand}</div>}
                  <div className="product-price">${parseFloat(recProduct.price).toFixed(2)}</div>
                  {recProduct.rating && (
                    <div className="product-rating">
                      <span className="stars">{renderStars(recProduct.rating)}</span>
                      <span>({recProduct.rating}/5)</span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <Link to="/" className="btn">Back to Home</Link>
      </div>
    </div>
  )
}

export default ProductDetail
