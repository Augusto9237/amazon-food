'use client'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "./ui/button"
import { Trash2 } from "lucide-react"

interface IngredientsProps {
    ingredients: string[]
}

export function Ingredients({ ingredients }: IngredientsProps) {

    return (
        <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
                <AccordionTrigger>
                    <span className="text-base text-secondary-foreground font-semibold decoration-transparent">
                        Ingredientes
                    </span>
                </AccordionTrigger>
                <AccordionContent>
                    {ingredients.map((ingredient, index) => (
                        <div key={index} className="text-sm text-justify flex justify-between py-2 items-center">
                            {ingredient}

                            <Button
                                // onClick={() => deleteCartItemById(cartItems, product.id)}
                                className=" h-7 w-7"
                                variant="outline"
                            >
                                <Trash2 size={16} />
                            </Button>
                        </div>
                    ))}
                </AccordionContent>
            </AccordionItem>
        </Accordion>

    )
}