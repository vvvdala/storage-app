import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from "react";
import { getUsers, deleteUser } from '../userApi';
import { Link } from 'react-router-dom';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Sidebar from './Sidebar.jsx';
import Spinner from 'react-bootstrap/Spinner';

function AdminUsers() {

    const queryClient = useQueryClient();

    const { data: users, error, isLoading } = useQuery({
        queryKey: ['users'],
        queryFn: getUsers
    });

    const { mutate } = useMutation({
        mutationFn: deleteUser,
        onSuccess: (data) => {
            alert(data.message);
            queryClient.invalidateQueries(['users']);
        },
        onError: (error) => {
            alert("Не вдалося видалити користувача.")
        }
    });

    const handleDelete = (id) => {
        mutate(id);
    };

    if (isLoading) {
        return (
            <div className="spinner-loading">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
            </div>
        );
    } 
    if (error) return <p>Помилка загрузки!</p>;
    if (!users || users.length === 0) return <p>Нема даних.</p>

    return (
        <div className="layout">
            <Sidebar />
            <div className="content">
                <div className="btn-center">
                    <Link to="/register">
                        <Button variant="primary">
                            Додати користувача
                        </Button>
                    </Link>
                </div>
               
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>Юзернейм</th>
                            <th>Ім'я</th>
                            <th>Прізвище</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map(u => (
                                <tr key={u.id}>
                                    <td>{u.userName}</td>
                                    <td>{u.firstName}</td>
                                    <td>{u.lastName}</td>
                                    <td>
                                        <Button variant="danger" onClick={() => handleDelete(u.id)}>
                                            Видалити
                                        </Button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </Table>
            </div>
            
        </div>
    );
}

export default AdminUsers;
