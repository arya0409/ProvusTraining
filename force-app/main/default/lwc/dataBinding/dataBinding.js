import { LightningElement } from 'lwc';

export default class DataBinding extends LightningElement {
    name='';
    handleChange(event){
        this.name=event.target.value;
    }
}