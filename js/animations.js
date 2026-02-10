// Animation Module using Anime.js

// Entrance animation for the entire page
export function animateEntrance() {
    const timeline = anime.timeline({
        easing: 'easeOutExpo',
        duration: 750
    });

    timeline
        .add({
            targets: '.hero-section',
            opacity: [0, 1],
            translateY: [-30, 0],
            duration: 600
        })
        .add({
            targets: '.metric-card',
            opacity: [0, 1],
            scale: [0.8, 1],
            delay: anime.stagger(100),
            duration: 500
        }, '-=400')
        .add({
            targets: '.filter-section',
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 500
        }, '-=300')
        .add({
            targets: '.chart-card',
            opacity: [0, 1],
            translateY: [30, 0],
            delay: anime.stagger(150),
            duration: 600
        }, '-=200');
}

// Animate metric counters
export function animateMetric(element, finalValue, prefix = '', suffix = '') {
    const obj = { value: 0 };

    anime({
        targets: obj,
        value: finalValue,
        round: 1,
        easing: 'easeOutExpo',
        duration: 2000,
        update: function () {
            element.textContent = prefix + obj.value.toLocaleString() + suffix;
        }
    });
}

// Animate chart updates
export function animateChartUpdate() {
    anime({
        targets: '.chart-card',
        opacity: [0.3, 1],
        scale: [0.98, 1],
        duration: 400,
        easing: 'easeOutQuad'
    });
}

// Animate bars in histogram
export function animateBars(selector, delay = 0) {
    anime({
        targets: selector,
        height: function (el) {
            return el.getAttribute('data-height');
        },
        delay: anime.stagger(50, { start: delay }),
        easing: 'easeOutElastic(1, .8)',
        duration: 1500
    });
}

// Animate scatter points
export function animateScatter(selector) {
    anime({
        targets: selector,
        scale: [0, 1],
        opacity: [0, 1],
        delay: anime.stagger(5, { start: 300 }),
        easing: 'easeOutBack',
        duration: 800
    });
}

// Animate donut arcs
export function animateDonut(selector) {
    const elements = document.querySelectorAll(selector);

    elements.forEach(el => {
        const length = el.getTotalLength();
        el.style.strokeDasharray = length;
        el.style.strokeDashoffset = length;
    });

    anime({
        targets: selector,
        strokeDashoffset: [anime.setDashoffset, 0],
        easing: 'easeInOutSine',
        duration: 1500,
        delay: anime.stagger(200)
    });
}

// Tooltip animation
export function showTooltip(tooltip, x, y) {
    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';

    anime({
        targets: tooltip,
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 200,
        easing: 'easeOutBack'
    });
}

export function hideTooltip(tooltip) {
    anime({
        targets: tooltip,
        opacity: 0,
        scale: 0.8,
        duration: 150,
        easing: 'easeInQuad'
    });
}

// Button click animation
export function animateButton(button) {
    anime({
        targets: button,
        scale: [1, 0.95, 1],
        duration: 300,
        easing: 'easeInOutQuad'
    });
}
