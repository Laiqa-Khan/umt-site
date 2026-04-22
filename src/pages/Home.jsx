import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, BookOpen, Globe } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="text-gradient">Welcome to the University of Management and Technology</h1>
            <p>
              Discover your potential with our world-class programs, distinguished faculty, 
              and state-of-the-art facilities. Shape your future at UMT.
            </p>
            <div className="hero-buttons">
              <Link to="/programs" className="btn btn-primary">
                Explore Programs <ArrowRight size={18} />
              </Link>
              <Link to="/admission" className="btn btn-outline">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="section-padding">
        <div className="container">
          <div className="section-title animate-fade-up">
            <h2>Why Choose UMT?</h2>
            <p>We provide a comprehensive educational experience that prepares you for the challenges of tomorrow.</p>
          </div>
          <div className="grid-4">
            <div className="glass-card card-content animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <div className="program-icon"><Award /></div>
              <h3>Excellence</h3>
              <p className="text-muted">Ranked among top universities for academic excellence and research output.</p>
            </div>
            <div className="glass-card card-content animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <div className="program-icon"><Users /></div>
              <h3>Expert Faculty</h3>
              <p className="text-muted">Learn from distinguished professors and industry professionals.</p>
            </div>
            <div className="glass-card card-content animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <div className="program-icon"><Globe /></div>
              <h3>Global Network</h3>
              <p className="text-muted">Connect with alumni worldwide and access international opportunities.</p>
            </div>
            <div className="glass-card card-content animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <div className="program-icon"><BookOpen /></div>
              <h3>Modern Curriculum</h3>
              <p className="text-muted">Industry-aligned programs designed for modern career paths.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
