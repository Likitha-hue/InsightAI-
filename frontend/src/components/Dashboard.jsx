import React from 'react';
import {
    BarChart, Bar, LineChart, Line, PieChart, Pie,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    ResponsiveContainer, Cell, AreaChart, Area
} from 'recharts';
import './Dashboard.css';

function Dashboard({ data, chartType }) {
    const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b', '#fa709a'];

    const renderChart = () => {
        if (chartType === 'bar') {
            return (
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey={Object.keys(data[0])[0]} />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        {Object.keys(data[0]).slice(1).map((key, idx) => (
                            <Bar
                                key={key}
                                dataKey={key}
                                fill={COLORS[idx % COLORS.length]}
                                radius={[8, 8, 0, 0]}
                            />
                        ))}
                    </BarChart>
                </ResponsiveContainer>
            );
        }

        if (chartType === 'line') {
            return (
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey={Object.keys(data[0])[0]} />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        {Object.keys(data[0]).slice(1).map((key, idx) => (
                            <Line
                                key={key}
                                type="monotone"
                                dataKey={key}
                                stroke={COLORS[idx % COLORS.length]}
                                strokeWidth={2}
                                dot={{ fill: COLORS[idx % COLORS.length], r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            );
        }

        if (chartType === 'area') {
            return (
                <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey={Object.keys(data[0])[0]} />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        {Object.keys(data[0]).slice(1).map((key, idx) => (
                            <Area
                                key={key}
                                type="monotone"
                                dataKey={key}
                                fill={COLORS[idx % COLORS.length]}
                                stroke={COLORS[idx % COLORS.length]}
                                fillOpacity={0.6}
                            />
                        ))}
                    </AreaChart>
                </ResponsiveContainer>
            );
        }

        if (chartType === 'pie') {
            const pieData = data.slice(0, 5); // Limit to 5 items for pie chart
            const keyToVisualize = Object.keys(data[0]).find(
                k => typeof data[0][k] === 'number' && !k.includes('id')
            );

            return (
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={pieData}
                            dataKey={keyToVisualize}
                            nameKey={Object.keys(data[0])[0]}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            label
                        >
                            {pieData.map((_, idx) => (
                                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
            );
        }

        // Table view for default
        return (
            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            {Object.keys(data[0]).map((key) => (
                                <th key={key}>{key}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.slice(0, 10).map((row, idx) => (
                            <tr key={idx}>
                                {Object.values(row).map((val, vidx) => (
                                    <td key={vidx}>
                                        {typeof val === 'number' ? val.toFixed(2) : val}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {data.length > 10 && <p className="table-note">Showing 10 of {data.length} rows</p>}
            </div>
        );
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>📊 Results</h2>
                <span className="result-count">{data.length} rows</span>
            </div>
            <div className="chart-container">
                {renderChart()}
            </div>
        </div>
    );
}

function CustomTooltip({ active, payload }) {
    if (active && payload && payload.length) {
        return (
            <div className="custom-tooltip">
                {payload.map((entry, idx) => (
                    <div key={idx} style={{ color: entry.color }}>
                        <strong>{entry.name}:</strong> {typeof entry.value === 'number' ? entry.value.toFixed(2) : entry.value}
                    </div>
                ))}
            </div>
        );
    }
    return null;
}

export default Dashboard;
