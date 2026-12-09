import {Product} from '@/models/interfaces'
import Image from 'next/image'

export default function ProdutoCard({product}: {product: Product}){
    return(
        <article className="border rounded-lg p-4 flex flex-col items-center gap-2 bg-white text-black">
        <Image
        src={`https://deisishop.pw.deisi.ulusofona.pt${product.image}`}
        alt={product.title}
        width={200}
        height={200}
        />
        <h2>{product.title}</h2>
        <p>{product.price}</p>
        <p>{product.category}</p>

        </article>
    )
}