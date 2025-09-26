// src/components/FilterDropdown.jsx
import React, { useEffect, useState } from 'react';
import { fetchTypes } from '../api';

export default function FilterDropdown({ onChange, typesEndpoint = '/api/movies/types', value }) {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchTypes(typesEndpoint)
      .then(data => { if (mounted) setTypes(data); })
      .catch(err => console.error(err))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [typesEndpoint]);

  return (
    <select value={value} onChange={e => onChange(e.target.value)} disabled={loading}>
      <option value="">All types</option>
      {types.map(t => <option key={t} value={t}>{t}</option>)}
    </select>
  );
}
