import { useContext, useEffect, useState } from "react";
import { Button, Table } from "react-bootstrap";
import { Link, Navigate } from "react-router";
import { FiCheck } from "react-icons/fi";
import AuthContext from "../contexts/AuthContext";
import { deleteOrchid, getAll } from "../lib/apiOrchid";

const colorMap = {
  pink: "#ec4899",
  purple: "#a855f7",
  yellow: "#facc15",
  white: "#f8fafc",
  red: "#ef4444",
  blue: "#3b82f6",
};

function OrchidManagement() {
  const { user, authReady, isLoggedIn } = useContext(AuthContext);
  const [orchids, setOrchids] = useState([]);


  useEffect(() => {
    getAll().then(({ data }) => setOrchids(data));
  }, []);
  
  if (!authReady) return null;
  if (!isLoggedIn || !user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  const handleDelete = async (id) => {
    if (user?.role !== "admin") return;
    await deleteOrchid(id);
    setOrchids((current) => current.filter((orchid) => orchid.id !== id));
  };

  return (
    <main className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Orchids Management</h2>
        <Button as={Link} to="/add-orchid">New Orchid</Button>
      </div>
      <Table bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Special</th>
            <th>Natural</th>
            <th>Image</th>
            <th>Color</th>
            <th>Origin</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orchids.map((orchid) => (
            <tr key={orchid.id}>
              <td>{orchid.id}</td>
              <td>{orchid.name}</td>
              <td>{orchid.isSpecial && <FiCheck />}</td>
              <td>{orchid.isNatural && <FiCheck />}</td>
              <td>
                <img
                  src={orchid.image}
                  alt={orchid.name}
                  width="72"
                  height="48"
                  className="object-fit-cover rounded"
                />
              </td>
              <td>
                <span
                  className="d-inline-block rounded-circle border"
                  style={{
                    width: 18,
                    height: 18,
                    backgroundColor: colorMap[orchid.color] || orchid.color,
                  }}
                  title={orchid.color}
                />
              </td>
              <td>{orchid.origin}</td>
              <td>{orchid.category}</td>
              <td className="text-nowrap">
                <Button as={Link} to={`/edit-orchid/${orchid.id}`} variant="outline-primary" size="sm" className="me-2">
                  Edit
                </Button>
                <Button variant="outline-danger" size="sm" onClick={() => handleDelete(orchid.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </main>
  );
}

export default OrchidManagement;
