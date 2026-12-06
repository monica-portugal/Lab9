'use client';

import Image from 'next/image';
import ContadorPersonalizado from '@/components/contadorPersonalizado/contadorPersonalizado';

interface TecnologiaCardProps {
  title: string;
  image: string;
  description: string;
  rating: number;
}

export default function TecnologiaCard({
  title,
  image,
  description,
  rating,
}: TecnologiaCardProps) {
  return (
    <article style={{color: 'black'}} className="border rounded-xl p-4 bg-white flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <Image src={`/tecnologias/${image}`} alt={title} width={40} height={40} />
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>
      <p className="text-sm text-gray-700">{description}</p>
      <span className="text-sm font-medium">Rating: {rating}/5</span>
      <ContadorPersonalizado title={title} />
    </article>
  );
}