export interface SiteFooterLabels {
  disclaimer: string;
  sourceLine: string;
  links: {
    methodology: string;
    about: string;
    privacy: string;
    corrections: string;
    contact: string;
  };
}

interface SiteFooterProps {
  labels: SiteFooterLabels;
}

export function SiteFooter({ labels }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-disclaimer">{labels.disclaimer}</p>
        <div className="footer-links">
          <a href="/methodology/">{labels.links.methodology}</a>
          <a href="/about/">{labels.links.about}</a>
          <a href="/privacy/">{labels.links.privacy}</a>
          <a href="/corrections/">{labels.links.corrections}</a>
          <a href="/contact/">{labels.links.contact}</a>
          <span aria-hidden="true">·</span>
          <span>{labels.sourceLine}</span>
        </div>
      </div>
    </footer>
  );
}
