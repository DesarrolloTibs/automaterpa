import React, { useState } from 'react';
import './DownloadPage.css';
import { Download, Loader } from 'lucide-react';

const DownloadPage: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleDownload = () => {
        setIsLoading(true);
        setIsSuccess(false);

        // Simulate a delay for file generation/fetching
        setTimeout(() => {
            const fileUrl = '/download/Protheus.xlsx';
            const link = document.createElement('a');
            link.href = fileUrl;
            link.setAttribute('download', 'Protheus.xlsx');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setIsLoading(false);
            setIsSuccess(true);

            // Hide success message after a few seconds
            setTimeout(() => setIsSuccess(false), 4000);
        }, 1500);
    };

    return (
        <div className="download-page-container">
            <div className="download-card">
                <h1 className="title">Descargar Reporte Protheus</h1>
                <p className="description">
                    Haz clic en el botón para descargar el reporte Protheus en formato Excel.
                </p>
                <button 
                    className="download-button" 
                    onClick={handleDownload}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <Loader size={20} className="animate-spin" />
                            <span>Generando...</span>
                        </>
                    ) : (
                        <>
                            <Download size={20} />
                            <span>Descargar Protheus</span>
                        </>
                    )}
                </button>
                {isSuccess && (
                    <p className="success-message">
                        ¡La descarga ha comenzado! Revisa tu carpeta de descargas.
                    </p>
                )}
            </div>
        </div>
    );
};

export default DownloadPage;
