import Image from "next/image";

const categories = [
    {
        "name": "Beachfront",
        "file": "Beachfront.jpg"
    },
    {
        "name": "Farms",
        "file": "Farms.jpg"
    },
    {
        "name": "Amazing-Icons",
        "file": "Amazing-Icons.jpg"
    },
    {
        "name": "Icons",
        "file": "Icons.webp"
    },
];

interface CategoriesProps {
    dataCategory: string;
    setDataCategory: (category: string) => void;
}

const Categories: React.FC<CategoriesProps> = ({
    dataCategory,
    setDataCategory
}) => {
    return (<>
        <div className="pt-3 cursor-pointer pb-6 flex item-center space-x-12">
        {
            categories.map((category) => <div key={category.name} className={`pb-4 flex flex-col items-center space-y-2 border-b-2 border-white opacity-60 hover:opacity-100 hover:border-gray-300 ${dataCategory == category.name ? '!border-gray-800' : '!border-white'}`} onClick={() => setDataCategory(category.name)}>
                <Image
                    src={`/categories/${category.file}`}
                    alt="Category - Beach"
                    width={20}
                    height={20}
                />   
                <span className="text-xs">{category.name}</span>
            </div>)
        }
        </div>
    </>);
};

export default Categories;