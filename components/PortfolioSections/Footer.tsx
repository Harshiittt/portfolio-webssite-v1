export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-inner">
        <p>Designed &amp; built by <span>Harshit</span> · {new Date().getFullYear()}</p>
        <a href="#main-content">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
