import Link from 'next/link';
export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-top"><div><Link className="wordmark footer-mark" href="/">folde<span>.</span></Link><p>For all the things going on in your head.</p></div><div className="footer-links"><Link href="/build">Build your journal</Link><Link href="/our-story">Our story</Link><Link href="/#guide">Journal guide</Link><a href="mailto:hello@folde.co.za">Get in touch</a></div><div className="footer-note">One cover.<br/>Endless possibilities.</div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} folde</span><span>Made for your everyday, and everything in between.</span><span>South Africa</span></div>
  </footer>;
}
