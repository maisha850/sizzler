import { connect } from '@/app/lib/dbConnect';
import FeedBackForm from '@/Components/FeedBackForm';
import React from 'react';

const AddFeedback = () => {
    const postFeedback=async(message)=>{
        "use server"
const result = await connect('feedbacks').insertOne({message , date: new Date().toISOString()})
return {
    ...result , insertedId: result.insertedId.toString()
}
    }
    return (
        <div>
            <h3 className='text-4xl font-bold text-center my-5'>Add FeedBacks</h3>
            <FeedBackForm postFeedback={postFeedback}></FeedBackForm>
        </div>
    );
};

export default AddFeedback;