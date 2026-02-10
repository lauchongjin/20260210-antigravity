// Regional Analysis Bar Chart
import { showTooltip, hideTooltip } from '../animations.js';

export function createRegionalChart(data) {
    // Clear previous chart
    d3.select('#regional-chart').selectAll('*').remove();

    const container = document.getElementById('regional-chart');
    const width = container.clientWidth;
    const height = 400;
    const margin = { top: 20, right: 30, bottom: 50, left: 60 };

    const svg = d3.select('#regional-chart')
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    // Aggregate data by region
    const regionalData = d3.rollup(
        data,
        v => ({
            count: v.length,
            avgCharges: d3.mean(v, d => d.charges),
            smokerRate: (v.filter(d => d.smoker).length / v.length) * 100
        }),
        d => d.region
    );

    const regions = Array.from(regionalData, ([region, stats]) => ({
        region,
        ...stats
    })).sort((a, b) => b.avgCharges - a.avgCharges);

    // Scales
    const x = d3.scaleBand()
        .domain(regions.map(d => d.region))
        .range([0, chartWidth])
        .padding(0.3);

    const y = d3.scaleLinear()
        .domain([0, d3.max(regions, d => d.avgCharges)])
        .range([chartHeight, 0]);

    // Color scale
    const colorScale = d3.scaleSequential()
        .domain([d3.min(regions, d => d.avgCharges), d3.max(regions, d => d.avgCharges)])
        .interpolator(d3.interpolateRgb('#4f46e5', '#ec4899'));

    // Add grid
    g.append('g')
        .attr('class', 'grid')
        .attr('opacity', 0.1)
        .call(d3.axisLeft(y)
            .tickSize(-chartWidth)
            .tickFormat(''));

    // Add bars
    g.selectAll('.bar')
        .data(regions)
        .enter()
        .append('rect')
        .attr('class', 'bar')
        .attr('x', d => x(d.region))
        .attr('width', x.bandwidth())
        .attr('y', chartHeight)
        .attr('height', 0)
        .attr('fill', d => colorScale(d.avgCharges))
        .attr('rx', 4)
        .on('mouseover', function (event, d) {
            d3.select(this).attr('opacity', 0.8);
            const tooltip = document.getElementById('tooltip');
            tooltip.innerHTML = `
                <div class="tooltip-content">
                    <h4>${d.region.charAt(0).toUpperCase() + d.region.slice(1)}</h4>
                    <p><strong>Avg Charges:</strong> $${Math.round(d.avgCharges).toLocaleString()}</p>
                    <p><strong>Patients:</strong> ${d.count}</p>
                    <p><strong>Smoker Rate:</strong> ${d.smokerRate.toFixed(1)}%</p>
                </div>
            `;
            showTooltip(tooltip, event.pageX + 10, event.pageY - 10);
        })
        .on('mouseout', function () {
            d3.select(this).attr('opacity', 1);
            hideTooltip(document.getElementById('tooltip'));
        })
        .transition()
        .duration(1000)
        .delay((d, i) => i * 150)
        .attr('y', d => y(d.avgCharges))
        .attr('height', d => chartHeight - y(d.avgCharges));

    // Add value labels on bars
    g.selectAll('.label')
        .data(regions)
        .enter()
        .append('text')
        .attr('class', 'label')
        .attr('x', d => x(d.region) + x.bandwidth() / 2)
        .attr('y', d => y(d.avgCharges) - 5)
        .attr('text-anchor', 'middle')
        .attr('fill', '#f1f5f9')
        .attr('font-size', '12px')
        .attr('font-weight', '600')
        .attr('opacity', 0)
        .text(d => '$' + (d.avgCharges / 1000).toFixed(1) + 'k')
        .transition()
        .duration(800)
        .delay((d, i) => i * 150 + 500)
        .attr('opacity', 1);

    // Add axes
    g.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${chartHeight})`)
        .call(d3.axisBottom(x)
            .tickFormat(d => d.charAt(0).toUpperCase() + d.slice(1)));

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
        .text('Region');

    svg.append('text')
        .attr('transform', 'rotate(-90)')
        .attr('x', -height / 2)
        .attr('y', 15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '12px')
        .text('Average Charges ($)');
}
