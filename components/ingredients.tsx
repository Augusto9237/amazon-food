'use client'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

interface IngredientsProps {
    ingredients: string[]
}

export function Ingredients({ingredients}: IngredientsProps) {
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
                        <p key={index} className="text-sm text-justify">
                            {ingredient}
                        </p>
                    ))}
                </AccordionContent>
            </AccordionItem>
        </Accordion>

    )
}