import React, { useState } from 'react';
import './Filters.css';

function Filters({ availableFilters, filters, onFilterChange }) {
    const [expanded, setExpanded] = useState(true);

    const handleCheckboxChange = (filterType, value) => {
        const newFilters = { ...filters };
        if (newFilters[filterType].includes(value)) {
            newFilters[filterType] = newFilters[filterType].filter(v => v !== value);
        } else {
            newFilters[filterType] = [...newFilters[filterType], value];
        }
        onFilterChange(newFilters);
    };

    const handleClearAll = () => {
        onFilterChange({ region: [], product: [], month: [] });
    };

    const hasActiveFilters = filters.region.length > 0 || filters.product.length > 0 || filters.month.length > 0;

    return (
        <div className="filters-panel">
            <div className="filters-header">
                <h3>🎯 Filters</h3>
                <button
                    className="toggle-btn"
                    onClick={() => setExpanded(!expanded)}
                >
                    {expanded ? '−' : '+'}
                </button>
            </div>

            {expanded && (
                <>
                    <div className="filter-group">
                        <label className="filter-label">
                            📍 Region
                            <span className="count">{filters.region.length}</span>
                        </label>
                        <div className="filter-options">
                            {availableFilters.regions.map((region) => (
                                <div key={region} className="checkbox-item">
                                    <input
                                        type="checkbox"
                                        id={`region-${region}`}
                                        checked={filters.region.includes(region)}
                                        onChange={() => handleCheckboxChange('region', region)}
                                    />
                                    <label htmlFor={`region-${region}`}>{region}</label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <label className="filter-label">
                            📦 Product
                            <span className="count">{filters.product.length}</span>
                        </label>
                        <div className="filter-options">
                            {availableFilters.products.map((product) => (
                                <div key={product} className="checkbox-item">
                                    <input
                                        type="checkbox"
                                        id={`product-${product}`}
                                        checked={filters.product.includes(product)}
                                        onChange={() => handleCheckboxChange('product', product)}
                                    />
                                    <label htmlFor={`product-${product}`}>{product}</label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <label className="filter-label">
                            📅 Month
                            <span className="count">{filters.month.length}</span>
                        </label>
                        <div className="filter-options">
                            {availableFilters.months.map((month) => (
                                <div key={month} className="checkbox-item">
                                    <input
                                        type="checkbox"
                                        id={`month-${month}`}
                                        checked={filters.month.includes(month)}
                                        onChange={() => handleCheckboxChange('month', month)}
                                    />
                                    <label htmlFor={`month-${month}`}>{month}</label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {hasActiveFilters && (
                        <button className="clear-btn" onClick={handleClearAll}>
                            Clear All
                        </button>
                    )}
                </>
            )}
        </div>
    );
}

export default Filters;
