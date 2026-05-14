public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContacts(String accId) {
        try {
            List<Contact> contacts= [SELECT Id, FirstName, LastName, Email FROM Contact WHERE AccountId = :accId];
            return contacts;
        } catch (Exception e) {
            throw new AuraHandledException('Error fetching contacts: ' + e.getMessage());
        }
    }
}