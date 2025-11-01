import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { loadTasks, saveTasks } from "../utils/localStorage";
import { Button, Form } from "react-bootstrap";

export default function TaskDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {
        const allTasks = loadTasks();
        setTasks(allTasks);
        const t = allTasks.find(t => t.id === Number(id));
        if (t) {
            setTask(t);
            setTitle(t.title);
            setDescription(t.description);
        }
    }, [id]);

    if (!task) return <p className="m-3">Task not found</p>;

    const saveChanges = () => {
        const updatedTasks = tasks.map(t =>
            t.id === task.id ? { ...t, title, description } : t
        );
        saveTasks(updatedTasks);
        navigate("/");
    };

    return (
        <div className="container mt-4">
            <h2>Task Details</h2>
            <Form className="mt-3">
                <Form.Group className="mb-2">
                    <Form.Label>Title</Form.Label>
                    <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} />
                </Form.Group>
                <Form.Group className="mb-2">
                    <Form.Label>Description</Form.Label>
                    <Form.Control value={description} onChange={(e) => setDescription(e.target.value)} />
                </Form.Group>
                <p><strong>Status:</strong> {task.status}</p>
                <p><strong>Created:</strong> {new Date(task.createdAt).toLocaleString()}</p>
                <div className="d-flex gap-2 mt-3">
                    <Button variant="primary" onClick={saveChanges}>Save</Button>
                    <Button variant="secondary" onClick={() => navigate("/")}>Back</Button>
                </div>
            </Form>
        </div>
    );
}