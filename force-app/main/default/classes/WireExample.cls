public with sharing class WireExample {
    @AuraEnabled(cacheable=true)
        public static List<Account> getAccount(String searchKey) {
            return [SELECT Id, Name FROM Account WHERE Name LIKE :('%' + searchKey + '%') LIMIT 10];
        }
}