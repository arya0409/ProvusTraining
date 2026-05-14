public with sharing class ImperativeApexMethodCall {
    @AuraEnabled(cacheable=true)    
    public static List<Account> getAccountByImperativeCall() {
        return [SELECT Id, Name FROM Account];
    }
}