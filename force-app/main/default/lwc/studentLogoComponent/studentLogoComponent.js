import { LightningElement } from 'lwc';
import studentLogo from '@salesforce/resourceUrl/studentLogo';

export default class StudentLogoComponent extends LightningElement {
    logo = studentLogo;
}