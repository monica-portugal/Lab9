'use client';

import { useEffect, useState } from 'react';

interface ContadorPersonalizadoProps {
  title: string;
}

export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {
  const [likes, setLikes] = useState<number>(0);
  const [pronto, setPronto] = useState<boolean>(false);

  const storageKey = `likes_${title}`;

  // Ler likes guardados para este title ao montar no cliente
  useEffect(() => {
    setPronto(false);
    const guardado = localStorage.getItem(storageKey);

    if (guardado !== null) {
      const numero = Number(guardado);
      if (!Number.isNaN(numero) && numero >= 0) {
        setLikes(numero);
      } else {
        setLikes(0);
      }
    } else {
      setLikes(0);
    }

    setPronto(true);
  }, [storageKey]);

  // Guardar likes sempre que mudarem
  useEffect(() => {
    if (!pronto) return;
    localStorage.setItem(storageKey, String(likes));
  }, [likes, storageKey, pronto]);

  function handleLike() {
    setLikes((prev) => prev + 1);
  }

  return (
    <button type="button" onClick={handleLike}>
      Like ({likes})
    </button>
  );
}