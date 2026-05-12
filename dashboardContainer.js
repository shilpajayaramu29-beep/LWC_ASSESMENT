import { LightningElement, track, wire } from 'lwc';
import getDashboardData from '@salesforce/apex/SalesDashboardController.getDashboardData';

import { subscribe, MessageContext, APPLICATION_SCOPE } from 'lightning/messageService';
import SALES_CHANNEL from '@salesforce/messageChannel/SalesDashboardController__c';

export default class DashboardContainer extends LightningElement {

    @track dashboardData = {};
    @track isLoading = false;

    filters = {};
    subscription = null;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.subscribeToMessageChannel();
        this.loadDashboardData();
    }

    subscribeToMessageChannel() {
        if(this.subscription) {
            return;
        }

        this.subscription = subscribe(
            this.messageContext,
            SALES_CHANNEL,
            (message) => this.handleMessage(message),
            { scope: APPLICATION_SCOPE }
        );
    }

    handleMessage(message) {
        this.filters = message.filters;
        this.loadDashboardData();
    }

    loadDashboardData() {
        this.isLoading = true;

        getDashboardData({
            stageFilter: this.filters.stage,
            startDate: this.filters.startDate,
            endDate: this.filters.endDate
        })
        .then(result => {
            this.dashboardData = result;
        })
        .catch(error => {
            console.error(error);
        })
        .finally(() => {
            this.isLoading = false;
        });
    }

    get openDealsClass() {
        return this.dashboardData.openDeals > 10
            ? 'metric positive'
            : 'metric warning';
    }

    get wonDealsClass() {
        return this.dashboardData.wonDeals > 5
            ? 'metric positive'
            : 'metric negative';
    }
}