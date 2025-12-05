import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUsers } from '../hooks/useUsers';
import UserList from '../components/UserList';
import Alert from '../components/Alert';
import ConfirmModal from '../components/ConfirmModal';

const Users = () => {
    const { users, loading, error, removeUser, setError, fetchUsers } = useUsers();
    const [successMessage, setSuccessMessage] = useState('');
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, userId: null, userName: '' });

    const handleDeleteClick = (userId, userName) => {
        setDeleteModal({ isOpen: true, userId, userName });
    };

    const handleConfirmDelete = async () => {
        const result = await removeUser(deleteModal.userId);
        setDeleteModal({ isOpen: false, userId: null, userName: '' });

        if (result.success) {
            setSuccessMessage('Usuario eliminado correctamente');
            setTimeout(() => setSuccessMessage(''), 3000);
        }
    };

    const handleCancelDelete = () => {
        setDeleteModal({ isOpen: false, userId: null, userName: '' });
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="sm:flex sm:items-center sm:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Usuarios</h1>
                        <p className="mt-2 text-sm text-gray-700">
                            Lista de todos los usuarios registrados en el sistema
                        </p>
                    </div>
                    <div className="mt-4 sm:mt-0 flex space-x-3">
                        <button
                            onClick={fetchUsers}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                        >
                            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Actualizar
                        </button>
                        <Link
                            to="/users/create"
                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                        >
                            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            Nuevo Usuario
                        </Link>
                    </div>
                </div>

                {/* Alerts */}
                {successMessage && (
                    <Alert
                        type="success"
                        message={successMessage}
                        onClose={() => setSuccessMessage('')}
                    />
                )}

                {error && (
                    <Alert
                        type="error"
                        message={error}
                        onClose={() => setError(null)}
                    />
                )}

                {/* Stats */}
                <div className="mb-6">
                    <div className="bg-white rounded-lg shadow px-5 py-4 inline-flex items-center space-x-3">
                        <div className="flex-shrink-0">
                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total usuarios</p>
                            <p className="text-2xl font-bold text-gray-900">{users.length}</p>
                        </div>
                    </div>
                </div>

                {/* User List */}
                <div className="bg-white shadow-lg rounded-xl overflow-hidden">
                    <UserList
                        users={users}
                        onDelete={handleDeleteClick}
                        loading={loading}
                    />
                </div>

                {/* Delete Confirmation Modal */}
                <ConfirmModal
                    isOpen={deleteModal.isOpen}
                    title="Eliminar usuario"
                    message={`¿Estás seguro de que deseas eliminar a "${deleteModal.userName}"? Esta acción no se puede deshacer.`}
                    confirmText="Eliminar"
                    cancelText="Cancelar"
                    type="danger"
                    onConfirm={handleConfirmDelete}
                    onCancel={handleCancelDelete}
                />
            </div>
        </div>
    );
};

export default Users;
