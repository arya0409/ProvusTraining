import { api, LightningElement } from 'lwc';

import NAME_FIELD from '@salesforce/schema/Account.Name';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';

export default class LightningRecordForm extends LightningElement {
    @api recordId;
    fields = [NAME_FIELD, INDUSTRY_FIELD, PHONE_FIELD];
}