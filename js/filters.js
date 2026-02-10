// Filter Management Module
import { animateButton } from './animations.js';

let filterCallback = null;
let resetCallback = null;

export function initFilters(onFilterChange, onReset) {
    filterCallback = onFilterChange;
    resetCallback = onReset;

    // Setup filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', handleFilterClick);
    });

    // Setup reset button
    const resetButton = document.getElementById('reset-filters');
    resetButton.addEventListener('click', handleReset);
}

function handleFilterClick(event) {
    const button = event.currentTarget;
    const filterType = button.dataset.filter;
    const value = button.dataset.value;

    // Update active state
    const siblings = button.parentElement.querySelectorAll('.filter-btn');
    siblings.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Animate button
    animateButton(button);

    // Trigger callback
    if (filterCallback) {
        filterCallback(filterType, value);
    }
}

function handleReset() {
    // Reset all filter buttons to "All"
    const filterGroups = document.querySelectorAll('.filter-group');
    filterGroups.forEach(group => {
        const buttons = group.querySelectorAll('.filter-btn');
        buttons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.value === 'all') {
                btn.classList.add('active');
            }
        });
    });

    // Animate reset button
    animateButton(document.getElementById('reset-filters'));

    // Trigger callback
    if (resetCallback) {
        resetCallback();
    }
}
