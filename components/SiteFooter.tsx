export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <img
          className="footer-logo"
          src="/logo-full.png"
          alt="We3Care Services. Support, empower, thrive."
          width={1600}
          height={1223}
        />
        <div className="footer-meta">
          <p>
            We3Care Services Limited
            <br />
            Suite 132, Challenge House, 616 Mitcham Road, Croydon, CR0 3AA
            <br />
            Company number 17554343. Registered in England and Wales.
          </p>
          <p>
            Personal care is regulated in England. Care Quality Commission
            registration will be published here when it is in place. Until
            then, this site describes the support We3Care intends to offer.
          </p>
          <p>
            Photographs via{" "}
            <a href="https://www.pexels.com/license/">Pexels</a>: cottonbro
            studio, Mike Jones, and the Centre for Ageing Better. They are not
            pictures of We3Care clients, colleagues or homes.
          </p>
          <nav className="footer-links" aria-label="Footer">
            <a href="/privacy">Privacy</a>
            <a href="/accessibility">Accessibility</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
