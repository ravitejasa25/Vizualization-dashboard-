// Sample Data
const salesData = [
    { date: '2023-01-15', product: 'Laptop Pro', category: 'Electronics', region: 'North', sales: 1200, profit: 300, quantity: 1 },
    { date: '2023-01-20', product: 'Desk Chair', category: 'Home', region: 'South', sales: 250, profit: 50, quantity: 2 },
    { date: '2023-02-10', product: 'Smartphone X', category: 'Electronics', region: 'East', sales: 800, profit: 200, quantity: 1 },
    { date: '2023-02-25', product: 'Cotton T-Shirt', category: 'Clothing', region: 'West', sales: 45, profit: 15, quantity: 3 },
    { date: '2023-03-05', product: 'Coffee Maker', category: 'Home', region: 'North', sales: 150, profit: 40, quantity: 1 },
    { date: '2023-03-18', product: 'Wireless Mouse', category: 'Electronics', region: 'South', sales: 35, profit: 10, quantity: 5 },
    { date: '2023-04-12', product: 'Running Shoes', category: 'Clothing', region: 'East', sales: 120, profit: 40, quantity: 1 },
    { date: '2023-04-28', product: 'Laptop Pro', category: 'Electronics', region: 'West', sales: 1200, profit: 300, quantity: 1 },
    { date: '2023-05-10', product: 'Desk Lamp', category: 'Home', region: 'North', sales: 60, profit: 20, quantity: 2 },
    { date: '2023-05-22', product: 'Winter Jacket', category: 'Clothing', region: 'South', sales: 200, profit: 60, quantity: 1 },
    { date: '2023-06-05', product: 'Smartphone X', category: 'Electronics', region: 'East', sales: 800, profit: 200, quantity: 2 },
    { date: '2023-06-15', product: 'Office Desk', category: 'Home', region: 'West', sales: 450, profit: 120, quantity: 1 },
    { date: '2024-01-10', product: 'Laptop Pro', category: 'Electronics', region: 'North', sales: 1200, profit: 300, quantity: 1 },
    { date: '2024-01-25', product: 'Running Shoes', category: 'Clothing', region: 'South', sales: 120, profit: 40, quantity: 2 },
    { date: '2024-02-14', product: 'Smart Watch', category: 'Electronics', region: 'East', sales: 300, profit: 100, quantity: 3 },
    { date: '2024-02-28', product: 'Coffee Maker', category: 'Home', region: 'West', sales: 150, profit: 40, quantity: 1 },
    { date: '2024-03-10', product: 'Denim Jeans', category: 'Clothing', region: 'North', sales: 80, profit: 25, quantity: 4 },
    { date: '2024-03-22', product: 'Wireless Earbuds', category: 'Electronics', region: 'South', sales: 150, profit: 60, quantity: 2 },
    { date: '2024-04-05', product: 'Office Chair', category: 'Home', region: 'East', sales: 250, profit: 75, quantity: 1 },
    { date: '2024-04-18', product: 'Tablet Pro', category: 'Electronics', region: 'West', sales: 600, profit: 150, quantity: 1 },
    { date: '2024-05-02', product: 'Summer T-Shirt', category: 'Clothing', region: 'North', sales: 30, profit: 10, quantity: 5 },
    { date: '2024-05-15', product: 'Smart TV', category: 'Electronics', region: 'South', sales: 1500, profit: 400, quantity: 1 },
    { date: '2024-06-08', product: 'Blender', category: 'Home', region: 'East', sales: 90, profit: 30, quantity: 2 },
    { date: '2024-06-20', product: 'Smartphone X', category: 'Electronics', region: 'West', sales: 800, profit: 200, quantity: 1 }
];

// Chart Instances Global Array
const chartInstances = {
    salesTrend: null,
    categorySales: null,
    regionSales: null,
    profitAnalysis: null,
    topProducts: null
};

// Global Colors Theme
const colors = {
    primary: '#4361ee',
    secondary: '#3f37c9',
    success: '#4cc9f0',
    warning: '#f72585',
    info: '#4895ef',
    light: '#edf2f4',
    text: '#2b2d42'
};

// Set Chart.js Defaults
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = colors.text;

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    updateDashboard(salesData);

    // Event Listeners for Filters
    document.getElementById('dateFilter').addEventListener('change', handleFilters);
    document.getElementById('regionFilter').addEventListener('change', handleFilters);
    document.getElementById('categoryFilter').addEventListener('change', handleFilters);
    document.getElementById('searchInput').addEventListener('input', handleFilters);
    
    // Export Button Event
    document.getElementById('exportBtn').addEventListener('click', () => {
        alert('Data export initialized. (Simulated functionality)');
    });
});

// Filter Handling Logic
function handleFilters() {
    const yearFilter = document.getElementById('dateFilter').value;
    const regionFilter = document.getElementById('regionFilter').value;
    const categoryFilter = document.getElementById('categoryFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    const filteredData = salesData.filter(item => {
        const matchYear = yearFilter === 'all' || item.date.startsWith(yearFilter);
        const matchRegion = regionFilter === 'all' || item.region === regionFilter;
        const matchCategory = categoryFilter === 'all' || item.category === categoryFilter;
        const matchSearch = item.product.toLowerCase().includes(searchTerm);
        
        return matchYear && matchRegion && matchCategory && matchSearch;
    });

    updateDashboard(filteredData);
}

// Update the Entire Dashboard
function updateDashboard(data) {
    updateSummaryCards(data);
    
    // Render new charts
    renderSalesTrendChart(data);
    renderCategorySalesChart(data);
    renderRegionSalesChart(data);
    renderProfitAnalysisChart(data);
    renderTopProductsChart(data);
}

