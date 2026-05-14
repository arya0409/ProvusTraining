import { LightningElement, api} from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
export default class NavigationMixinExample2 extends NavigationMixin(LightningElement) {
    @api recordId;
    handleClone(){
        this[NavigationMixin.Navigate]({
            type:'standard__recordPage',
            attributes:{
                recordId:this.recordId,
                objectApiName:'Account',
                actionName:'clone'  //actionName can be view, edit, clone, new
            }
        });
    }
}