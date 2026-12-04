import Image from "next/image";
import tecnologiasData from "@/app/data/tecnologias.json";

type Tecnologia = {
  title: string;
  image: string;
  description: string;
  rating: number;
};

export default function Page() {
  const tecnologias: Tecnologia[] = JSON.parse(JSON.stringify(tecnologiasData));

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold">Tecnologias Exploradas</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tecnologias.map((tec, i) => (
          <div
            key={i}
            className="border rounded-xl p-4 bg-white flex flex-col gap-2"
          >
            <div className="flex items-center gap-3">
              <Image
                src={`/tecnologias/${tec.image}`}
                alt={tec.title}
                width={40}
                height={40}
              />
              <h3 className="font-semibold text-lg">{tec.title}</h3>
            </div>
            <p className="text-sm text-gray-700">{tec.description}</p>
            <span className="text-sm font-medium">Rating: {tec.rating}/5</span>
          </div>
        ))}
      </div>
    </div>
  );
}