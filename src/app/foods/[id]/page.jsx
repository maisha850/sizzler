import { Button } from "@/Components/ui/button";
import { redirect } from "next/navigation";

export async function generateMetadata({ params }) {
  const {id} = await params
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`
  );
  const {details={}} = await res.json();
  

  return {
    title: `${details.title} | Sizzler`
    
  };
}

export function generateStaticParams() {
  return [{ id: "52900" }, { id:  "53034" }, { id: "52887"}]
}
const getSingleFood = async (id) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
 
  );

  if (!res.ok) return null;

  const data = await res.json();
  return data.details;
};

/* ---------- PAGE ---------- */
const FoodDetails = async ({ params }) => {
  const { id } =await params;
  const food = await getSingleFood(id);

  if (!food.title) {
    return (
    redirect('/foods')
    );
  }

  const { title, foodImg, price, category, area, video } = food;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mx-auto">
        
        {/* Image */}
        <div className="">
          <img
            src={foodImg}
            alt={title}
            className="w-220 h-150 object-cover rounded-2xl bg-white"
          />
        </div>

        {/* Info */}
        <div className="space-y-4 mt-5">
          <span className="inline-block px-3 py-1 text-sm rounded-full bg-orange-100 text-orange-600 font-medium">
            {category}
          </span>

          <h1 className="text-3xl font-bold text-gray-800">
            {title}
          </h1>

          <p className="text-gray-600">
            Origin: <span className="font-medium">{area}</span>
          </p>

          <p className="text-2xl font-bold text-orange-600">
            ৳ {price}
          </p>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
         <Button>Add to cart</Button>

            {video && (
              <a
                href={video}
                target="_blank"
                className="border border-green-500 hover:bg-orange-50 px-6 py-3 rounded-xl font-medium transition"
              >
                Watch Recipe
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
