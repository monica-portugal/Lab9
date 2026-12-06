'use client';

import ContadorPersonalizado from '@/components/contadorPersonalizado/contadorPersonalizado';

interface TecnologiaDetailsCardProps {
  titulo: string;
  descricao: string;
}

export default function TecnologiaDetailsCard({ titulo, descricao }: TecnologiaDetailsCardProps) {
  return (
    <section>
      <h1>{titulo}</h1>
      <p>{descricao}</p>
      <ContadorPersonalizado title={titulo} />
    </section>
  );
}