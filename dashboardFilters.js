import { LightningElement, wire, track } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import SALES_CHANNEL from '@salesforce/messageChannel/SalesDashboardController__c';
export default class DashboardFilters extends LightningElement {

    @track stage;
    @track startDate;
    @track endDate;

    @wire(MessageContext)
    messageContext;

    stageOptions = [
        { label: 'All', value: '' },
        { label: 'Prospecting', value: 'Prospecting' },
        { label: 'Qualification', value: 'Qualification' },
        { label: 'Closed Won', value: 'Closed Won' },
        { label: 'Closed Lost', value: 'Closed Lost' }
    ];

    handleStageChange(event) {
        this.stage = event.detail.value;
    }

    handleStartDate(event) {
        this.startDate = event.target.value;
    }

    handleEndDate(event) {
        this.endDate = event.target.value;
    }

    publishFilters() {
        const payload = {
            filters: {
                stage: this.stage,
                startDate: this.startDate,
                endDate: this.endDate
            }
        };

        publish(this.messageContext, SALES_CHANNEL, payload);
    }
}