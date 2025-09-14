import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Button from 'react-bootstrap/Button';

const Login = ({ setToken }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5244/api/auth/login", { email, password });
            const role = response.data.role;

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("userId", response.data.userId);
            localStorage.setItem("firstName", response.data.firstName);
            localStorage.setItem("lastName", response.data.lastName);
            localStorage.setItem("role", role);

            setToken(response.data.token);
            navigate("/products");
           
        } catch (error) {
            console.error("Ошибка входа:", error);
            alert("Ошибка входа");
        }
    };

    return (
        <div className="auth-container">
            <form className="form login" onSubmit={handleSubmit}>
                <h2>Вхід</h2>
                <div>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                
                <Button variant="success" type="submit">
                    Увійти
                </Button>
                {/*<button type="submit">Увійти</button>*/}
            </form>
        </div>
    );
};

const LoginForm = ({ setToken }) => {
    return (
        <>
            <Login setToken={setToken} />
        </>
    );
};

export default LoginForm;
