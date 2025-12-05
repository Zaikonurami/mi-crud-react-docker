import { useState, useEffect, useCallback } from 'react';
import { getUsers, createUser, updateUser, deleteUser } from '../services/api';

export const useUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Cargar usuarios
    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getUsers();
            setUsers(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    // Agregar usuario
    const addUser = async (userData) => {
        try {
            setError(null);
            const newUser = await createUser(userData);
            setUsers(prev => [...prev, newUser]);
            return { success: true, data: newUser };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Editar usuario
    const editUser = async (id, userData) => {
        try {
            setError(null);
            const updatedUser = await updateUser(id, userData);
            setUsers(prev => prev.map(user =>
                user.id === id ? updatedUser : user
            ));
            return { success: true, data: updatedUser };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Eliminar usuario
    const removeUser = async (id) => {
        try {
            setError(null);
            await deleteUser(id);
            setUsers(prev => prev.filter(user => user.id !== id));
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Cargar usuarios al montar
    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return {
        users,
        loading,
        error,
        fetchUsers,
        addUser,
        editUser,
        removeUser,
        setError
    };
};
