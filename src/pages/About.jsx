import { Container, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function About() {
    return (
        <Container className="py-5">
            <Card className="shadow-lg border-0">
                <Card.Body className="p-5">
                    <h1 className="mb-4 text-center">About Todo Manager 📝</h1>

                    <p className="lead">
                        <strong>Todo Manager</strong> is a simple and convenient task manager
                        designed to help you stay organized and productive every day.
                    </p>

                    <p>
                        With this app, you can:
                    </p>
                    <ul>
                        <li>✅ Add new tasks easily;</li>
                        <li>✏️ View and edit task details;</li>
                        <li>☑️ Mark tasks as completed or active;</li>
                    </ul>

                    <p>
                        This app was built with ❤️ using React and Bootstrap — combining simplicity, speed, and a clean modern design.
                    </p>

                    <div className="text-center mt-5">
                        <Link to="/">
                            <Button variant="primary" size="lg">
                                ⬅️ Back to task list
                            </Button>
                        </Link>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
}