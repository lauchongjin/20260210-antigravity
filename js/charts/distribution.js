// Distribution Chart (Histogram)
import { showTooltip, hideTooltip } from '../animations.js';

export function createDistributionChart(data) {
    // Clear previous chart
    d3.select('#distribution-chart').selectAll('*').remove();

    const container = document.getElementById('distribution-chart');
    const width = container.clientWidth;
    const height = 400;
    const margin = { top: 30, right: 30, bottom: 60, left: 70 };

    const svg = d3.select('#distribution-chart')
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    // Add gradients
    const defs = svg.append('defs');

    // Blue gradient for non-smokers
    const blueGradient = defs.append('linearGradient')
        .attr('id', 'gradient-blue')
        .attr('x1', '0%').attr('y1', '100%')
        .attr('x2', '0%').attr('y2', '0%');
    blueGradient.append('stop').attr('offset', '0%').attr('stop-color', '#3730a3').attr('stop-opacity', 0.8);
    blueGradient.append('stop').attr('offset', '100%').attr('stop-color', '#6366f1').attr('stop-opacity', 0.9);

    // Red gradient for smokers
    const redGradient = defs.append('linearGradient')
        .attr('id', 'gradient-red')
        .attr('x1', '0%').attr('y1', '100%')
        .attr('x2', '0%').attr('y2', '0%');
    redGradient.append('stop').attr('offset', '0%').attr('stop-color', '#991b1b').attr('stop-opacity', 0.8);
    redGradient.append('stop').attr('offset', '100%').attr('stop-color', '#f87171').attr('stop-opacity', 0.9);

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    // Create histogram bins
    const x = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.charges)])
        .range([0, chartWidth]);

    const histogram = d3.histogram()
        .value(d => d.charges)
        .domain(x.domain())
        .thresholds(30);

    const bins = histogram(data);

    const y = d3.scaleLinear()
        .domain([0, d3.max(bins, d => d.length)])
        .range([chartHeight, 0]);

    // Add grid
    g.append('g')
        .attr('class', 'grid')
        .attr('opacity', 0.1)
        .call(d3.axisLeft(y)
            .tickSize(-chartWidth)
            .tickFormat(''));

    // Create bars grouped by smoker status
    const smokerBins = histogram(data.filter(d => d.smoker));
    const nonSmokerBins = histogram(data.filter(d => !d.smoker));

    // Non-smoker bars (blue gradient)
    g.selectAll('.bar-nonsmoker')
        .data(nonSmokerBins)
        .enter()
        .append('rect')
        .attr('class', 'bar bar-nonsmoker')
        .attr('x', d => x(d.x0))
        .attr('width', d => Math.max(0, x(d.x1) - x(d.x0) - 2))
        .attr('y', chartHeight)
        .attr('height', 0)
        .attr('fill', 'url(#gradient-blue)')
        .attr('rx', 4)
        .attr('ry', 4)
        .style('stroke', '#4338ca')
        .style('stroke-width', '1.5px')
        .on('mouseover', function (event, d) {
            d3.select(this)
                .style('stroke', '#6366f1')
                .style('stroke-width', '2px');
            const tooltip = document.getElementById('tooltip');
            tooltip.innerHTML = `
                <div class="tooltip-content">
                    <h4>Non-Smokers</h4>
                    <p><strong>Range:</strong> $${Math.round(d.x0).toLocaleString()} - $${Math.round(d.x1).toLocaleString()}</p>
                    <p><strong>Count:</strong> ${d.length} patients</p>
                </div>
            `;
            showTooltip(tooltip, event.pageX + 10, event.pageY - 10);
        })
        .on('mouseout', function () {
            d3.select(this)
                .style('stroke', '#4338ca')
                .style('stroke-width', '1.5px');
            hideTooltip(document.getElementById('tooltip'));
        })
        .transition()
        .duration(1000)
        .delay((d, i) => i * 30)
        .attr('y', d => y(d.length))
        .attr('height', d => chartHeight - y(d.length));

    // Smoker bars (red gradient)
    g.selectAll('.bar-smoker')
        .data(smokerBins)
        .enter()
        .append('rect')
        .attr('class', 'bar bar-smoker')
        .attr('x', d => x(d.x0))
        .attr('width', d => Math.max(0, x(d.x1) - x(d.x0) - 2))
        .attr('y', chartHeight)
        .attr('height', 0)
        .attr('fill', 'url(#gradient-red)')
        .attr('rx', 4)
        .attr('ry', 4)
        .style('stroke', '#dc2626')
        .style('stroke-width', '1.5px')
        .on('mouseover', function (event, d) {
            d3.select(this)
                .style('stroke', '#f87171')
                .style('stroke-width', '2px');
            const tooltip = document.getElementById('tooltip');
            tooltip.innerHTML = `
                <div class="tooltip-content">
                    <h4>Smokers</h4>
                    <p><strong>Range:</strong> $${Math.round(d.x0).toLocaleString()} - $${Math.round(d.x1).toLocaleString()}</p>
                    <p><strong>Count:</strong> ${d.length} patients</p>
                </div>
            `;
            showTooltip(tooltip, event.pageX + 10, event.pageY - 10);
        })
        .on('mouseout', function () {
            d3.select(this)
                .style('stroke', '#dc2626')
                .style('stroke-width', '1.5px');
            hideTooltip(document.getElementById('tooltip'));
        })
        .transition()
        .duration(1000)
        .delay((d, i) => i * 30 + 300)
        .attr('y', d => y(d.length))
        .attr('height', d => chartHeight - y(d.length));

    // Add axes with improved styling
    g.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${chartHeight})`)
        .call(d3.axisBottom(x)
            .ticks(8)
            .tickFormat(d => '$' + (d / 1000).toFixed(0) + 'k'))
        .selectAll('text')
        .style('font-weight', '500');

    g.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y))
        .selectAll('text')
        .style('font-weight', '500');

    // Add labels with improved styling
    svg.append('text')
        .attr('class', 'chart-label')
        .attr('x', width / 2)
        .attr('y', height - 15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .text('Medical Charges ($)');

    svg.append('text')
        .attr('class', 'chart-label')
        .attr('transform', 'rotate(-90)')
        .attr('x', -height / 2)
        .attr('y', 20)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .text('Number of Patients');

    // Add enhanced legend
    const legend = svg.append('g')
        .attr('class', 'legend-item')
        .attr('transform', `translate(${width - 160}, 35)`);

    // Non-smokers legend
    const nonSmokerLegend = legend.append('g');
    nonSmokerLegend.append('rect')
        .attr('width', 18)
        .attr('height', 18)
        .attr('fill', 'url(#gradient-blue)')
        .attr('rx', 3)
        .style('stroke', '#4338ca')
        .style('stroke-width', '1.5px');

    nonSmokerLegend.append('text')
        .attr('x', 25)
        .attr('y', 14)
        .attr('fill', '#f1f5f9')
        .attr('font-size', '13px')
        .attr('font-weight', '500')
        .text('Non-Smokers');

    // Smokers legend
    const smokerLegend = legend.append('g')
        .attr('transform', 'translate(0, 28)');

    smokerLegend.append('rect')
        .attr('width', 18)
        .attr('height', 18)
        .attr('fill', 'url(#gradient-red)')
        .attr('rx', 3)
        .style('stroke', '#dc2626')
        .style('stroke-width', '1.5px');

    smokerLegend.append('text')
        .attr('x', 25)
        .attr('y', 14)
        .attr('fill', '#f1f5f9')
        .attr('font-size', '13px')
        .attr('font-weight', '500')
        .text('Smokers');
}
