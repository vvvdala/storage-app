import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from "react";
import { getProducts, applyFilters, deleteProduct } from '../productsApi';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Report from './Report';
import Spinner from 'react-bootstrap/Spinner';

function ProductList() {
    const queryClient = useQueryClient();
    const navigate = useNavigate(); 

    const initialFilters = {
        nameProduct: '',
        nameSupplier: '',
        numberStorage: '',
        madeFrom: '',
        madeTo: '',
        expFrom: '',
        expTo: ''
    };

    const [modalShow, setModalShow] = useState(false);
    const [page, setPage] = useState(0);
    const [filters, setFilters] = useState(initialFilters);
    const [filteredData, setFilteredData] = useState(null);
    const role = localStorage.getItem('role');

    const { data: defaultData, error, isLoading } = useQuery({
        queryKey: ['products'],
        queryFn: getProducts,
        keepPreviousData: true,
    });

    const { mutate } = useMutation({
        mutationFn: applyFilters,
        onSuccess: (data) => {
            setFilteredData(data.result);
            setFilters(initialFilters);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: deleteProduct,
        onSuccess: () => {
            setFilteredData(null);
            queryClient.invalidateQueries(['products']);
        },
        onError: (error) => {
            alert("Помилка видалення");
        }
    });
    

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
    

    const { products, totalCount } = defaultData;

    if (!products || products.length === 0) return <p>Нема товарів</p>;

    const handleChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    }

    const handleApply = () => {
        console.log(filters)
        const transformedFilters = {
            ...filters,
            madeFrom: filters.madeFrom || null,
            madeTo: filters.madeTo || null,
            expFrom: filters.expFrom || null,
            expTo: filters.expTo || null
        }
        mutate(transformedFilters);
    }

    const handleDelete = (id) => {
        deleteMutation.mutate(Number(id));
    }

    const displayData = filteredData || defaultData.products;
    if (!displayData) return <p>Нема даних</p>;


    const handleEdit = (id) => {
        const product = displayData.find(p => p.id === id);
        if (!product) {
            alert("Товар не знайдено");
            return;
        }
        navigate(`/edit-product/${id}`, { state: { product } });
    }

    return (
        <div className="layout">
            <Sidebar />
            <div className="content">
                <div className="filter-content">
                    <h2 className="test">Фільтрація</h2>

                    <div className="text-filters">
                        <input
                            type="text"
                            placeholder="Назва товару"
                            name="nameProduct"
                            value={filters.nameProduct}
                            onChange={handleChange}
                        />
                        <input
                            type="text"
                            placeholder="Постачальник"
                            name="nameSupplier"
                            value={filters.nameSupplier}
                            onChange={handleChange}
                        />
                        <input
                            type="text"
                            placeholder="Склад"
                            name="numberStorage"
                            value={filters.numberStorage}
                            onChange={handleChange}
                        />
                    </div>
                    
                    <div className="date-container">
                        <label>Виготовлено</label>
                        <div className="dates">
                            <label>з</label>
                            <input
                                type="date"
                                name="madeFrom"
                                value={filters.madeFrom}
                                onChange={handleChange}
                            />
                            <label>по</label>
                            <input
                                type="date"
                                name="madeTo"
                                value={filters.madeTo}
                                onChange={handleChange}
                            />
                        </div>
                     
                    </div>

                    <div className="date-container">
                        <label>Придатне</label>
                        <div className="dates">
                            <label>з</label>
                            <input
                                type="date"
                                name="expFrom"
                                value={filters.expFrom}
                                onChange={handleChange}
                            />
                            <label>по</label>
                            <input
                                type="date"
                                name="expTo"
                                value={filters.expTo}
                                onChange={handleChange}
                            />
                        </div>
                       
                    </div>

                    <div className="btn">
                        <Button variant="primary" onClick={handleApply}>
                            Фільтрація
                        </Button>
                    </div>

                    <div className="btn">
                        <Button variant="success" onClick={() => setModalShow(true)}>
                            Знерувати звіт
                        </Button>
                    </div>
                    <Report
                        show={modalShow}
                        onHide={() => setModalShow(false)}
                        data={displayData}
                    />
                    
                </div>
               
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>Назва</th>
                            <th>Постачальник</th>
                            <th>Дата виготовлення</th>
                            <th>Придатне до</th>
                            <th>Кількість</th>
                            <th>Фрешність</th>
                            <th>Склад</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayData.map(p => (
                            <tr key={p.id}>
                                <td>{p.name}</td>
                                <td>{p.supplierName || '—'}</td>
                                <td>{p.dateMade}</td>
                                <td>{p.expiresAt}</td>
                                <td>{p.quantity}</td>
                                <td style={{ color: p.fresh < 50 ? 'red' : 'green' }}>
                                    {p.fresh < 50 ? `${p.fresh}%` : 'OK'}
                                </td>
                                <td>{p.storageName || '—'}</td>
                               
                                <td>
                                    <div className="button-group">
                                        <Button variant="success" onClick={() => handleEdit(p.id)}>
                                            Редагувати
                                        </Button>
                                        {role === "Admin" && (
                                            <Button variant="danger" onClick={() => handleDelete(p.id)}>
                                                Видалити
                                            </Button>
                                        )}
                                    </div>
                                </td>
                            </tr>

                        ))}
                    </tbody>

                </Table>
            </div>
         
        </div>
    );
}

export default ProductList;
