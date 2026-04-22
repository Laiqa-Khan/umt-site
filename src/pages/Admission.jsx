import { admissionProcess, admissionDates } from '../data';
import { Calendar } from 'lucide-react';

const Admission = () => {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1 className="text-gradient">Admissions</h1>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '1rem auto 0' }}>
            Join our diverse community of learners. Here is everything you need to know 
            about our admission process and important dates.
          </p>
        </div>
      </div>

      <section className="section-padding" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="grid-2">
            
            {/* Process */}
            <div className="animate-fade-up">
              <h2 style={{ marginBottom: '2rem' }}>Admission Process</h2>
              <div className="process-steps">
                {admissionProcess.map((step) => (
                  <div key={step.id} className="step-card">
                    <div className="step-number">{step.id}</div>
                    <div>
                      <h3 style={{ marginBottom: '0.5rem' }}>{step.title}</h3>
                      <p className="text-muted">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dates */}
            <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <h2 style={{ marginBottom: '2rem' }}>Important Dates</h2>
              <div className="glass-card card-content">
                {admissionDates.map((item, index) => (
                  <div 
                    key={index} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '1rem',
                      padding: '1rem 0',
                      borderBottom: index !== admissionDates.length - 1 ? '1px solid var(--glass-border)' : 'none'
                    }}
                  >
                    <Calendar className="text-primary" size={24} />
                    <div>
                      <h4 style={{ color: 'var(--text-main)', marginBottom: '0.25rem' }}>{item.event}</h4>
                      <p className="text-secondary">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="glass-card card-content" style={{ marginTop: '2rem', background: 'rgba(37, 99, 235, 0.1)', borderColor: 'var(--primary)' }}>
                <h3>Need Help?</h3>
                <p className="text-muted" style={{ margin: '1rem 0' }}>
                  If you have any questions regarding the admission process, our counseling team is here to assist you.
                </p>
                <button className="btn btn-primary" style={{ width: '100%' }}>Contact Admissions</button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Admission;
