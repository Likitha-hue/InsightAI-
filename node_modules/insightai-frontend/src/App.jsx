import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ChatInterface from './components/ChatInterface';
import Dashboard from './components/Dashboard';
import Filters from './components/Filters';
import FileUpload from './components/FileUpload';
import './App.css';

function App() {
    const [chatHistory, setChatHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentData, setCurrentData] = useState(null);
    const [currentChartType, setCurrentChartType] = useState(null);
    const [filters, setFilters] = useState({ region: [], product: [], month: [] });
    const [availableFilters, setAvailableFilters] = useState({
        regions: [],
        products: [],
        months: []
    });
    const [showUpload, setShowUpload] = useState(false);
    const [serverStatus, setServerStatus] = useState('checking');

    // Check server health on mount
    useEffect(() => {
        const checkHealth = async () => {
            try {
                await axios.get('/api/health', { timeout: 5000 });
                setServerStatus('connected');
            } catch (error) {
                setServerStatus('disconnected');
            }
        };

        checkHealth();
        const interval = setInterval(checkHealth, 30000);
        return () => clearInterval(interval);
    }, []);

    // Fetch available filters on mount
    useEffect(() => {
        const fetchFilters = async () => {
            try {
                const regionsRes = await axios.get('/api/filters/regions');
                const productsRes = await axios.get('/api/filters/products');
                const monthsRes = await axios.get('/api/filters/months');

                setAvailableFilters({
                    regions: regionsRes.data.regions,
                    products: productsRes.data.products,
                    months: monthsRes.data.months || []
                });
            } catch (error) {
                console.error('Error fetching filters:', error);
            }
        };

        fetchFilters();
    }, []);

    const handleQuery = async (query) => {
        setLoading(true);

        try {
            const response = await axios.post('/api/queries/execute', {
                query,
                filters,
                useGemini: true
            });

            const { data, chartType, sql, message } = response.data;

            setChatHistory(prev => [
                ...prev,
                { type: 'user', message: query },
                { type: 'assistant', message: message || `Found ${data.length} results`, sql, data, chartType }
            ]);

            setCurrentData(data);
            setCurrentChartType(chartType);
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Error executing query';
            setChatHistory(prev => [
                ...prev,
                { type: 'user', message: query },
                { type: 'error', message: errorMessage }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <div className="header-content">
                    <div className="logo-section">
                        <div className="logo">✨</div>
                        <div>
                            <h1>InsightAI</h1>
                            <p>Conversational BI Dashboard</p>
                        </div>
                    </div>
                    <div className={`status-indicator ${serverStatus}`} title={`Server: ${serverStatus}`}>
                        <span className="status-dot"></span>
                        <span className="status-text">{serverStatus}</span>
                    </div>
                </div>
            </header>

            {showUpload && (
                <FileUpload onClose={() => setShowUpload(false)} />
            )}

            <div className="app-layout">
                <div className="sidebar">
                    <Filters
                        availableFilters={availableFilters}
                        filters={filters}
                        onFilterChange={handleFilterChange}
                    />
                    <button className="upload-btn" onClick={() => setShowUpload(!showUpload)}>
                        📁 Upload CSV Data
                    </button>
                </div>

                <div className="main-content">
                    <div className="chat-section">
                        <ChatInterface
                            chatHistory={chatHistory}
                            onQuery={handleQuery}
                            loading={loading}
                        />
                    </div>

                    <div className="dashboard-section">
                        {currentData && currentChartType && (
                            <Dashboard
                                data={currentData}
                                chartType={currentChartType}
                            />
                        )}
                        {!currentData && (
                            <div className="empty-state">
                                <div className="empty-icon">📊</div>
                                <h2>Welcome to InsightAI</h2>
                                <p>Ask a natural language question to generate insights</p>
                                <div className="empty-hints">
                                    <p>💡 Try asking:</p>
                                    <ul>
                                        <li>"Show monthly sales revenue by region"</li>
                                        <li>"What's the total profit by product?"</li>
                                        <li>"Display East region sales"</li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
