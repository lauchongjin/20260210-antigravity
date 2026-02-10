// Demographics Donut Charts
export function createDemographicsCharts(data) {
    // Clear previous charts
    d3.select('#demographics-chart').selectAll('*').remove();

    const container = document.getElementById('demographics-chart');
    const width = container.clientWidth / 2 - 20;
    const height = 200;
    const radius = Math.min(width, height) / 2 - 20;

    // Gender distribution
    createDonut(
        data,
        '#demographics-chart',
        d => d.sex,
        'Gender',
        { male: '#4f46e5', female: '#ec4899' },
        0
    );

    // Smoker distribution
    createDonut(
        data,
        '#demographics-chart',
        d => d.smoker ? 'Smoker' : 'Non-Smoker',
        'Smoking Status',
        { 'Smoker': '#ef4444', 'Non-Smoker': '#10b981' },
        1
    );

    // Region distribution
    createDonut(
        data,
        '#demographics-chart',
        d => d.region,
        'Region',
        {
            'northeast': '#4f46e5',
            'northwest': '#7c3aed',
            'southeast': '#ec4899',
            'southwest': '#f59e0b'
        },
        2
    );

    // Children distribution
    const childrenData = d3.rollup(data, v => v.length, d => d.children === 0 ? 'No Children' : 'Has Children');
    createDonut(
        data,
        '#demographics-chart',
        d => d.children === 0 ? 'No Children' : 'Has Children',
        'Children',
        { 'No Children': '#64748b', 'Has Children': '#06b6d4' },
        3
    );
}

function createDonut(data, container, accessor, title, colorMap, index) {
    const width = document.getElementById('demographics-chart').clientWidth / 2 - 20;
    const height = 200;
    const radius = Math.min(width, height) / 2 - 20;

    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .append('g')
        .attr('transform', `translate(${width / 2},${height / 2})`);

    // Aggregate data
    const aggregated = d3.rollup(data, v => v.length, accessor);
    const pieData = Array.from(aggregated, ([key, value]) => ({ key, value }));

    // Color scale
    const color = d3.scaleOrdinal()
        .domain(pieData.map(d => d.key))
        .range(pieData.map(d => colorMap[d.key] || '#64748b'));

    // Pie generator
    const pie = d3.pie()
        .value(d => d.value)
        .sort(null);

    // Arc generator
    const arc = d3.arc()
        .innerRadius(radius * 0.6)
        .outerRadius(radius);

    const hoverArc = d3.arc()
        .innerRadius(radius * 0.6)
        .outerRadius(radius + 5);

    // Create arcs
    const arcs = svg.selectAll('.arc')
        .data(pie(pieData))
        .enter()
        .append('g')
        .attr('class', 'arc');

    arcs.append('path')
        .attr('d', arc)
        .attr('fill', d => color(d.data.key))
        .attr('stroke', '#1e293b')
        .attr('stroke-width', 2)
        .attr('opacity', 0.8)
        .on('mouseover', function (event, d) {
            d3.select(this)
                .transition()
                .duration(200)
                .attr('d', hoverArc)
                .attr('opacity', 1);
        })
        .on('mouseout', function () {
            d3.select(this)
                .transition()
                .duration(200)
                .attr('d', arc)
                .attr('opacity', 0.8);
        })
        .transition()
        .duration(1000)
        .delay(index * 200)
        .attrTween('d', function (d) {
            const interpolate = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
            return function (t) {
                return arc(interpolate(t));
            };
        });

    // Add center text
    svg.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '-0.5em')
        .attr('fill', '#f1f5f9')
        .attr('font-size', '24px')
        .attr('font-weight', '700')
        .text(data.length);

    svg.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '1em')
        .attr('fill', '#94a3b8')
        .attr('font-size', '12px')
        .text(title);

    // Add legend
    const legend = svg.append('g')
        .attr('transform', `translate(${radius + 10}, ${-radius})`);

    pieData.forEach((d, i) => {
        const legendRow = legend.append('g')
            .attr('transform', `translate(0, ${i * 20})`);

        legendRow.append('rect')
            .attr('width', 12)
            .attr('height', 12)
            .attr('fill', color(d.key))
            .attr('opacity', 0.8);

        legendRow.append('text')
            .attr('x', 18)
            .attr('y', 10)
            .attr('fill', '#f1f5f9')
            .attr('font-size', '11px')
            .text(`${d.key}: ${d.value}`);
    });
}
