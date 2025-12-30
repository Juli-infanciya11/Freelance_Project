import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';   // ✅ ADDED
import './css/HomePage.css';

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();                 // ✅ ADDED

  const categories = [
    { id: 1, name: 'Home Food & Catering', icon: '🍱', count: 820 },
    { id: 2, name: 'Fashion, Tailoring & Beauty', icon: '👗', count: 640 },
    { id: 3, name: 'Handicrafts & Handmade Products', icon: '🧶', count: 510 },
    { id: 4, name: 'Education & Skill Training', icon: '🎓', count: 970 },
    { id: 5, name: 'Home Services & Repairs', icon: '🛠️', count: 1120 },
    { id: 6, name: 'Health, Wellness & Fitness', icon: '💪', count: 760 },
    { id: 7, name: 'Events & Personal Services', icon: '🎉', count: 430 },
    { id: 8, name: 'Local & Daily Need Services', icon: '🏪', count: 890 }
  ];

  const featuredFreelancers = [
    { id: 1, name: 'Sarah Johnson', category: 'Web Development', rating: 4.9, projects: 127, image: '👩‍💻' },
    { id: 2, name: 'Mike Chen', category: 'Graphic Design', rating: 4.8, projects: 203, image: '👨‍🎨' },
    { id: 3, name: 'Emma Wilson', category: 'Content Writing', rating: 5.0, projects: 156, image: '👩‍💼' },
    { id: 4, name: 'David Brown', category: 'Video Editing', rating: 4.7, projects: 89, image: '👨‍💻' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="nav">
            <div className="logo">FreelanceHub</div>
            <nav className="nav-links">
              <a href="#home">Home</a>
              <a href="#categories">Categories</a>
              <a href="#freelancers">Find Freelancers</a>
              <a href="#about">About</a>
            </nav>
           <div className="auth-buttons">
  <button
    className="btn-secondary"
    onClick={() => navigate('/signin')}
  >
    Sign In
  </button>

  <button className="btn-primary">Get Started</button>
</div>

          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Find the Perfect Freelancer for Your Project</h1>
          <p className="hero-subtitle">Connect with talented professionals across multiple categories</p>

          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search for services (e.g., web design, content writing...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">Search</button>
          </form>

          <div className="hero-stats">
            <div className="stat">
              <h3>5,000+</h3>
              <p>Freelancers</p>
            </div>
            <div className="stat">
              <h3>10,000+</h3>
              <p>Projects Done</p>
            </div>
            <div className="stat">
              <h3>98%</h3>
              <p>Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">Explore freelancers across various specializations</p>

          <div className="category-grid">
            {categories.map((category) => (
              <div key={category.id} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.count} freelancers</p>

                {/* ✅ ONLY BUTTON LOGIC ADDED */}
                <button
                  className="category-button"
                  onClick={() => {
                    if (category.name === 'Fashion, Tailoring & Beauty') {
                      navigate('/fashion');
                    }
                  }}
                >
                  Explore
                </button>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Freelancers */}
      <section className="featured">
        <div className="container">
          <h2 className="section-title">Featured Freelancers</h2>
          <p className="section-subtitle">Top-rated professionals ready to work on your project</p>

          <div className="freelancer-grid">
            {featuredFreelancers.map((freelancer) => (
              <div key={freelancer.id} className="freelancer-card">
                <div className="freelancer-avatar">{freelancer.image}</div>
                <h3 className="freelancer-name">{freelancer.name}</h3>
                <p className="freelancer-category">{freelancer.category}</p>
                <div className="freelancer-stats">
                  <span className="rating">⭐ {freelancer.rating}</span>
                  <span className="projects">{freelancer.projects} projects</span>
                </div>
                <button className="view-profile-btn">View Profile</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Join thousands of satisfied clients and find your perfect freelancer today</p>
            <button className="cta-button">Post a Project</button>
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

export default App;
