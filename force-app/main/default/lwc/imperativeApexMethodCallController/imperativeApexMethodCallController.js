import { LightningElement } from 'lwc';
import getAccountByImperativeCall from '@salesforce/apex/ImperativeApexMethodCall.getAccountByImperativeCall';
export default class ImperativeApexMethodCallController extends LightningElement {
    data;
    error;
    async showAccountList(){
        try{
            const getAccountList=await getAccountByImperativeCall();
            this.data=getAccountList;
            this.error=undefined;
        } catch(error){
            this.error=error;
            this.data=undefined;
        }   
    }
}