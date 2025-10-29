// jet-composites/app-footer/viewModel.js
define(['knockout', 'ojs/ojcomposite', 'ojs/ojbutton'], function(ko) {
  'use strict';

  var AppFooterViewModel = function(context) {
    var self = this;
    
    self.properties = context.properties;
    
    self.handleNextClick = function(event) {
      if (self.properties.onNextClick) {
        self.properties.onNextClick();
      }
    };
  };
  
  return AppFooterViewModel;
});