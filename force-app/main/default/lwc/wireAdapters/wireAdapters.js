import { wire,api, LightningElement } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';

import NAME_FIELD from '@salesforce/schema/Account.Name';
import PHONE from '@salesforce/schema/Account.Phone';
export default class WireAdapters extends LightningElement {

     @api recordId;

     @wire(
        getRecord,
        {
            recordId:'$recordId',
            fields:[NAME_FIELD,PHONE]
        })
        record;

     get name(){
          return this.record.data ? getFieldValue(this.record.data,NAME_FIELD): '';
     }

     get phone(){
          return this.record.data ? getFieldValue(this.record.data,PHONE): '';
     }  
}