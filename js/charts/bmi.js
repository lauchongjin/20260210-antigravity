// BMI Category Analysis Chart
import { getBMICategory } from '../data-loader.js';
import { showTooltip, hideTooltip } from '../animations.js';

export function createBMIChart(data) {
    // Clear previous chart
    d3.select('#bmi-chart').selectAll('*').remove();

    const container = document.getElementById('bmi-chart');
    const width = container.clientWidth;
    const height = 400;
    const margin = { top: 20, right: 120, bottom: 50, left: 60 };

    const svg = d3.select('#bmi-chart')
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    // Categorize data by BMI
    const bmiData = data.map(d => ({
        ...d,
        bmiCategory: getBMICategory(d.bmi)
    }));

    // Aggregate by BMI category
    const categories = ['Underweight', 'Normal', 'Overweight', 'Obese'];
    const aggregated = categories.map(category => {
        const filtered = bmiData.filter(d => d.bmiCategory === category);
        return {
            category,
            count: filtered.length,
            avgCharges: d3.mean(filtered, d => d.charges) || 0,
            smokers: filtered.filter(d => d.smoker).length,
            nonSmokers: filtered.filter(d => !d.smoker).length
        };
    });

    // Scales
    const x = d3.scaleBand()
        .domain(categories)
        .range([0, chartWidth])
        .padding(0.3);

    const y = d3.scaleLinear()
        .domain([0, d3.max(aggregated, d => d.count)])
        .range([chartHeight, 0]);

    // Stack data
    const stack = d3.stack()
        .keys(['nonSmokers', 'smokers']);

    const stackedData = stack(aggregated);

    // Color scale
    const color = d3.scaleOrdinal()
        .domain(['nonSmokers', 'smokers'])
        .range(['#4f46e5', '#ef4444']);

    // Add grid
    g.append('g')
        .attr('class', 'grid')
        .attr('opacity', 0.1)
        .call(d3.axisLeft(y)
            .tickSize(-chartWidth)
            .tickFormat(''));

    // Create stacked bars
    const layers = g.selectAll('.layer')
        .data(stackedData)
        .enter()
        .append('g')
        .attr('class', 'layer')
        .attr('fill', d => color(d.key));

    layers.selectAll('rect')
        .data(d => d)
        .enter()
        .append('rect')
        .attr('x', d => x(d.data.category))
        .attr('width', x.bandwidth())
        .attr('y', chartHeight)
        .attr('height', 0)
        .attr('rx', 4)
        .on('mouseover', function (event, d) {
            const layer = d3.select(this.parentNode).datum();
            const key = layer.key;
            const value = d[1] - d[0];

            d3.select(this).attr('opacity', 0.8);
            const tooltip = document.getElementById('tooltip');
            tooltip.innerHTML = `
                <div class="tooltip-content">
                    <h4>${d.data.category}</h4>
                    <p><strong>${key === 'smokers' ? 'Smokers' : 'Non-Smokers'}:</strong> ${value}</p>
                    <p><strong>Total:</strong> ${d.data.count}</p>
                    <p><strong>Avg Charges:</strong> $${Math.round(d.data.avgCharges).toLocaleString()}</p>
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
        .delay((d, i) => i * 100)
        .attr('y', d => y(d[1]))
        .attr('height', d => y(d[0]) - y(d[1]));

    // Add axes
    g.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${chartHeight})`)
        .call(d3.axisBottom(x));

    g.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y));

    // Add labels
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', height - 10)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '12px')
        .text('BMI Category');

    svg.append('text')
        .attr('transform', 'rotate(-90)')
        .attr('x', -height / 2)
        .attr('y', 15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '12px')
        .text('Number of Patients');

    // Add legend
    const legend = svg.append('g')
        .attr('transform', `translate(${width - 110}, 30)`);

    const legendData = [
        { key: 'nonSmokers', label: 'Non-Smokers' },
        { key: 'smokers', label: 'Smokers' }
    ];

    legendData.forEach((item, i) => {
        const legendRow = legend.append('g')
            .attr('transform', `translate(0, ${i * 25})`);

        legendRow.append('rect')
            .attr('width', 15)
            .attr('height', 15)
            .attr('fill', color(item.key))
            .attr('rx', 2);

        legendRow.append('text')
            .attr('x', 20)
            .attr('y', 12)
            .attr('fill', '#f1f5f9')
            .attr('font-size', '12px')
            .text(item.label);
    });
}
