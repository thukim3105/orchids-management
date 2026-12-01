import { useState } from "react";
import { Card } from "react-bootstrap";
import { FiStar } from "react-icons/fi";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import OrchidModal from "./OrchidModal";
import { Link } from "react-router";

function OrchidCard({ orchid }) {
    const [show, setShow] = useState(false);
    const handleShow = () => {
        setShow(!show);
    };
    return (
        <Card className="h-100 border-0 shadow-sm overflow-hidden">
            <Card.Img
                variant="top"
                src={orchid.image}
                style={{ height: 250, objectFit: "cover" }}
                onClick={() => handleShow()}
                role="button"
                alt={orchid.name}
            />
            <Card.Body className="d-flex flex-column p-3">
                <Card.Title className="h5 mb-2">
                    <Link
                        to={`/detail/${orchid.id}`}
                        className="text-decoration-none text-reset"
                    >
                        {orchid.name}
                    </Link>
                </Card.Title>
                
                <div className="d-flex align-items-center gap-1 mt-auto text-warning" aria-label={`Rating ${orchid.rating} out of 5`}>
                    {Array.from({ length: 5 }).map((_, index) => {
                        const rating = Number(orchid.rating);
                        const fullStars = Math.floor(rating);
                        const hasHalfStar = rating - fullStars >= 0.25;

                        if (index < fullStars) return <FaStar key={index} size={18} />;
                        if (index === fullStars && hasHalfStar) return <FaStarHalfAlt key={index} size={18} />;
                        return <FiStar key={index} size={19} />;
                    })}
                    <span className="text-primary ms-2">{orchid.rating}</span>
                </div>
                <div>
                    <OrchidModal
                        show={show}
                        handleShow={handleShow}
                        orchid={orchid}
                    />
                </div>
            </Card.Body>
        </Card>
    );
}

export default OrchidCard;
