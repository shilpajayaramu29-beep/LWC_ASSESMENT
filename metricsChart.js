import { LightningElement, api } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';

const CHART_JS_URL = 'https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js';

export default class MetricsChart extends LightningElement {

    @api openDeals;
    @api wonDeals;

    chartInitialized = false;

    renderedCallback() {
        if(this.chartInitialized) {
            return;
        }

        this.chartInitialized = true;

        loadScript(this, CHART_JS_URL)
            .then(() => {
                this.initializeChart();
            })
            .catch(error => {
                console.error(error);
            });
    }

    initializeChart() {
        const ctx = this.template.querySelector('canvas.chart');

        new window.Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Open Deals', 'Won Deals'],
                datasets: [{
                    data: [this.openDeals, this.wonDeals],
                    backgroundColor: ['#1589EE', '#2ECC71']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
}