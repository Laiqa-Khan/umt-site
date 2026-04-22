import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, Book } from 'lucide-react';
import { programs } from '../data';

const ProgramDetail = () => {
  const { id } = useParams();
  const program = programs.find(p => p.id === id);

  if (!program) {
    return (
      <div className="container section-padding" style={{ textAlign: 'center' }}>
        <h2>Program not found</h2>
        <Link to="/programs" className="btn btn-primary" style={{ marginTop: '2rem' }}>
          <ArrowLeft size={18} /> Back to Programs
        </Link>
      </div>
    );
  }

  return (
    <div className="container section-padding animate-fade-up">
      <Link to="/programs" className="btn btn-outline" style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Back to Programs
      </Link>

      <div className="glass-card card-content">
        <div className="detail-header">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{program.icon}</div>
          <h1 className="text-gradient">{program.name}</h1>
          <p className="text-muted" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
            {program.description}
          </p>
          
          <div className="detail-meta">
            <div className="meta-item">
              <Clock className="text-secondary" />
              <span><strong>Duration:</strong> {program.duration}</span>
            </div>
            <div className="meta-item">
              <CheckCircle className="text-secondary" />
              <span><strong>Eligibility:</strong> {program.eligibility}</span>
            </div>
          </div>
        </div>

        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Book className="text-primary" /> Key Subjects
          </h2>
          <ul className="subject-list">
            {program.keySubjects.map((subject, index) => (
              <li key={index}>{subject}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetail;
