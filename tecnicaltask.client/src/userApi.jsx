import axios from 'axios';

const API_URL = "http://localhost:5244/api";

export const getUsers = async () => {
    const { data } = await axios.get(
        `${API_URL}/data/get-users`
    );
    return data.users;
};

export const deleteUser = async (id) => {
    const { data } = await axios.post(
        `${API_URL}/data/delete-user/${id}`
    );
    return data;
}

