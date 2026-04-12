import React, { useEffect, useRef, useState } from 'react';
import './ScrollReveal.css';

const observerOptions = {
  root: null,
  rootMargin: '0px 0px -10% 0px',
  threshold: 0.06,
};

/** Fades / slides content up when the block enters the viewport (respects reduced motion). */
const ScrollReveal = ({
  children,
  className = '',
  as: Tag = 'div',
  delay = 0,
  immediate = false,
  variant = 'fade-up',
  ...rest
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return undefined;

    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const variantClass = variant === 'fade' ? 'scroll-reveal--fade' : '';

  return (
    <Tag
      ref={ref}
      className={['scroll-reveal', variantClass, visible ? 'scroll-reveal--visible' : '', className]
        .filter(Boolean)
        .join(' ')}
      style={{ '--sr-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default ScrollReveal;
