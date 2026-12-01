import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { FiStar } from "react-icons/fi";

function FeedbackCard({review}) {
const rating = Number(review.rating);
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.25;

    return (
        <div className="border rounded-3 p-3">
            {/* Author & Date */}
            <div className="d-flex justify-content-between align-items-center mb-2">
                <strong>{review.author}</strong>

                <small className="text-body-secondary">
                    {new Date(review.date).toLocaleDateString()}
                </small>
            </div>

            {/* Rating */}
            <div className="text-warning mb-2">
                {Array.from({ length: 5 }).map((_, index) => {
                    if (index < fullStars)
                        return <FaStar key={index} />;

                    if (index === fullStars && hasHalfStar)
                        return <FaStarHalfAlt key={index} />;

                    return <FiStar key={index} />;
                })}
            </div>

            {/* Comment */}
            <p className="mb-0">{review.comment}</p>
        </div>
    );
}
export default FeedbackCard