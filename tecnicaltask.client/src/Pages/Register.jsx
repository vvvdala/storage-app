import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from './Sidebar.jsx';
import Button from 'react-bootstrap/Button';


const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5244/api/auth/register", {
                email,
                password,
                firstName,
                lastName
            });
            alert("Реєстрація успішна!");
            navigate("/products")
        } catch (error) {
            alert("Помилка реєстрації: " + (error.response?.data?.message || "Невідома помилка"));
        }
    };

    return (
        <div className="layout">
            <Sidebar />
            <div className="content">
                <div>
                    
                    <form className="form add-user" onSubmit={handleSubmit}>
                        <h2>Реєстрація</h2>
                        <div>
                            <input
                                type="text"
                                placeholder="Ім'я"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="text"
                                placeholder="Прізвище"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                required
                            />
                        </div>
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
                                placeholder="Пароль"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <Button variant="success" type="submit">
                            Зареєструватися
                        </Button>
                        {/*<button type="submit">Зареєструватися</button>*/}
                    </form>
                    {message && <p>{message}</p>}
                </div>
            </div>
        </div>
    );
};

export default Register;
