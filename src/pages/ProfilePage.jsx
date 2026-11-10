import React from 'react';
import LinkCard from '../components/LinkCard';
import { profileLinks } from '../data/links';

export default function ProfilePage() {
  return (
    <main className="profile-page page">
      <img className="profile-avatar" src="/assets/profile-memoji.png" alt="" />
      <header className="profile-heading">
        <h1 tabIndex={-1}>Michael<br />Aslanidis</h1>
        <p>Web Designer &amp; Video Editor</p>
      </header>

      <nav className="profile-links" aria-label="Connect with Michael">
        <LinkCard
          label="Generate Extra Revenue"
          icon="/assets/wild-vision-dark.png"
          to="/wild-vision"
          featured
        />
        {profileLinks.map((link) => <LinkCard key={link.label} {...link} />)}
      </nav>
    </main>
  );
}
