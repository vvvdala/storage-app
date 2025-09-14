import { useQuery, useMutation } from '@tanstack/react-query';
import { useState } from "react";
import { addProduct } from '../productsApi';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { addStorage } from '../productsApi';
import Sidebar from './Sidebar.jsx';
import Button from 'react-bootstrap/Button';


function StorageForm() {
    const initialStorageInfo = {
        name: ''
    };

    const [message, setMessage] = useState("");
    const [storageInfo, setStorageInfo] = useState(initialStorageInfo);
    const [errorMessage, setErrorMessage] = useState("");

    const { mutate, isPending } = useMutation({
        mutationFn: addStorage,
        onSuccess: (data) => {
            setMessage(data.message);
            setStorageInfo(initialStorageInfo);
        },
        onError: (error) => {
            const msg = error?.response?.data?.message || "Не вдалося додати товар";
            setErrorMessage(msg);
            setMessage("");
        }
    });

    const handleSubmit = () => {
        const pattern = /^[A-Z][0-9]+$/;
        if (!pattern.test(storageInfo.name)) {
            setErrorMessage("Назва складу повинна бути у форматі: літера + цифра (наприклад, A1)");
            return;
        }
        mutate(storageInfo);
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        setStorageInfo({
            ...storageInfo,
            [name]: value
        });
    }

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                setMessage("");
            }, 3500);
            return () => clearTimeout(timer);
        }
    }, [message]);

    useEffect(() => {
        if (errorMessage) {
            const timer = setTimeout(() => setErrorMessage(""), 3500);
            return () => clearTimeout(timer);
        }
    }, [errorMessage]);

    return (
        <div className="layout">
            <Sidebar />
            <div className="content">
                <div className="form add-storage">
                    <h2>Додати склад</h2>

                    {message && <p style={{ color: 'green' }}>{message}</p>}
                    {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

                    <div>
                        <label>Назва складу:</label>
                        <input
                            type="text"
                            name="name"
                            value={storageInfo.name}
                            onChange={handleChange}
                            placeholder="Введіть назву слкаду"
                        />
                    </div>
                    <Button variant="primary" onClick={handleSubmit} disabled={isPending}>
                        {isPending ? 'Додаємо...' : 'Додати склад'}
                    </Button>
                   
                </div>

            </div>
        </div>
    );
}

export default StorageForm;