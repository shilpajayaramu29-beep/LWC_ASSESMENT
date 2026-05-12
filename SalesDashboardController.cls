public with sharing class SalesDashboardController {

    @AuraEnabled(cacheable=true)
    public static DashboardWrapper getDashboardData(
        String stageFilter,
        String ownerFilter,
        Date startDate,
        Date endDate
    ) {
        DashboardWrapper wrapper = new DashboardWrapper();

        String query = 'SELECT Id, Name, Amount, StageName, CloseDate, Owner.Name, ' +
                       'Account.Name, Account.BillingLatitude, Account.BillingLongitude ' +
                       'FROM Opportunity WHERE Id != null';

        if(String.isNotBlank(stageFilter)) {
            query += ' AND StageName = :stageFilter';
        }

        if(String.isNotBlank(ownerFilter)) {
            query += ' AND Owner.Name = :ownerFilter';
        }

        if(startDate != null) {
            query += ' AND CloseDate >= :startDate';
        }

        if(endDate != null) {
            query += ' AND CloseDate <= :endDate';
        }

        List<Opportunity> opps = Database.query(query);

        Integer openDeals = 0;
        Integer wonDeals = 0;
        Decimal totalRevenue = 0;

        List<MapLocationWrapper> locations = new List<MapLocationWrapper>();

        for(Opportunity opp : opps) {
            totalRevenue += opp.Amount != null ? opp.Amount : 0;

            if(opp.StageName == 'Closed Won') {
                wonDeals++;
            } else {
                openDeals++;
            }

            if(opp.Account != null &&
               opp.Account.BillingLatitude != null &&
               opp.Account.BillingLongitude != null) {

                MapLocationWrapper loc = new MapLocationWrapper();
                loc.name = opp.Account.Name;
                loc.latitude = opp.Account.BillingLatitude;
                loc.longitude = opp.Account.BillingLongitude;
                locations.add(loc);
            }
        }

        wrapper.opportunities = opps;
        wrapper.openDeals = openDeals;
        wrapper.wonDeals = wonDeals;
        wrapper.totalRevenue = totalRevenue;
        wrapper.locations = locations;

        return wrapper;
    }

    public class DashboardWrapper {
        @AuraEnabled public List<Opportunity> opportunities;
        @AuraEnabled public Integer openDeals;
        @AuraEnabled public Integer wonDeals;
        @AuraEnabled public Decimal totalRevenue;
        @AuraEnabled public List<MapLocationWrapper> locations;
    }

    public class MapLocationWrapper {
        @AuraEnabled public String name;
        @AuraEnabled public Decimal latitude;
        @AuraEnabled public Decimal longitude;
    }
}