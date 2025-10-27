const Footer = () => (
  <footer className="footer p-10 bg-primary text-white">
    <div>
      <h3 className="footer-title">ToyTopia</h3>
      <p>Discover fun toys from local sellers!</p>
    </div>
    <div>
      <h3 className="footer-title">Links</h3>
      <a href="/terms" className="link link-hover">Terms & Conditions</a>
      <a href="/privacy" className="link link-hover">Privacy Policy</a>
    </div>
    <div>
      <h3 className="footer-title">Follow Us</h3>
      <div className="flex gap-4">
        <a href="https://facebook.com" className="btn-circle btn">
          <img src="src/assets/react.svg" alt="Facebook" />
        </a>
        <a href="https://twitter.com" className="btn btn-circle">
         <img src="src/assets/react.svg" alt="Facebook" />
        </a>
        <a href="https://instagram.com" className="btn btn-circle">
          <img src="src/assets/react.svg" alt="Facebook" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;