import React, { createContext, useContext, useState } from 'react';

// global state — stores all 4 choices the user makes in the questions section
const DateContext = createContext(null);

const DEFAULT_CHOICES = {
  drink:   null,
  time:    null,
  place:   null,
  dessert: null,
};

export function DateProvider({ children }) {
  const [choices, setChoices] = useState(DEFAULT_CHOICES);

  /** Update a single key */
  const setChoice = (key, value) =>
    setChoices((prev) => ({ ...prev, [key]: value }));

  /** How many choices have been made */
  const completedCount = Object.values(choices).filter(Boolean).length;

  return (
    <DateContext.Provider value={{ choices, setChoice, completedCount }}>
      {children}
    </DateContext.Provider>
  );
}

/** Convenience hook — throws if used outside the provider */
export function useDateChoices() {
  const ctx = useContext(DateContext);
  if (!ctx) throw new Error('useDateChoices must be used inside <DateProvider>');
  return ctx;
}
