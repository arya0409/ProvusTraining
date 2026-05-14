public with sharing class PreventDiscountChangeTriggerHandler {

public static void preventDiscountChange(List<QuoteLineItem> newList, Map<Id, QuoteLineItem> oldMap) {
        Set<Id> quoteIds = new Set<Id>();
        for (QuoteLineItem item : newList) {
            if (item.QuoteId != null) {
                quoteIds.add(item.QuoteId);
            }
        }

        Map<Id, Quote> quoteMap = new Map<Id, Quote>([
            SELECT Id, Status 
            FROM Quote 
            WHERE Id IN :quoteIds 
            WITH USER_MODE
        ]);

        for (QuoteLineItem item : newList) {
            QuoteLineItem oldItem = oldMap.get(item.Id);

            if (item.Discount != null && oldItem.Discount != null &&
                item.Discount.setScale(2) != oldItem.Discount.setScale(2)) {

                Quote parentQuote = quoteMap.get(item.QuoteId);

                if (parentQuote != null && parentQuote.Status == 'Submitted') {
                    item.addError('Discount cannot be changed after the Quote has been Submitted.');
                }
            }
        }
    }
}