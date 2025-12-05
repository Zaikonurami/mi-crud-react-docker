const API_URL = 'http://localhost:8080/api';

// Obtener todos los usuarios
export const getUsers = async () => {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) {
        throw new Error('Error al obtener usuarios');
    }
    return response.json();
};

// Obtener un usuario por ID
export const getUserById = async (id) => {
    const response = await fetch(`${API_URL}/users/${id}`);
    if (!response.ok) {
        throw new Error('Error al obtener el usuario');
    }
    return response.json();
};

// Crear un nuevo usuario
export const createUser = async (userData) => {
    const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Error al crear el usuario');
    }

    return data;
};

// Actualizar un usuario
export const updateUser = async (id, userData) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Error al actualizar el usuario');
    }

    return data;
};

// Eliminar un usuario
export const deleteUser = async (id) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Error al eliminar el usuario');
    }

    return true;
};

// Verificar salud de la API
export const checkHealth = async () => {
    const response = await fetch('http://localhost:8080/health');
    return response.json();
};
