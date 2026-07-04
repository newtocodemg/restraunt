/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Star, Sparkles } from "lucide-react";
import SectionLayout from "../layout/SectionLayout";
import GlassCard from "../ui/GlassCard";
import Button from "../ui/Button";
import { formatPrice } from "../../lib/utils";
import { useToast } from "../ui/Toast";

interface Dish {
  id: string;
  name: string;
  category: "pizza" | "pasta" | "steak" | "dessert" | "wine";
  price: number;
  description: string;
  image: string;
  isSignature?: boolean;
}

const DISHES: Dish[] = [
  {
    id: "wagyu-tomahawk",
    name: "Aged Wagyu Tomahawk",
    category: "steak",
    price: 145,
    description: "45-day dry-aged Mishima Reserve Wagyu, fire-kissed over charred white oak, finished with hand-harvested black truffle salt and rosemary compound butter.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    isSignature: true,
  },
  {
    id: "truffle-tagliolini",
    name: "White Truffle Tagliolini",
    category: "pasta",
    price: 54,
    description: "House-stretched heritage egg pasta tossed in a rich butter emulsification of authentic Alba white truffles, aged Parmigiano-Reggiano, and fresh micro-herbs.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80",
    isSignature: true,
  },
  {
    id: "fig-prosciutto-pizza",
    name: "Fig & Prosciutto Woodfire",
    category: "pizza",
    price: 38,
    description: "San Marzano foundation topped with 24-month aged Prosciutto di Parma, black mission figs, wild baby arugula, and a luxurious drizzle of organic hot honey.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    isSignature: true,
  },
  {
    id: "smoked-ribeye",
    name: "Wood-Oven Smoked Ribeye",
    category: "steak",
    price: 82,
    description: "Bone-in premium Angus ribeye, slow-smoked with mountain oak wood, accompanied by blistered heirloom cherry tomatoes and charred bone marrow.",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pistachio-souffle",
    name: "Sicilian Pistachio Soufflé",
    category: "dessert",
    price: 22,
    description: "Warm, molten-centered cake featuring pure stone-ground Sicilian pistachios, crowned with house-spun vanilla bean gelato and a sprinkle of gold leaf dust.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    isSignature: true,
  },
  {
    id: "margaux-grand-cru",
    name: "Château Margaux Grand Cru",
    category: "wine",
    price: 180,
    description: "An outstanding vintage with notes of crushed blackcurrant, violets, and sweet cedar wood. Exquisitely decanted and paired by our head sommelier.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
    isSignature: true,
  },
  {
    id: "lobster-carbonara",
    name: "Smoked Lobster Carbonara",
    category: "pasta",
    price: 68,
    description: "Flame-broiled Maine lobster tail nestled in homemade thick-cut spaghetti with cured guanciale, pecorino romano, and farm egg emulsion.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "truffle-mushroom-pizza",
    name: "Truffle Mushroom Pizza",
    category: "pizza",
    price: 36,
    description: "Bianco base with roasted chanterelle and porcini mushrooms, fresh fior di latte, and a finishing spray of Umbrian white truffle oil.",
    image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=800&q=80",
  },
];

export const SignatureDishes: React.FC = () => {
  const [activeCategory, setActiveCategory] = React.useState<"all" | "pizza" | "pasta" | "steak" | "dessert" | "wine">("all");

  const categories = [
    { id: "all", label: "Show All" },
    { id: "pizza", label: "Pizza" },
    { id: "pasta", label: "Pasta" },
    { id: "steak", label: "Steak" },
    { id: "dessert", label: "Dessert" },
    { id: "wine", label: "Wine" },
  ] as const;

  const filteredDishes = DISHES.filter(
    (dish) => activeCategory === "all" || dish.category === activeCategory
  );

  const { showToast } = useToast();

  const handleOrder = (dishName: string) => {
    showToast(`'${dishName}' has been added to your curated selection.`, "success");
  };

  return (
    <SectionLayout
      id="menu"
      badge="The Culinary Vault"
      title="Signature Dishes"
      subtitle="Meticulously crafted masterpieces featuring artisanal woods, aged primes, and organic elements."
      centered={true}
    >
      {/* Category Pills Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-16 sm:mb-20">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-6 py-2.5 font-button text-xs uppercase tracking-widest transition-all duration-300 focus:outline-none cursor-pointer ${
                isSelected
                  ? "bg-brand-gold text-brand-black font-medium border border-brand-gold"
                  : "bg-brand-charcoal text-brand-text/85 hover:text-brand-gold border border-transparent hover:border-brand-gold/30"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="activeCategoryBorder"
                  className="absolute inset-0 border border-brand-cream pointer-events-none"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Dishes Responsive Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredDishes.map((dish) => (
            <motion.div
              layout
              key={dish.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <GlassCard
                hasHoverEffect={true}
                className="flex flex-col h-full overflow-hidden p-0 rounded-none relative group border border-brand-gold/10 hover:border-brand-gold/30"
              >
                {/* Large Featured Image */}
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  {/* Luxury shadow overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-black/30 opacity-70" />

                  {/* Top Badges */}
                  {dish.isSignature && (
                    <div className="absolute top-4 left-4 bg-brand-gold text-brand-black font-button text-[9px] uppercase tracking-widest px-2.5 py-1 flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" />
                      Signature
                    </div>
                  )}

                  {/* Price overlay */}
                  <div className="absolute bottom-4 right-4 bg-brand-black/80 backdrop-blur-md border border-brand-gold/20 font-serif text-lg text-brand-gold px-3.5 py-1">
                    {formatPrice(dish.price)}
                  </div>
                </div>

                {/* Info and action area */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="font-button text-[9px] uppercase tracking-widest text-brand-gold block mb-2">
                      {dish.category}
                    </span>
                    <h3 className="font-serif text-2xl text-brand-cream font-light mb-3 tracking-wide">
                      {dish.name}
                    </h3>
                    <p className="text-brand-text/80 font-sans text-xs font-light leading-relaxed mb-6">
                      {dish.description}
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => handleOrder(dish.name)}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Order Now
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionLayout>
  );
};

export default SignatureDishes;
