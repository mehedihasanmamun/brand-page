const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="para">
          <h3>ShoeBrand</h3>
          <p>Your feet deserve the best comfort.</p>
        </div>

        <ul className="footer-menu">
          <li>Home</li>
          <li>Products</li>
          <li>Support</li>
          <li>Contact</li>
        </ul>

        <div className="social">
          <img src="/public/images/OIP.webp" alt="fb" />
          <img src="/public/images/instagram-logo-3d-illustration-free-png.webp" alt="ig" />
          <img src="/public/images/3d-twitter-logo-isolated-3d-rendering_59951-115.avif" alt="tw" />
        </div>
      </div>

      <p className="copyright">
        © 2025 ShoeBrand. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
