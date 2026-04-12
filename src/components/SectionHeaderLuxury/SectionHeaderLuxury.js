import React from 'react';
import './SectionHeaderLuxury.css';

/**
 * Shared editorial “luxury” section title block (ornament + eyebrow + title + optional lede).
 */
const SectionHeaderLuxury = ({ eyebrow, title, description, className = '' }) => {
  const rootClass = [
    'lux-section-header',
    description ? '' : 'lux-section-header--no-lede',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClass}>
      <div className="lux-section-header__ornament" aria-hidden="true">
        <span className="lux-section-header__rule" />
        <span className="lux-section-header__diamond" />
        <span className="lux-section-header__rule" />
      </div>
      {eyebrow ? <h3 className="lux-section-header__eyebrow">{eyebrow}</h3> : null}
      <h2 className="lux-section-header__title">{title}</h2>
      {description ? <p className="lux-section-header__lede">{description}</p> : null}
    </div>
  );
};

export default SectionHeaderLuxury;
