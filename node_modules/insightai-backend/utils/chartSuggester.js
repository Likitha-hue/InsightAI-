// Chart type suggester based on data characteristics

const suggestChartType = (query, data) => {
    const lowerQuery = query.toLowerCase();

    if (data.length === 0) {
        return 'table';
    }

    // If query mentions specific chart type
    if (lowerQuery.includes('pie')) return 'pie';
    if (lowerQuery.includes('bar')) return 'bar';
    if (lowerQuery.includes('line')) return 'line';
    if (lowerQuery.includes('area')) return 'area';

    // Check if data has a time dimension (month)
    const hasMonth = data.some(row => row.month);
    const hasRegion = data.some(row => row.region);
    const hasProduct = data.some(row => row.product);

    // If grouped by month, use line chart for trend analysis
    if (hasMonth && !hasRegion && !hasProduct) {
        return 'line';
    }

    // If grouped by region or product with aggregates, use bar chart
    if ((hasRegion || hasProduct) && !hasMonth) {
        return 'bar';
    }

    // If small amount of data, use pie chart
    if (data.length <= 5 && !hasMonth) {
        return 'pie';
    }

    // If multiple columns, use table
    if (Object.keys(data[0]).length > 3) {
        return 'table';
    }

    // Default to bar chart
    return 'bar';
};

module.exports = {
    suggestChartType
};
