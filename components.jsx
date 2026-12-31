import React from 'react';

export function Navigation({ active }) {
  return <nav aria-label="Stages">
    {['Verify', 'Release', 'Recover'].map(label => {
      const id = label.toLowerCase();
      return <a key={id} href={'#' + id} aria-current={id === active ? 'page' : undefined}>{label}</a>;
    })}
  </nav>;
}

export function Stage({ number, title, children }) {
  return <article>
    <span>{String(number).padStart(2, '0')}</span>
    <h2>{title}</h2>
    <p>{children}</p>
  </article>;
}
