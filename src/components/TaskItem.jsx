import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function TaskItem({ task, onToggle, onDelete }) {
    return (
        <div className={`p-3 mb-2 border rounded ${task.status === 'completed' ? 'bg-light' : ''}`}>
            <h5 style={{ textDecoration: task.status === "completed" ? "line-through" : "none" }}>
                {task.title}
            </h5>
            <p>{task.description}</p>
            <div className="d-flex gap-2">
                <Button
                    size="sm"
                    variant={task.status === "active" ? "success" : "secondary"}
                    onClick={() => onToggle(task.id)}
                >
                    {task.status === "active" ? "Mark done" : "Mark active"}
                </Button>
                <Button size="sm" variant="danger" onClick={() => onDelete(task.id)}>
                    Delete
                </Button>
                <Link to={`/task/${task.id}`} className="btn btn-outline-primary btn-sm">
                    Details
                </Link>
            </div>
        </div>
    );
}