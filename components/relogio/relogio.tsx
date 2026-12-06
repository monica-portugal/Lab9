'use client';

import { useEffect, useState } from 'react';

export default function Relogio() {
  const [hora, setHora] = useState<string>('');

  useEffect(() => {
    const atualizarHora = () => {
      setHora(new Date().toLocaleTimeString());
    };

    atualizarHora();
    const id = setInterval(atualizarHora, 1000);

    return () => clearInterval(id);
  }, []);

  return <span>{hora}</span>;
}