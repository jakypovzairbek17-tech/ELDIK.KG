import { useState, useEffect } from 'react';
import { formatKg } from '../lib/util.js';

/** +996 менен башталган телефон талаасы: «+996» дайыма турат, сандар 3-3-3 болуп бөлүнөт. */
export default function PhoneInput({ defaultValue, ...props }) {
  const [v, setV] = useState(formatKg(defaultValue || ''));
  useEffect(() => { setV(formatKg(defaultValue || '')); }, [defaultValue]);
  return (
    <input
      type="tel"
      inputMode="tel"
      maxLength={16}
      {...props}
      value={v}
      onChange={(e) => setV(formatKg(e.target.value))}
      onFocus={(e) => { const el = e.target; requestAnimationFrame(() => el.setSelectionRange(el.value.length, el.value.length)); }}
      onKeyDown={(e) => {
        const el = e.target;
        if ((e.key === 'Backspace' || e.key === 'Delete') && el.selectionStart <= 5 && el.selectionEnd <= 5) e.preventDefault();
      }}
    />
  );
}
