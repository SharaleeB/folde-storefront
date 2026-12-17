'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { JournalArt } from '@/components/journal-art';
import { capacities, covers, elastics, extras } from '@/lib/options';

export default function BuildPage() {
  const [coverId, setCoverId] = useState(covers[0].id);
  const [capacityId, setCapacityId] = useState(capacities[1].id);
  const [elasticId, setElasticId] = useState(elastics[1].id);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [personalisation, setPersonalisation] = useState('');
  const cover = useMemo(() => covers.find(x => x.id === coverId)!, [coverId]);
  const elastic = useMemo(() => elastics.find(x => x.id === elasticId)!, [elasticId]);
  const capacity = useMemo(() => capacities.find(x => x.id === capacityId)!, [capacityId]);
  const toggleExtra = (id: string) => setSelectedExtras(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id]);
  const saveDesign = () => {
    const design = { cover: cover.name, material: cover.material, capacity: capacity.name, elastic: elastic.name, extras: selectedExtras, personalisation };
    window.localStorage.setItem('folde-design-preview', JSON.stringify(design));
    window.alert('Your design has been saved in this browser preview. Shopify cart and checkout will be connected in a later build stage.');
  };
  return <main className="builder-page">
    <div className="builder-heading"><p className="eyebrow">THE CUSTOM JOURNAL STUDIO</p><h1>Let's build<br/><em>something.</em></h1><p>One cover, a few thoughtful choices, and a journal that feels like yours.</p></div>
    <div className="builder-layout"><div className="builder-preview"><div className="preview-label"><span>YOUR FOLDE IS TAKING SHAPE</span><span>LIVE PREVIEW</span></div><JournalArt cover={cover.colour} elastic={elastic.colour} count={capacityId==='three'?3:capacityId==='five'?5:7}/><div className="preview-caption"><span>{cover.name} / {capacity.name}</span><span>01 — YOUR DESIGN</span></div><div className="preview-personalisation">{personalisation.trim() ? `“${personalisation.trim().toUpperCase()}”` : 'MADE JUST THE WAY YOU LIKE IT'}</div></div>
      <div className="builder-controls">
        <div className="builder-step"><div className="builder-step-head"><span>01</span><div><h2>Choose your cover</h2><p>Start with the outside.</p></div></div><div className="swatch-grid">{covers.map(c=><button key={c.id} className={`swatch-option ${coverId===c.id?'selected':''}`} onClick={()=>setCoverId(c.id)} aria-pressed={coverId===c.id}><i style={{background:c.colour}}/><span>{c.name}</span><small>{c.material}</small></button>)}</div></div>
        <div className="builder-step"><div className="builder-step-head"><span>02</span><div><h2>Find your capacity</h2><p>How many notebooks are coming along?</p></div></div><div className="capacity-options">{capacities.map(c=><button key={c.id} onClick={()=>setCapacityId(c.id)} className={`capacity-option ${capacityId===c.id?'selected':''}`} aria-pressed={capacityId===c.id}><span>{c.name}</span><small>{c.detail}</small><b>{c.id==='three'?'03':c.id==='five'?'05':'07'}</b></button>)}</div></div>
        <div className="builder-step"><div className="builder-step-head"><span>03</span><div><h2>Pick your elastic</h2><p>A little contrast, or a perfect match.</p></div></div><div className="elastic-options">{elastics.map(e=><button key={e.id} onClick={()=>setElasticId(e.id)} className={`elastic-option ${elasticId===e.id?'selected':''}`} aria-label={e.name} aria-pressed={elasticId===e.id} title={e.name}><i style={{background:e.colour}}/></button>)}</div><p className="selected-label">{elastic.name}</p></div>
        <div className="builder-step"><div className="builder-step-head"><span>04</span><div><h2>The little details</h2><p>It's always the details.</p></div></div><div className="extra-options">{extras.map(x=><label key={x.id} className="extra-option"><input type="checkbox" checked={selectedExtras.includes(x.id)} onChange={()=>toggleExtra(x.id)}/><span>{x.label}</span><b>＋</b></label>)}</div>{selectedExtras.includes('emboss')&&<label className="personalise-field">What should we emboss?<input maxLength={14} value={personalisation} onChange={e=>setPersonalisation(e.target.value)} placeholder="Your initials or name"/><small>Up to 14 characters</small></label>}</div>
        <div className="builder-summary"><p>YOUR FOLDE, SO FAR</p><strong>{cover.name} · {capacity.name}</strong><span>{elastic.name} elastic · {selectedExtras.length} extras selected</span><div className="summary-price">Pricing will appear here once our launch collection is finalised.</div><button className="button button-dark button-full" type="button" onClick={saveDesign}>Save this design <span>↗</span></button><small>This is an interactive design preview. Products, prices and checkout are not connected yet.</small></div>
      </div></div>
    <div className="builder-back"><Link href="/">← Back to folde</Link><span>Good things take pages.</span></div>
  </main>;
}
