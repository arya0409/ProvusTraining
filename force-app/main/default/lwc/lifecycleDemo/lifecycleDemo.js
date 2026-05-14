import { LightningElement } from 'lwc';

export default class LifecycleDemo extends LightningElement {

    constructor() {
        super();
        console.log('1. Constructor called');
    }

    connectedCallback() {
        console.log('2. connectedCallback executed');
    }

    renderedCallback() {
        console.log('3. renderedCallback executed');
    }

    disconnectedCallback() {
        console.log('4. disconnectedCallback executed');
    }
}