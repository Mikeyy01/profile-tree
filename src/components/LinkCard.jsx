import React from 'react';
import { Link } from 'react-router-dom';

// The same card can be a React Router link or an ordinary hyperlink.
export default function LinkCard({ label, icon, to, href, featured = false }) {
  const className = `link-card${featured ? ' link-card--featured' : ''}${icon ? '' : ' link-card--text'}`;
  const content = (
    <>
      {icon && <img className="link-card__icon" src={icon} alt="" />}
      <span>{label}</span>
      <img
        className="link-card__arrow"
        src={`/assets/external-${featured ? 'dark' : 'white'}.png`}
        alt=""
      />
    </>
  );

  if (to) return <Link className={className} to={to}>{content}</Link>;

  return <a className={className} href={href}>{content}</a>;
}
