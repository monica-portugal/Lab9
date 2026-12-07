'use client'
import useSWR from 'swr'
import {Product} from '@/models/interfaces'

async function fetcher(url: string) {
    const urlRecebido = await fetch (url);

    if (!urlRecebido.ok){
        throw new Error('Erro ao carregar dados')
    }
    return urlRecebido.json()
}

export default function ProdutosPage() {
  const { data: products, error, isLoading } = useSWR<Product[]>(
    'https://deisishop.pw.deisi.ulusofona.pt/products',
    fetcher
  );

  if (error) return <p>Erro ao carregar produtos.</p>;
  if (isLoading) return <p>A carregar produtos...</p>;

  return (
    <main>
      <h1>DEISI Shop</h1>
      <pre>{JSON.stringify(products, null, 2)}</pre>
    </main>
  );
}