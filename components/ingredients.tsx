'use client'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "./ui/button"
import { Trash2 } from "lucide-react"
import clsx from "clsx"

interface IngredientsProps {
    ingredients: string[];
    excludedIngredients: {
        index: number;
        name: string;
    }[];
    setExcludedIngredients: React.Dispatch<React.SetStateAction<{
        index: number;
        name: string;
    }[]>>
}



export function Ingredients({ ingredients, excludedIngredients, setExcludedIngredients }: IngredientsProps) {
    

    function handleExcludeIngredient(values: { index: number, name: string }) {
        const isNameExists = excludedIngredients.some(ingredient => ingredient.name === values.name);

        if (!isNameExists) {
            setExcludedIngredients([...excludedIngredients, values]);
        } else {
            setExcludedIngredients(excludedIngredients.filter(ingredient => ingredient.name !== values.name));
        }
    }

    return (
        <Accordion type="single" collapsible className="lg:overflow-y-auto">
            <AccordionItem value="item-1">
                <AccordionTrigger>
                    <span className="text-base text-secondary-foreground font-semibold decoration-transparent">
                        Ingredientes
                    </span>
                </AccordionTrigger>
                <AccordionContent>
                    {ingredients.map((ingredient, i) => (
                        <div key={i} className={clsx("text-sm text-justify flex justify-between py-2 items-center px-1", excludedIngredients.filter(item => item.index === i).length > 0 && "line-through font-semibold text-foreground bg-secondary")}>
                            {ingredient}

                            <Button
                                onClick={() => handleExcludeIngredient({ index: i, name: ingredient })}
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