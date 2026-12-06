import tecnologiasData from '@/app/data/tecnologias.json';
import TecnologiaCard from '@/components/tecnologiaCard/tecnologiaCard';

type Tecnologia = {
  title: string;
  image: string;
  description: string;
  rating: number;
};

export default function Page() {
  const tecnologias: Tecnologia[] = JSON.parse(JSON.stringify(tecnologiasData));

  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold">Tecnologias Exploradas</h2>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tecnologias.map((tec, i) => (
          <TecnologiaCard
            key={i}
            title={tec.title}
            image={tec.image}
            description={tec.description}
            rating={tec.rating}
          />
        ))}
      </section>
    </section>
  );
}