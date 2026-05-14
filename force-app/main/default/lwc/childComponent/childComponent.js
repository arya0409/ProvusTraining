import { LightningElement } from 'lwc';

export default class ChildComponent extends LightningElement {
    sendMessage() {
        const messageEvent= new CustomEvent('message',{
            detail:'this is the message sent by child component to parent component . the detail property can be used to pass any data from child to parent component',

        });
        this.dispatchEvent(messageEvent);
        console.log("msg sent by childComponent");
    }
}