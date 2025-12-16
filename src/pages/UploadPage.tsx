import React, { useState } from 'react';
import './UploadPage.css';
import { UploadCloud, FileCheck, AlertCircle, Loader } from 'lucide-react';

type LayoutProtheusRow = string[];
type LayoutProtheusData = LayoutProtheusRow[];

const UploadPage: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [headers, setHeaders] = useState<LayoutProtheusRow>([]);
    const [data, setData] = useState<LayoutProtheusData>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (!selectedFile) return;

        setIsLoading(true);
        setError(null);
        setData([]);
        setHeaders([]);
        setFile(selectedFile);

        if (selectedFile.type !== 'text/csv' && !selectedFile.name.endsWith('.csv')) {
            setError('Por favor, selecciona un archivo de Layout Protheus.');
            setIsLoading(false);
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target?.result as string;
            // Simple Layout Protheus parser
            try {
                const lines = text.trim().split('\n');
                const headerRow = lines.shift()?.split(',') || [];
                const dataRows = lines.map(line => line.split(','));

                setHeaders(headerRow);
                setData(dataRows);
                setError(null);
            } catch (err) {
                setError('Error al procesar el archivo de Layout Protheus.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        reader.onerror = () => {
            setError('No se pudo leer el archivo.');
            setIsLoading(false);
        };
        reader.readAsText(selectedFile);
    };

    return (
        <div className="upload-page-container">
            <div className="upload-card">
                <h1 className="title">Subir layout Protheus</h1>
                <p className="description">
                    Selecciona un layout Protheus para ver una vista previa de los datos antes de procesarlos.
                </p>

                <div className="upload-area">
                    <input
                        type="file"
                        id="file-upload"
                        accept=".csv"
                        onChange={handleFileChange}
                        disabled={isLoading}
                    />
                    <label htmlFor="file-upload" className="upload-label">
                        <UploadCloud size={48} />
                        {isLoading ? (
                            <span>Procesando...</span>
                        ) : (
                            <span>{file ? file.name : 'Selecciona o arrastra un archivo'}</span>
                        )}
                    </label>
                </div>
                
                {isLoading && <Loader className="spinner" />}

                {error && (
                    <div className="message error-message">
                        <AlertCircle size={20} />
                        <span>{error}</span>
                    </div>
                )}

                {data.length > 0 && !isLoading && (
                    <div className="message success-message">
                        <FileCheck size={20} />
                        <span>Archivo cargado con éxito. Mostrando {data.length} registros.</span>
                    </div>
                )}
            </div>

            {data.length > 0 && !isLoading && (
                <div className="preview-table-container">
                    <h2 className="preview-title">Vista Previa</h2>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    {headers.map((header, index) => (
                                        <th key={index}>{header}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((row, rowIndex) => (
                                    <tr key={rowIndex}>
                                        {row.map((cell, cellIndex) => (
                                            <td key={cellIndex}>{cell}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UploadPage;
