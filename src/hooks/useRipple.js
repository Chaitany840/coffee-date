import { useCallback } from 'react';

/**
 * Injects a ripple span into a button on click.
 * Needs the .ripple-btn + .ripple CSS classes.
 */
export function useRipple() {
  const createRipple = useCallback((event) => {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    const rect = button.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top  = `${event.clientY - rect.top  - radius}px`;
    circle.classList.add('ripple');

    // Remove any existing ripple first
    const existing = button.querySelector('.ripple');
    if (existing) existing.remove();

    button.appendChild(circle);
  }, []);

  return createRipple;
}
