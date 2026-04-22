const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <h4>University of Management and Technology</h4>
            <p>Empowering the next generation of leaders through quality education, research, and innovation.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <p>Programs<br/>Admissions<br/>Faculty<br/>Contact Us</p>
          </div>
          <div className="footer-col">
            <h4>Contact Info</h4>
            <p>123 University Road, City<br/>info@umt.edu.pk<br/>+92 123 4567890</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} University of Management and Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
