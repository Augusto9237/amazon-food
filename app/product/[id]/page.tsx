
import { ButtonBack } from "@/components/button-back";
import { Ingredients } from "@/components/ingredients";
import { Button } from "@/components/ui/button";
import { getProductById } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { formaterCurrency } from "@/utils/formater-currency";
import { getFirestore } from "firebase/firestore";

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    // const product = {
    //     name: "Pastel de Queijo Cremoso",
    //     subtitle: "Porção com 4 unidades - 200g",
    //     description: "O Pastel de Queijo Cremoso é uma iguaria irresistível, ideal para quem busca sabor e crocância em cada mordida. A massa leve e dourada envolve um recheio generoso de queijos selecionados, derretendo suavemente na boca e proporcionando uma experiência única. Perfeito como entrada ou lanche, acompanhado de um molho caseiro especial, que traz um toque de sabor ainda mais sofisticado.",
    //     ingredients: [
    //         "Massa folhada crocante",
    //         "Queijo muçarela",
    //         "Queijo parmesão",
    //         "Creme de leite fresco",
    //         "Sal e pimenta-do-reino a gosto",
    //         "Ervas finas (orégano e manjericão)",
    //         "Óleo para fritar",
    //         "Molho de tomate caseiro"
    //     ],
    //     image: "https://www.sabornamesa.com.br/media/k2/items/cache/990810f9242641a8e264ce996a78ed28_XL.jpg",
    //     price: 14.90
    // };

    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const product = await getProductById(getFirestore(firebaseServerApp), (await params).id);
    console.log(product)

    return (
        <main className="relative min-h-screen pb-12">
            <div className="absolute top-[4.5rem] left-4">
                <ButtonBack />
            </div>
            <img className="w-full h-full max-sm:min-h-[362px] max-sm:max-h-[362px] object-cover" src={product?.image} alt={product?.name} />

            <div className='flex flex-col flex-1 w-full p-5 gap-4'>
                <div className="flex flex-col w-full">
                    <h2 className="text-xl text-primary font-semibold">{product?.name}</h2>
                    <span className="text-sm">{product?.subtitle}</span>
                </div>

                <div>
                    <span className="text-secondary-foreground font-semibold">
                        Sobre
                    </span>
                    <p className="text-justify text-sm">
                        {product?.description}
                    </p>
                </div>

                <Ingredients ingredients={product?.ingredients} />

                <div className="flex flex-col flex-1 justify-end gap-4">
                    <div className="flex w-full justify-between items-center ">
                        <span className="text-sm text-secondary-foreground">
                            {/* Disponiveis: {productDetails.stock} */} Disponíveis: 5
                        </span>
                        {
                            // promotion.promoPrice > 0 ? (
                            //     <div className="flex flex-col items-end">
                            //         <span className="text-textColor-100/70 line-through">
                            //             {formatReal(Number(productDetails.price))}
                            //         </span>
                            //         <h1 className="text-primary text-xl font-semibold flex items-center gap-2">
                            //             <RiPriceTag3Fill />
                            //             {formatReal(Number(promotion.promoPrice))}
                            //         </h1>
                            //     </div>

                            // ) :
                            //     (
                            <h1 className="text-secondary-foreground text-xl font-semibold">
                                {formaterCurrency(Number(product?.price))}
                            </h1>
                            // )
                        }
                    </div>
                    <Button >
                        Adicionar ao Carrinho
                    </Button>
                </div>
            </div>
        </main>
    )
}
