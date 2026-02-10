// Data Loading Module
export async function loadData(filename) {
    try {
        const data = await d3.csv(filename, d => ({
            age: +d.age,
            sex: d.sex,
            bmi: +d.bmi,
            children: +d.children,
            smoker: d.smoker === 'yes',
            region: d.region,
            charges: +d.charges
        }));

        console.log(`Loaded ${data.length} records`);
        return data;
    } catch (error) {
        console.error('Error loading data:', error);
        throw error;
    }
}

// Calculate statistics
export function calculateStats(data, field) {
    return {
        min: d3.min(data, d => d[field]),
        max: d3.max(data, d => d[field]),
        mean: d3.mean(data, d => d[field]),
        median: d3.median(data, d => d[field]),
        extent: d3.extent(data, d => d[field])
    };
}

// Group data by field
export function groupBy(data, field) {
    return d3.group(data, d => d[field]);
}

// Calculate BMI category
export function getBMICategory(bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
}

// Get age group
export function getAgeGroup(age) {
    if (age < 26) return '18-25';
    if (age < 36) return '26-35';
    if (age < 46) return '36-45';
    if (age < 56) return '46-55';
    return '56-64';
}
