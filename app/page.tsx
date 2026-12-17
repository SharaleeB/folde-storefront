import Link from 'next/link';
import { JournalArt } from '@/components/journal-art';

const features = [
  { no: '01', title: 'Pick your cover', copy: 'A colour, a texture, a little piece of you.' },
  { no: '02', title: 'Make room', copy: 'Choose the notebooks that make sense for your life.' },
  { no: '03', title: 'Make it yours', copy: 'Add the little details that feel like you.' },
];
export default function HomePage() {
  return <main>
    <section className="hero section-wrap">
      <div className="hero-copy"><p className="eyebrow">A little order for a beautifully full life</p><h1>Good things<br/><em>take pages.</em></h1><p className="hero-intro">A considered collection of refillable journals, thoughtfully designed to evolve with you.</p><div className="hero-actions"><Link className="button button-dark" href="/build">Build your folde <span>↗</span></Link><Link className="text-link" href="/#how-it-works">Get to know us <span>↓</span></Link></div><p className="hero-footnote">One cover. Endless possibilities.</p></div>
      <div className="hero-art-wrap"><div className="hero-art-note note-one">made to<br/>move with you</div><JournalArt /><div className="hero-art-note note-two">your life,<br/>between the lines.</div><div className="hero-index">01 / THE EVERYDAY EDIT</div></div>
    </section>
    <section className="ticker"><div>MAKE ROOM FOR YOUR THOUGHTS <b>✳</b> LIFE COMES WITH A LOT OF TABS <b>✳</b> ONE COVER, ENDLESS POSSIBILITIES <b>✳</b> MAKE ROOM FOR YOUR THOUGHTS <b>✳</b></div></section>
    <section className="intro-section section-wrap" id="how-it-works"><div className="section-kicker">THE FOLDE IDEA <span>✳</span></div><div className="intro-grid"><h2>One journal.<br/><em>Many versions</em><br/>of you.</h2><div className="intro-copy"><p>Your days aren’t one-note. Why should your notebook be?</p><p>folde is a modular journal made to keep up with everything you are — plans, big ideas, passing thoughts, lists, late-night revelations and all the little things in between.</p><Link className="text-link" href="/our-story">A little more about folde <span>↗</span></Link></div></div></section>
    <section className="how-section" id="shop"><div className="section-wrap"><div className="how-heading"><div><p className="eyebrow">THE FOLDE FORMULA</p><h2>Make it <em>your own.</em></h2></div><p>Start with a cover. Add your chapters.<br/>Change things up whenever life does.</p></div><div className="steps-grid">{features.map(f=><article className="step-card" key={f.no}><span className="step-no">{f.no}</span><div className={`step-swatch step-swatch-${f.no}`}>{f.no==='01'?'✳':f.no==='02'?'≋':'＋'}</div><h3>{f.title}</h3><p>{f.copy}</p></article>)}</div><div className="how-cta"><span>Ready when you are.</span><Link className="button button-outline" href="/build">Let's build something <span>↗</span></Link></div></div></section>
    <section className="quote-section section-wrap" id="guide"><p className="eyebrow">A NOTE TO SELF</p><h2>For all the things<br/>going on <em>in your head.</em></h2><p>And all the places you’re taking them.</p><Link className="text-link" href="/build">Find your folde <span>↗</span></Link><div className="quote-doodle">f.</div></section>
  </main>;
}
