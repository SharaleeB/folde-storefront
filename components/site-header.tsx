import Link from 'next/link';
export function SiteHeader() {
  return <>
    <div className="announcement">Good things take pages. Make yours count.</div>
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="folde home">folde<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/build">Build your journal</Link><Link href="/#shop">Shop</Link><Link href="/our-story">Our story</Link><Link href="/#guide">Journal guide</Link>
      </nav>
      <Link className="header-cart" href="/build">Your folde <span>↗</span></Link>
    </header>
  </>;
}
