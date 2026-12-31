export type FridgeShelf = "freezer" | "main" | "door"
export type FoodCategory = |"soups-stews" |"grains-starches"|"proteins"|"produce"|"dairy-cold"|"drinks"|"desserts-snacks"|"condiments-bases"|"prep-supplies";

export type FoodState = "raw"|"cooked"|"sealed"|"prep";

export interface FridgeItem{
    id: string;
    name: string;
    shelf: FridgeShelf;
    category: FoodCategory;
    state: FoodState;
    quantity: string;
    madeIn?: string;
    expiresIn?: string;
    photoUrl?: string | null;    
}

export const SHELF_META: {id: FridgeShelf; title: string; subtitle:string} [] = [
    { id: "freezer", title: "Freezer & Cold Cuts", subtitle:"Raw proteins, frozen fruits & packs"},
    {id: "main", title: "Main Shelves", subtitle:"Stews, soups, cooked cuts & meal prep"},
    {id: "door", title: "Door & Crisper", subtitle:"Drinks, peppers, sauces & dairy"},
];

export const INITIAL_FRIDGE_ITEMS: FridgeItem[] = [
    {
        id: "1",
        name:"Cold Tilapia",
        shelf:"freezer",
        category:"proteins",
        state:"raw",
        quantity:"4 fillets",
        madeIn:"Jan 12th",
        expiresIn:"2d",
    },
    {
        id: "2",
        name:"Saskatoon Berries",
        shelf:"freezer",
        category:"produce",
        state:"sealed",
        quantity:"1 bag",
    },
    {
        id: "3",
        name:"Egusi Soup",
        shelf:"main",
        category:"soups-stews",
        state:"cooked",
        quantity:"2 bowls",
        madeIn:"Dec 16th",
        expiresIn:"3d",
    },
    {
        id: "4",
        name: "Fried Fish",
        shelf: "main",
        category: "proteins",
        state: "cooked",
        quantity: "5 pcs",
    },
    {
        id: "5",
        name: "Maple Glazed Salmon Prep",
        shelf: "main",
        category: "grains-starches",
        state: "prep",
        quantity: "2 boxes",
    },
    {
        id: "6",
        name: "Scotch Bonnet & Herbs",
        shelf: "door",
        category: "produce",
        state: "raw",
        quantity: "1 pouch",
        expiresIn: "4d",
    },
    {
        id: "7",
        name: "Oat Milk",
        shelf: "door",
        category: "dairy-cold",
        state: "sealed",
        quantity: "1 carton",
    },
    {
        id: "8",
        name: "Zobo Concentrate",
        shelf: "door",
        category: "drinks",
        state: "prep",
        quantity: "1 jug",
    },
    ];
