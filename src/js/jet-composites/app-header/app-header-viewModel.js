// jet-composites/app-header/viewModel.js (MUST BE THIS)
define(['knockout', 'ojs/ojcomposite', 'ojs/ojbutton'], function (ko) {
  'use strict';

  var AppHeaderViewModel = function (context) {
    var self = this;

    self.properties = context.properties; // Contains onOnBack

    // The internal click function must execute the parent function property
    self.handleBackClick = function (event) {
      // 🛑 Use 'onOnBack' property name to match the HTML attribute 'on-on-back'
      if (self.properties.onOnBack) {
        self.properties.onOnBack(); // This executes the PARENT's handleBackClick
      } else {
        console.error("on-on-back property not found on header component properties.");
      }
    };
    // You also need to ensure the button in app-header/view.html calls self.handleBackClick
  };

  return AppHeaderViewModel;
});