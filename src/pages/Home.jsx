import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { checkHealth } from '../services/api';

const Home = () => {
    const [apiStatus, setApiStatus] = useState({ loading: true, ok: false });

    useEffect(() => {
        const checkApi = async () => {
            try {
                const result = await checkHealth();
                setApiStatus({ loading: false, ok: result.ok });
            } catch (error) {
                setApiStatus({ loading: false, ok: false });
            }
        };
        checkApi();
    }, []);

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Hero Section */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                        Gestión de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Usuarios</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Aplicación CRUD completa desarrollada con React, Vite y TailwindCSS
                    </p>
                </div>

                {/* API Status Card */}
                <div className="max-w-md mx-auto mb-12">
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Estado de la API</h3>
                        <div className="flex items-center space-x-3">
                            {apiStatus.loading ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                                    <span className="text-gray-600">Verificando conexión...</span>
                                </>
                            ) : apiStatus.ok ? (
                                <>
                                    <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center">
                                        <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span className="text-green-600 font-medium">API conectada correctamente</span>
                                </>
                            ) : (
                                <>
                                    <div className="h-5 w-5 rounded-full bg-red-500 flex items-center justify-center">
                                        <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span className="text-red-600 font-medium">API no disponible</span>
                                </>
                            )}
                        </div>
                        {!apiStatus.loading && !apiStatus.ok && (
                            <p className="mt-3 text-sm text-gray-500">
                                Asegúrate de ejecutar: <code className="bg-gray-100 px-2 py-1 rounded">docker compose up --build</code>
                            </p>
                        )}
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                            <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Crear</h3>
                        <p className="text-gray-600">Agrega nuevos usuarios con validación de formularios</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                            <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Leer</h3>
                        <p className="text-gray-600">Visualiza la lista completa de usuarios registrados</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="h-12 w-12 rounded-lg bg-yellow-100 flex items-center justify-center mb-4">
                            <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Actualizar</h3>
                        <p className="text-gray-600">Modifica la información de usuarios existentes</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="h-12 w-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
                            <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Eliminar</h3>
                        <p className="text-gray-600">Elimina usuarios con confirmación de seguridad</p>
                    </div>
                </div>

                {/* CTA Button */}
                <div className="text-center">
                    <Link
                        to="/users"
                        className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                    >
                        <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Gestionar Usuarios
                    </Link>
                </div>

                {/* Tech Stack */}
                <div className="mt-16 text-center">
                    <p className="text-gray-500 mb-4">Tecnologías utilizadas</p>
                    <div className="flex justify-center items-center space-x-8 flex-wrap gap-4">
                        <span className="px-4 py-2 bg-white rounded-lg shadow text-gray-700 font-medium">⚛️ React</span>
                        <span className="px-4 py-2 bg-white rounded-lg shadow text-gray-700 font-medium">⚡ Vite</span>
                        <span className="px-4 py-2 bg-white rounded-lg shadow text-gray-700 font-medium">🎨 TailwindCSS</span>
                        <span className="px-4 py-2 bg-white rounded-lg shadow text-gray-700 font-medium">🐳 Docker</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
