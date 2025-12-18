// import FeedbackCard from '@/Components/FeedbackCard';
// import Link from 'next/link';
// import React from 'react';
// export const metadata={
//     title: "Feedbacks"
// }

// const getFeedBacks=async()=>{
// const res = await fetch(`${process.env.NEXT_PUBLIC_server}/api/feedback`, {
//     cache: "no-cache",
//     next:{revalidate: 60}
// })
// return await res.json()
// }
// const FeedbackPage = async() => {
//     const feedbacks = await getFeedBacks()
//     console.log(feedbacks)
//     return (
//         <div>
//             <h3 className='text-4xl font-bold'>{feedbacks.length} Feedbacks Found</h3>
//             <div className='my-8'>
//                 <Link className='btn' href={'/feedback/add'}> FeedBacks</Link>
//             </div>
//             <div className='grid grid-cols-2 gap-8 my-5'>
//                 {
//                     feedbacks.map(feedback=><FeedbackCard key={feedback._id} feedback={feedback}></FeedbackCard>)
//                 }
//             </div>
//         </div>
//     );
// };

// export default FeedbackPage;
import FeedbackCard from "@/Components/FeedbackCard";
import Link from "next/link";
import { connect } from "../lib/dbConnect";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Feedbacks",
};

const getFeedBacks = async () => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_server}/api/feedback`
    //   { cache: "no-store" }
    );

    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    return [];
  }
};

const FeedbackPage = async () => {
//   const feedbacks = await getFeedBacks();
const feedbacks = await connect('feedbacks').find().toArray()

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h3 className="text-4xl font-bold mb-6">
        {feedbacks.length} Feedbacks Found
      </h3>

      <Link  href="/feedback/add" className="btn mb-6">
        Add Feedback
      </Link>

      {feedbacks.length === 0 ? (
        <p className="text-gray-500">No feedback found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {feedbacks.map((feedback) => (
            <FeedbackCard key={feedback._id} feedback={feedback} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackPage;
