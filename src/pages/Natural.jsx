import { useState } from "react"
import { Button, Col, Container, Form, InputGroup, Row } from "react-bootstrap"
import OrchidCard from "../components/OrchidCard"
import useOrchid from "../hooks/useOrchid"
import { FiSearch } from "react-icons/fi"


function Natural() {
    const listOfOrchids = useOrchid()
    const orchidsNa = listOfOrchids.filter((orchid) => orchid.isNatural === true)

    const categories = Array.from(new Set(orchidsNa.map((orchid) => orchid.category)));

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const filteredOrchids = orchidsNa.filter((orchid) =>
        orchid.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (selectedCategory === "" || orchid.category === selectedCategory)
    );

    return (
        <Container className="py-4 py-lg-5">
            <InputGroup className="mx-auto mb-4 rounded-pill overflow-hidden border bg-body" style={{ maxWidth: "920px" }}>
                <InputGroup.Text className="bg-transparent border-0 pe-0 text-primary">
                    <FiSearch size={23} />
                </InputGroup.Text>
                <Form.Control
                    className="border-0 shadow-none py-2 ps-2"
                    placeholder="Search by orchid name"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    aria-label="Search for orchids"
                />
            </InputGroup>

            <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
                <Button
                    variant={selectedCategory === "" ? "primary" : "outline-primary"}
                    className="rounded-pill px-4"
                    onClick={() => setSelectedCategory("")}
                >
                    All categories
                </Button>
                {categories.map((category) => (
                    <Button
                        key={category}
                        variant={selectedCategory === category ? "primary" : "outline-primary"}
                        className="rounded-pill px-4"
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </Button>
                ))}
            </div>

            <Row className="g-4">
                {filteredOrchids.map((orchid) => (
                    <Col key={orchid.id} xs={12} sm={6} lg={3}>
                        <OrchidCard orchid={orchid} />
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default Natural
