import React from 'react';
import { Link } from 'react-router-dom';
import LinkCard from '../components/LinkCard';
import { wildVisionUrl } from '../data/links';

const benefits = [
  'Zero upfront costs',
  'Additional revenue opportunities',
  'Full ownership of your content',
  'Access to new platforms and audiences',
  'Editing, publishing and monetization handled for you',
];

export default function WildVisionPage() {
  return (
    <main className="wild-page page">
      <Link to="/" className="back-link"><span aria-hidden="true">←</span> Back to profile</Link>
      <header className="wild-heading">
        <img src="/assets/wild-vision-pink.png" alt="" className="wild-logo" />
        <h1 tabIndex={-1}>Wild Vision</h1>
        <p className="wild-tagline">Same content. More revenue.</p>
        <p className="wild-intro">Unlock additional income from your existing content. We distribute, manage and monetize it across 30+ platforms.</p>
      </header>

      <section className="benefits" aria-labelledby="benefits-title">
        <h2 id="benefits-title">Why Wild Vision?</h2>
        <ul>{benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
      </section>

      <div className="wild-contact">
        <p>You create. We handle the rest.</p>
        <LinkCard label="Let’s Work Together" href={wildVisionUrl} featured />
      </div>
      <img className="wild-avatar" src="/memoji/memoji_00087.png" alt="" />
    </main>
  );
}
