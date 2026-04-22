import { faculty } from '../data';

const Faculty = () => {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1 className="text-gradient">Our Faculty</h1>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '1rem auto 0' }}>
            Learn from our distinguished professors and industry experts who are 
            dedicated to academic excellence and student success.
          </p>
        </div>
      </div>

      <section className="section-padding" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="grid-4">
            {faculty.map((member, index) => (
              <div 
                key={member.id} 
                className="glass-card faculty-card animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="faculty-img"
                  loading="lazy"
                />
                <div className="faculty-info">
                  <h3>{member.name}</h3>
                  <div className="faculty-designation">{member.designation}</div>
                  <div className="faculty-expertise">{member.expertise}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faculty;
