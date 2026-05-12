import { LightningElement, api } from 'lwc';

export default class AccountMap extends LightningElement {

    @api locations;

    get mapMarkers() {
        if(!this.locations) {
            return [];
        }

        return this.locations.map(location => {
            return {
                location: {
                    Latitude: location.latitude,
                    Longitude: location.longitude
                },
                title: location.name,
                description: location.name
            };
        });
    }
}