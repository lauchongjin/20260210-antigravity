```javascript
// Scatter Plot Chart (Age vs Charges)
import { showTooltip, hideTooltip } from '../animations.js';

export function createScatterChart(data) {
    // Clear previous chart
    d3.select('#scatter-chart').selectAll('*').remove();

    const container = document.getElementById('scatter-chart');
    const width = container.clientWidth;
    const height = 400;
    const margin = { top: 30, right: 30, bottom: 60, left: 70 };

    const svg = d3.select('#scatter-chart')
        .append('svg')
        .attr('width', width)
        .attr('height', height);
    
    // Add radial gradients for scatter points
    const defs = svg.append('defs');
    
    // Blue radial gradient for non-smokers
    const blueRadial = defs.append('radialGradient')
        .attr('id', 'radial-blue');
    blueRadial.append('stop').attr('offset', '0%').attr('stop-color', '#818cf8').attr('stop-opacity', 1);
    blueRadial.append('stop').attr('offset', '100%').attr('stop-color', '#4338ca').attr('stop-opacity', 0.9);
    
    // Red radial gradient for smokers
    const redRadial = defs.append('radialGradient')
        .attr('id', 'radial-red');
    redRadial.append('stop').attr('offset', '0%').attr('stop-color', '#fca5a5').attr('stop-opacity', 1);
    redRadial.append('stop').attr('offset', '100%').attr('stop-color', '#dc2626').attr('stop-opacity', 0.9);

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const g = svg.append('g')
        .attr('transform', `translate(${ margin.left }, ${ margin.top })`);

    // Scales
    const x = d3.scaleLinear()
        .domain([15, 70])
        .range([0, chartWidth]);

    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.charges)])
        .range([chartHeight, 0]);

    // Add grid
    g.append('g')
        .attr('class', 'grid')
        .attr('opacity', 0.1)
        .call(d3.axisLeft(y)
            .tickSize(-chartWidth)
            .tickFormat(''));

    // Add scatter points with enhanced styling
    g.selectAll('.data-point')
        .data(data)
        .enter()
        .append('circle')
        .attr('class', 'data-point')
        .attr('cx', d => x(d.age))
        .attr('cy', d => y(d.charges))
        .attr('r', 0)
        .attr('fill', d => d.smoker ? 'url(#radial-red)' : 'url(#radial-blue)')
        .attr('opacity', 0.75)
        .attr('stroke', d => d.smoker ? '#dc2626' : '#4338ca')
        .attr('stroke-width', 1.5)
        .on('mouseover', function (event, d) {
            d3.select(this)
                .attr('opacity', 1)
                .attr('r', 7)
                .attr('stroke-width', 3)
                .attr('stroke', d.smoker ? '#fca5a5' : '#818cf8');

            const tooltip = document.getElementById('tooltip');
            tooltip.innerHTML = `
    < div class="tooltip-content" >
                    <h4 style="color: ${d.smoker ? '#fca5a5' : '#818cf8'}">${d.smoker ? '🚬 Smoker' : '✓ Non-Smoker'}</h4>
                    <p><strong>Age:</strong> ${d.age} years</p>
                    <p><strong>Charges:</strong> $${d.charges.toLocaleString()}</p>
                    <p><strong>BMI:</strong> ${d.bmi.toFixed(1)}</p>
                    <p><strong>Children:</strong> ${d.children}</p>
                    <p><strong>Region:</strong> ${d.region}</p>
                </div >
    `;
            showTooltip(tooltip, event.pageX + 10, event.pageY - 10);
        })
        .on('mouseout', function (event, d) { // Added 'd' parameter to access data for stroke color
            d3.select(this)
                .attr('opacity', 0.75)
                .attr('r', 4.5)
                .attr('stroke-width', 1.5)
                .attr('stroke', d.smoker ? '#dc2626' : '#4338ca');
            hideTooltip(document.getElementById('tooltip'));
        })
        .transition()
        .duration(800)
        .delay((d, i) => i * 2)
        .attr('r', 4);

    // Add axes
    g.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0, ${ chartHeight })`)
        .call(d3.axisBottom(x));

    g.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y)
            .tickFormat(d => '$' + (d / 1000).toFixed(0) + 'k'));

    // Add labels
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', height - 10)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '12px')
        .text('Age (years)');

    svg.append('text')
        .attr('transform', 'rotate(-90)')
        .attr('x', -height / 2)
        .attr('y', 15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '12px')
        .text('Medical Charges ($)');

    // Add legend
    const legend = svg.append('g')
        .attr('transform', `translate(${ width - 150}, 30)`);

    legend.append('circle')
        .attr('cx', 7)
        .attr('cy', 7)
        .attr('r', 5)
        .attr('fill', '#4f46e5')
        .attr('opacity', 0.6);

    legend.append('text')
        .attr('x', 20)
        .attr('y', 12)
        .attr('fill', '#f1f5f9')
        .attr('font-size', '12px')
        .text('Non-Smokers');

    legend.append('circle')
        .attr('cx', 7)
        .attr('cy', 32)
        .attr('r', 5)
        .attr('fill', '#ef4444')
        .attr('opacity', 0.6);

    legend.append('text')
        .attr('x', 20)
        .attr('y', 37)
        .attr('fill', '#f1f5f9')
        .attr('font-size', '12px')
        .text('Smokers');
}
