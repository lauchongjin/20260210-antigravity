// Main Application Entry Point
import { loadData } from './data-loader.js';
import { animateEntrance, animateMetric, animateChartUpdate } from './animations.js';
import { createDistributionChart } from './charts/distribution.js';
import { createScatterChart } from './charts/scatter.js';
import { createDemographicsCharts } from './charts/demographics.js';
import { createRegionalChart } from './charts/regional.js';
import { createBMIChart } from './charts/bmi.js';
import { initFilters } from './filters.js';

// Global state
let allData = [];
let filteredData = [];
let currentFilters = {
    smoker: 'all',
    gender: 'all',
    region: 'all'
};

// Initialize the application
async function init() {
    try {
        // Load data
        allData = await loadData('medical-charges.csv');
        filteredData = [...allData];

        // Update metrics
        updateMetrics(filteredData);

        // Create visualizations
        createDistributionChart(filteredData);
        createScatterChart(filteredData);
        createDemographicsCharts(filteredData);
        createRegionalChart(filteredData);
        createBMIChart(filteredData);

        // Initialize filters
        initFilters(handleFilterChange, resetFilters);

        // Animate entrance
        animateEntrance();

    } catch (error) {
        console.error('Error initializing dashboard:', error);
    }
}

// Update hero metrics
function updateMetrics(data) {
    const totalPatients = data.length;
    const avgCharges = d3.mean(data, d => d.charges);
    const smokerCount = data.filter(d => d.smoker).length;
    const smokerRatio = (smokerCount / totalPatients) * 100;
    const avgAge = d3.mean(data, d => d.age);

    // Animate metrics
    animateMetric(document.getElementById('total-patients'), totalPatients, '', '');
    animateMetric(document.getElementById('avg-charges'), Math.round(avgCharges), '$', '');
    animateMetric(document.getElementById('smoker-ratio'), Math.round(smokerRatio), '', '%');
    animateMetric(document.getElementById('avg-age'), Math.round(avgAge), '', ' yrs');
}

// Handle filter changes
function handleFilterChange(filterType, value) {
    currentFilters[filterType] = value;
    applyFilters();
}

// Apply all filters
function applyFilters() {
    filteredData = allData.filter(d => {
        // Smoker filter
        if (currentFilters.smoker !== 'all') {
            const isSmoker = currentFilters.smoker === 'yes';
            if (d.smoker !== isSmoker) return false;
        }

        // Gender filter
        if (currentFilters.gender !== 'all') {
            if (d.sex !== currentFilters.gender) return false;
        }

        // Region filter
        if (currentFilters.region !== 'all') {
            if (d.region !== currentFilters.region) return false;
        }

        return true;
    });

    // Update all visualizations
    updateDashboard();
}

// Reset all filters
function resetFilters() {
    currentFilters = {
        smoker: 'all',
        gender: 'all',
        region: 'all'
    };
    filteredData = [...allData];
    updateDashboard();
}

// Update entire dashboard
function updateDashboard() {
    // Animate chart update
    animateChartUpdate();

    // Update metrics
    updateMetrics(filteredData);

    // Update charts
    setTimeout(() => {
        createDistributionChart(filteredData);
        createScatterChart(filteredData);
        createDemographicsCharts(filteredData);
        createRegionalChart(filteredData);
        createBMIChart(filteredData);
    }, 200);
}

// Export for global access
window.dashboardApp = {
    getData: () => filteredData,
    getAllData: () => allData,
    getFilters: () => currentFilters
};

// Start the application
init();
