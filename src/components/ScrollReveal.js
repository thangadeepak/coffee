import React, { useEffect, useRef, useState } from 'react';
import '../style/ScrollReveal.css';

/**
 * ScrollReveal Component
 * Wraps children with scroll-driven fade/slide animations using IntersectionObserver.
 * 
 * Props:
 * - children: Elements to be animated
 * - animation: 'fade' | 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in' | 'zoom-out'
 * - duration: transition duration in ms (default 1200)
 * - delay: transition delay in ms (default 0)
 * - threshold: intersection observer threshold 0 to 1 (default 0.1)
 * - once: trigger animation only once (default true)
 * - className: additional class names
 */
const ScrollReveal = ({
  children,
  animation = 'fade-up',
  duration = 1200,
  delay = 0,
  threshold = 0.15,
  once = true,
  className = '',
  style = {}
}) => {
  const [isIntersected, setIsIntersected] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      root: null, // Viewport
      rootMargin: '0px 0px -8% 0px', // Trigger slightly before it hits the viewport boundary
      threshold,
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersected(true);
        if (once && elementRef.current) {
          observer.unobserve(elementRef.current);
        }
      } else if (!once) {
        setIsIntersected(false);
      }
    }, observerOptions);

    const currentRef = elementRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.disconnect();
      }
    };
  }, [threshold, once]);

  // Combine inline styles with transition duration and delay properties
  const mergedStyle = {
    ...style,
    transitionDuration: `${duration}ms`,
    transitionDelay: `${delay}ms`,
  };

  return (
    <div
      ref={elementRef}
      className={`reveal-element reveal-${animation} ${isIntersected ? 'reveal-active' : ''} ${className}`}
      style={mergedStyle}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
