import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './css/FashionPage.css';

const FashionPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  
  const [freelancers, setFreelancers] = useState([
    {
      id: 1,
      name: 'Anjali Reddy',
      image: '👗',
      specialty: 'Bridal Tailoring & Alterations',
      rating: 4.9,
      reviews: 187,
      completedOrders: 245,
      price: '₹800-2000/outfit',
      location: 'Hyderabad, India',
      experience: '8 years',
      description: 'Expert in bridal wear alterations, custom stitching, and designer outfit tailoring.',
      skills: ['Bridal Wear', 'Custom Stitching', 'Alterations', 'Designer Outfits']
    },
    {
      id: 2,
      name: 'Kavya Menon',
      image: '🪡',
      specialty: 'Embroidery & Handloom',
      rating: 5.0,
      reviews: 142,
      completedOrders: 198,
      price: '₹1000-3000/piece',
      location: 'Chennai, India',
      experience: '6 years',
      description: 'Traditional handloom weaving and intricate embroidery work specialist.',
      skills: ['Hand Embroidery', 'Handloom', 'Traditional Work', 'Zardozi']
    },
    {
      id: 3,
      name: 'Riya Sharma',
      image: '💄',
      specialty: 'Bridal Makeup Artist',
      rating: 4.8,
      reviews: 234,
      completedOrders: 312,
      price: '₹5000-15000/event',
      location: 'Mumbai, India',
      experience: '5 years',
      description: 'Professional bridal makeup artist specializing in HD makeup and hairstyling.',
      skills: ['Bridal Makeup', 'HD Makeup', 'Hairstyling', 'Airbrush']
    },
    {
      id: 4,
      name: 'Meera Patel',
      image: '🌿',
      specialty: 'Mehendi Artist',
      rating: 4.9,
      reviews: 198,
      completedOrders: 267,
      price: '₹1500-5000/event',
      location: 'Ahmedabad, India',
      experience: '7 years',
      description: 'Traditional and contemporary mehendi designs for all occasions.',
      skills: ['Bridal Mehendi', 'Arabic Design', 'Contemporary', 'Traditional']
    }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    experience: '',
    location: '',
    price: '',
    description: '',
    skills: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newFreelancer = {
      id: freelancers.length + 1,
      name: formData.name,
      image: '👤',
      specialty: formData.specialty,
      rating: 0,
      reviews: 0,
      completedOrders: 0,
      price: formData.price,
      location: formData.location,
      experience: formData.experience,
      description: formData.description,
      skills: formData.skills.split(',').map(s => s.trim())
    };

    setFreelancers([...freelancers, newFreelancer]);
    setShowForm(false);
    setFormData({
      name: '',
      specialty: '',
      experience: '',
      location: '',
      price: '',
      description: '',
      skills: ''
    });
  };

  const categoryInfo = {
    title: 'Fashion, Tailoring & Beauty',
    icon: '✨',
    description: 'Discover talented fashion designers, tailors, makeup artists, and beauty professionals for all your style needs.',
    totalFreelancers: freelancers.length
  };

  return (
    <div className="category-page">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="nav">
            <Link to="/" className="logo">FreelanceHub</Link>
            <nav className="nav-links">
              <Link to="/">Home</Link>
              <a href="#categories">Categories</a>
              <a href="#about">About</a>
            </nav>
            <div className="auth-buttons">
              <Link to="/login">
                <button className="btn-secondary">Sign In</button>
              </Link>
              <button className="btn-primary">Get Started</button>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/">Home</Link> / <span>Fashion, Tailoring & Beauty</span>
        </div>
      </div>

      {/* Category Header */}
      <section className="category-header">
        <div className="container">
          <div className="category-info">
            <div className="category-icon-large">{categoryInfo.icon}</div>
            <div>
              <h1 className="category-title">{categoryInfo.title}</h1>
              <p className="category-description">{categoryInfo.description}</p>
              <p className="total-freelancers">{categoryInfo.totalFreelancers} freelancers available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Post Service Button */}
      <section className="post-section">
        <div className="container">
          <button 
            className="btn-post"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Close Form' : '+ Post Your Service'}
          </button>
        </div>
      </section>

      {/* Form Section */}
      {showForm && (
        <section className="form-section">
          <div className="container">
            <div className="form-card">
              <h2 className="form-title">Post Your Fashion/Beauty Service</h2>
              <form onSubmit={handleSubmit} className="service-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Specialty *</label>
                    <input
                      type="text"
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="e.g., Bridal Makeup Artist"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Experience *</label>
                    <input
                      type="text"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="e.g., 5 years"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location *</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="City, State"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Price Range *</label>
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., ₹500-1000/service"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="form-input form-textarea"
                    placeholder="Describe your services and expertise..."
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Skills (comma separated) *</label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., Bridal Makeup, HD Makeup, Hairstyling"
                    required
                  />
                </div>

                <button type="submit" className="btn-submit">
                  Submit Service
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* Filters Section */}
      <section className="filters-section">
        <div className="container">
          <div className="filters">
            <div className="filter-group">
              <label>Service Type:</label>
              <select value={selectedFilter} onChange={(e) => setSelectedFilter(e.target.value)}>
                <option value="all">All Services</option>
                <option value="tailoring">Tailoring</option>
                <option value="makeup">Makeup</option>
                <option value="mehendi">Mehendi</option>
                <option value="embroidery">Embroidery</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Price Range:</label>
              <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                <option value="all">All Prices</option>
                <option value="budget">Budget (₹500-1000)</option>
                <option value="moderate">Moderate (₹1000-3000)</option>
                <option value="premium">Premium (₹3000+)</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Sort By:</label>
              <select>
                <option value="recommended">Recommended</option>
                <option value="rating">Top Rated</option>
                <option value="orders">Most Orders</option>
                <option value="price-low">Price: Low to High</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Freelancers Grid */}
      <section className="freelancers-section">
        <div className="container">
          <div className="freelancers-grid">
            {freelancers.map((freelancer) => (
              <div key={freelancer.id} className="freelancer-card-detailed">
                <div className="freelancer-card-header">
                  <div className="freelancer-avatar-large">{freelancer.image}</div>
                  <div className="freelancer-basic-info">
                    <h3 className="freelancer-name">{freelancer.name}</h3>
                    <p className="freelancer-specialty">{freelancer.specialty}</p>
                    {freelancer.rating > 0 ? (
                      <div className="freelancer-rating">
                        <span className="rating-stars">⭐ {freelancer.rating}</span>
                        <span className="rating-reviews">({freelancer.reviews} reviews)</span>
                      </div>
                    ) : (
                      <span className="new-badge">New</span>
                    )}
                  </div>
                </div>

                <div className="freelancer-card-body">
                  <p className="freelancer-description">{freelancer.description}</p>
                  
                  <div className="freelancer-skills">
                    {freelancer.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>

                  <div className="freelancer-details">
                    <div className="detail-item">
                      <span className="detail-icon">📍</span>
                      <span>{freelancer.location}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">⏱️</span>
                      <span>{freelancer.experience}</span>
                    </div>
                    {freelancer.completedOrders > 0 && (
                      <div className="detail-item">
                        <span className="detail-icon">✅</span>
                        <span>{freelancer.completedOrders} orders</span>
                      </div>
                    )}
                  </div>

                  <div className="freelancer-price">
                    <span className="price-label">Starting from</span>
                    <span className="price-amount">{freelancer.price}</span>
                  </div>
                </div>

                <div className="freelancer-card-footer">
                  <button className="btn-contact">Contact</button>
                  <button className="btn-order">Order Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose">
        <div className="container">
          <h2>Why Choose Our Fashion & Beauty Services?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">✨</div>
              <h3>Expert Professionals</h3>
              <p>Skilled artisans and beauty experts with years of experience</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💎</div>
              <h3>Quality Work</h3>
              <p>Premium quality materials and exceptional craftsmanship</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🎨</div>
              <h3>Custom Designs</h3>
              <p>Personalized designs tailored to your preferences</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">⏰</div>
              <h3>On-Time Service</h3>
              <p>Punctual delivery for all your special occasions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>FreelanceHub</h3>
              <p>Connecting talent with opportunity</p>
            </div>
            <div className="footer-section">
              <h4>For Clients</h4>
              <a href="#post">Post a Project</a>
              <a href="#find">Find Freelancers</a>
              <a href="#how">How it Works</a>
            </div>
            <div className="footer-section">
              <h4>For Freelancers</h4>
              <a href="#join">Join as Freelancer</a>
              <a href="#browse">Browse Projects</a>
              <a href="#resources">Resources</a>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <a href="#about">About Us</a>
              <a href="#contact">Contact</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 FreelanceHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FashionPage;