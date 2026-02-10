# Medical Charges Analytics Dashboard

A beautiful, interactive data visualization dashboard built with D3.js and Anime.js to analyze medical charges data.

## Features

- 📊 **Interactive Visualizations**: 6 different chart types including histograms, scatter plots, donut charts, and bar charts
- 🎨 **Modern Design**: Dark theme with glassmorphism effects and smooth animations
- 🔍 **Dynamic Filtering**: Filter data by smoker status, gender, and region
- 📱 **Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- ⚡ **Smooth Animations**: Powered by Anime.js for delightful user experience

## Technologies Used

- **D3.js v7** - Data visualization
- **Anime.js v3** - Animation engine
- **Vanilla JavaScript (ES6+)** - Core logic
- **CSS3** - Styling with custom properties and grid layout

## Visualizations

1. **Hero Metrics** - Key statistics with animated counters
2. **Charges Distribution** - Histogram showing charge distribution by smoker status
3. **Age vs Charges** - Scatter plot revealing correlation patterns
4. **Demographics** - Donut charts for gender, smoking, region, and children
5. **Regional Analysis** - Bar chart comparing average charges by region
6. **BMI Categories** - Stacked bar chart analyzing BMI impact

## Local Development

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. Or use a local server:
   ```bash
   python -m http.server 8000
   # or
   npx serve
   ```
4. Navigate to `http://localhost:8000`

## Deployment

This dashboard is ready to deploy to Netlify:

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Deploy with default settings (no build command needed)

Or use Netlify CLI:
```bash
netlify deploy --prod
```

## Data Source

The dashboard uses `medical-charges.csv` containing 1,339 patient records with:
- Age, sex, BMI, number of children
- Smoker status and region
- Medical charges

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Author

Built with ❤️ using D3.js and Anime.js
