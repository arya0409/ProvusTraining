import { LightningElement, wire } from 'lwc';
import getAccount from '@salesforce/apex/WireExample.getAccount';

export default class WireMethodCall extends LightningElement {
    key='';
    handleKeyChange(e){
        this.key = e.target.value;
    }
    
    @wire(getAccount, {searchKey:'$key'})
    wiredAccounts;
}