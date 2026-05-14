import { LightningElement } from 'lwc';

import { NavigationMixin } from 'lightning/navigation';
export default class NavigationMixinExample extends NavigationMixin(LightningElement) {

    //@api recordId; // to make it dynamic we can use this recordId instead of hardcoding it
    handleClick(){
        this[NavigationMixin.Navigate]({
            type:'standard__recordPage',
            attributes:{
                recordId:'001NS00002YCuWTYA1',// recordId:this.recordId
                objectApiName:'Account',
                actionName:'view' // actionName:'edit' / actionName:'clone'


            }
        });

    }    

}