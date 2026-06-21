import Image from "next/image";

const CategoryCard = (props: any) => {

    const { name, file } = props.category;

    return (
        <>
        <div className={`pb-4 flex flex-col items-center space-y-2 border-b-2 border-white opacity-60 hover:opacity-100 hover:border-gray-300 ${props.dataCategory == name ? '!border-gray-800' : '!border-white'}`} onClick={() =>props.setCategory(name)}>
                <Image
                    src={`/categories/${file}`}
                    alt="Category - Beach"
                    width={20}
                    height={20}
                />
                <span className="text-xs">{name}</span>
        </div>
        </>
    )
};

export default CategoryCard;