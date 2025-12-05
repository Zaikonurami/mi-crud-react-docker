import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../services/api';
import UserForm from '../components/UserForm';
import Alert from '../components/Alert';

const CreateUser = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            setError(null);
            await createUser(formData);
            navigate('/users', { state: { message: 'Usuario creado correctamente' } });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-8">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Crear Usuario</h1>
                    <p className="mt-2 text-sm text-gray-600">
                        Complete el formulario para registrar un nuevo usuario en el sistema
                    </p>
                </div>

                {/* Form Card */}
                <div className="bg-white shadow-lg rounded-xl overflow-hidden">
                    <div className="p-6 sm:p-8">
                        {error && (
                            <Alert
                                type="error"
                                message={error}
                                onClose={() => setError(null)}
                            />
                        )}

                        <UserForm
                            onSubmit={handleSubmit}
                            loading={loading}
                            isEditing={false}
                        />
                    </div>
                </div>

                {/* Info Card */}
                <div className="mt-6 bg-blue-50 rounded-xl p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-blue-800">Información</h3>
                            <div className="mt-2 text-sm text-blue-700">
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>El nombre debe tener al menos 2 caracteres</li>
                                    <li>El email debe ser único y válido</li>
                                    <li>La contraseña debe tener al menos 6 caracteres</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateUser;
