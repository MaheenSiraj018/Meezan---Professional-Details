// jet-composites/app-toast/viewModel.js
define(['knockout', 'ojs/ojcomposite'], function(ko) {
  'use strict';

  var AppToastViewModel = function(context) {
    var self = this;
    
    self.message = context.properties.message || ko.observable('');
    self.showToast = context.properties.showToast || ko.observable(false);
    console.log("Console Triggered");
    console.log(context.properties.message);
    
    // Sync with parent observables if they exist
    if (ko.isObservable(context.properties.message)) {
      context.properties.message.subscribe(function(newValue) {
        self.message(newValue);
      });
    }

    if (ko.isObservable(context.properties.showToast)) {
      context.properties.showToast.subscribe(function(newValue) {
        self.showToast(newValue);
      });
    }
    
    // Auto-hide toast after 3 seconds
    self.showToast.subscribe(function(newValue) {
      if (newValue === true) {
        setTimeout(function() {
          self.showToast(false);
          if (ko.isObservable(context.properties.showToast)) {
            context.properties.showToast(false);
          }
        }, 3000);
      }
    });
  };
  
  return AppToastViewModel;
});