// Update Summary Cards Data
function updateSummaryCards(data) {
    const totalSales = data.reduce((sum, item) => sum + item.sales, 0);
    const totalOrders = data.length;
    const totalProfit = data.reduce((sum, item) => sum + item.profit, 0);
    
    // In this sample, consider unique customer via unique order regions for demo purposes
    const totalCustomers = new Set(data.map(item => item.date + item.region)).size;

    // Adding basic counting animation look (direct assignment for simplicity)
    document.getElementById('totalSales').textContent = `$${totalSales.toLocaleString()}`;
    document.getElementById('totalOrders').textContent = totalOrders.toLocaleString();
    document.getElementById('totalProfit').textContent = `$${totalProfit.toLocaleString()}`;
    document.getElementById('totalCustomers').textContent = totalCustomers.toLocaleString();
}

// Destroy Chart Helper
function destroyChart(chartName) {
    if (chartInstances[chartName]) {
        chartInstances[chartName].destroy();
    }
}

// Chart 1: Sales Trend (Line Chart)
function renderSalesTrendChart(data) {
    destroyChart('salesTrend');
    const ctx = document.getElementById('salesTrendChart').getContext('2d');
    
    // Aggregate by month
    const monthlyData = {};
    data.forEach(item => {
        const month = item.date.substring(0, 7); // YYYY-MM
        monthlyData[month] = (monthlyData[month] || 0) + item.sales;
    });

    const sortedMonths = Object.keys(monthlyData).sort();
    const labels = sortedMonths.map(monthStr => {
        const date = new Date(monthStr + '-01');
        return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    });
    const values = sortedMonths.map(month => monthlyData[month]);

    chartInstances.salesTrend = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Monthly Sales ($)',
                data: values,
                borderColor: colors.primary,
                backgroundColor: 'rgba(67, 97, 238, 0.1)',
                borderWidth: 3,
                pointBackgroundColor: colors.primary,
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4 // Smooth curve
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) label += ': ';
                            if (context.parsed.y !== null) {
                                label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { borderDash: [5, 5], color: colors.light }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}

// Chart 2: Category-wise Sales (Bar Chart)
function renderCategorySalesChart(data) {
    destroyChart('categorySales');
    const ctx = document.getElementById('categorySalesChart').getContext('2d');
    
    // Aggregate by category
    const categoryData = {};
    data.forEach(item => {
        categoryData[item.category] = (categoryData[item.category] || 0) + item.sales;
    });

    const labels = Object.keys(categoryData);
    const values = Object.values(categoryData);

    chartInstances.categorySales = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Sales by Category',
                data: values,
                backgroundColor: [colors.primary, colors.success, colors.warning],
                borderRadius: 6,
                borderWidth: 0,
                barThickness: 40
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { borderDash: [5, 5], color: colors.light }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}

// Chart 3: Region-wise Sales (Pie Chart)
function renderRegionSalesChart(data) {
    destroyChart('regionSales');
    const ctx = document.getElementById('regionSalesChart').getContext('2d');
    
    // Aggregate by region
    const regionData = {};
    data.forEach(item => {
        regionData[item.region] = (regionData[item.region] || 0) + item.sales;
    });

    const labels = Object.keys(regionData);
    const values = Object.values(regionData);

    chartInstances.regionSales = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [colors.primary, colors.success, colors.warning, colors.info],
                borderWidth: 2,
                borderColor: '#ffffff',
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { 
                        usePointStyle: true, 
                        padding: 20,
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

// Chart 4: Profit Analysis (Area Chart)
function renderProfitAnalysisChart(data) {
    destroyChart('profitAnalysis');
    const ctx = document.getElementById('profitAnalysisChart').getContext('2d');
    
    // Aggregate by month
    const monthlyData = {};
    data.forEach(item => {
        const month = item.date.substring(0, 7); // YYYY-MM
        monthlyData[month] = (monthlyData[month] || 0) + item.profit;
    });

    const sortedMonths = Object.keys(monthlyData).sort();
    const labels = sortedMonths.map(monthStr => {
        const date = new Date(monthStr + '-01');
        return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    });
    const values = sortedMonths.map(month => monthlyData[month]);

    chartInstances.profitAnalysis = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Monthly Profit',
                data: values,
                borderColor: colors.success,
                backgroundColor: 'rgba(76, 201, 240, 0.2)',
                borderWidth: 2,
                pointBackgroundColor: colors.success,
                pointBorderColor: '#fff',
                pointRadius: 4,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { borderDash: [5, 5], color: colors.light }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}

// Chart 5: Top Products (Horizontal Bar Chart)
function renderTopProductsChart(data) {
    destroyChart('topProducts');
    const ctx = document.getElementById('topProductsChart').getContext('2d');
    
    // Aggregate by product
    const productData = {};
    data.forEach(item => {
        productData[item.product] = (productData[item.product] || 0) + item.sales;
    });

    // Sort products by sales descending and get top 5
    const sortedProducts = Object.keys(productData)
        .map(key => ({ product: key, sales: productData[key] }))
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 5);

    const labels = sortedProducts.map(item => item.product);
    const values = sortedProducts.map(item => item.sales);

    chartInstances.topProducts = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Sales ($)',
                data: values,
                backgroundColor: colors.info,
                borderRadius: 4,
                barThickness: 20
            }]
        },
        options: {
            indexAxis: 'y', // Makes it horizontal
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: { borderDash: [5, 5], color: colors.light }
                },
                y: {
                    grid: { display: false }
                }
            }
        }
    });
}
