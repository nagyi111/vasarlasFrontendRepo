import { Link } from 'react-router'

export const CategoryCard = ({ category }) => {
    return (
        <Link
            to={"/products/" + category.id}
            className="relative block h-48 rounded-md overflow-hidden"
        >
            <img
                src={category.thumbnail}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                    if (!e.currentTarget.src.endsWith("/placeholder.png")) {
                        e.currentTarget.src = "/placeholder.png"
                    }
                }}
            />

            <div className="absolute inset-0 bg-black/70"></div>

            <div className="relative h-full flex flex-col justify-end p-4">
                <h2 className="uppercase text-fuchsia-400 font-bold">
                    {category.name}
                </h2>

                <div className="flex justify-end mt-2">
                    <span className="btn btn-sm bg-pink-50 text-gray-800">
                        Termékek megtekintése →
                    </span>
                </div>
            </div>
        </Link>
    )
}