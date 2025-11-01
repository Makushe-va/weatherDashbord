import { useState } from "react";
import { Form, Button } from "react-bootstrap";

export default function TaskForm({ onAdd }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd({ title, description });
        setTitle("");
        setDescription("");
    };

    return (
        <Form onSubmit={handleSubmit} className="mb-3">
            <Form.Group className="mb-2">
                <Form.Control
                    type="text"
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </Form.Group>
            <Form.Group className="mb-2">
                <Form.Control
                    type="text"
                    placeholder="Task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </Form.Group>
            <Button type="submit" variant="primary">Add</Button>
        </Form>
    );
}