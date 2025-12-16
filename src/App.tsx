import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DownloadPage from './pages/DownloadPage';
import UploadPage from './pages/UploadPage';
import ProtectedRoute from './core/guards/ProtectedRoute';
import Layout from './components/Layout/Layout'; // Importar el Layout
import '../src/components/Sidebar/animations.css' // Importar los estilos globales

const App: React.FC = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/login" element={<LoginPage />} />
           
        
            <Route
                path="/download"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <DownloadPage />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/upload"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <UploadPage />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route path="/" element={<Navigate to="/download" />} />
            <Route path="*" element={<Navigate to="/download" />} />
        </Routes>
    </BrowserRouter>
);

const TemplateApp: React.FC = () => <App />;

export default TemplateApp;
