import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { programs } from '../data';

const Programs = () => {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1 className="text-gradient">Programs Offered</h1>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '1rem auto 0' }}>
            Explore our comprehensive range of undergraduate and graduate programs designed 
            to prepare you for a successful career.
          </p>
        </div>
      </div>

      <section className="section-padding" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="grid-3">
            {programs.map((program, index) => (
              <div 
                key={program.id} 
                className="glass-card card-content animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="program-card">
                  <div className="program-icon">{program.icon}</div>
                  <h3>{program.name}</h3>
                  <p>{program.description}</p>
                  <Link to={`/program/${program.id}`} className="btn btn-outline">
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
