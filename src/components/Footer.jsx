import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <div className="social">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
        </div>
        <div className="contact">
          <p>Contact: info@skycast.com</p>
        </div>
        <div className="copyright">
          <p>&copy; 2024 SkyCast. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;