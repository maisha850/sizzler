import React from 'react';
import ReviewPage from './ReviewPage';

export const metadata = {
  title:{
    absolute: 'reviews'
  },
  description: "A best restaurant in Dinajpur",
};
const Review = () => {
    return (
        <div>
            <ReviewPage></ReviewPage>
        </div>
    );
};

export default Review;