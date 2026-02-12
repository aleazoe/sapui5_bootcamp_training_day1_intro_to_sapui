sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("formexercise.controller.Exercise1", {
        onInit() {
        },

        onPressSave: function (){
            this.fnDisplayMsg("Save button pressed.");
        },

        fnDisplayMsg: function (sMsg){
            MessageToast.show(sMsg);
        },

        onPressClear: function (){
            // clear input fields
            this.byId("idInptName").setValue("");
            this.byId("idInputStreet").setValue("");
            this.byId("idInputNo").setValue("");
            this.byId("idInputZip").setValue("");
            this.byId("idInputCity").setValue("");

            //clear dropdown values
            this.byId("idSelCountry").setSelectedItem(null);

            // display input clear
            this.fnDisplayMsg("Inputs cleared.");
        },

    });
});