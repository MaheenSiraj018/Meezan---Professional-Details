// jet-composites/progress-bar/viewModel.js
define(['knockout', 'ojs/ojcomposite'], function(ko) {
  'use strict';

  var ProgressBarViewModel = function(context) {
    var self = this;
    
    var totalSegments = context.properties.totalSegments || 5;
    var initialActive = context.properties.activeSegments || 3;
    
    self.segments = ko.observableArray(Array.from({length: totalSegments}, (_, i) => i));
    self.activeSegments = ko.observable(initialActive);

    // Subscribe to property changes
    if (context.properties.activeSegments && ko.isObservable(context.properties.activeSegments)) {
      context.properties.activeSegments.subscribe(function(newValue) {
        self.activeSegments(newValue);
      });
    }

    self.handleSegmentClick = function(index) {
      self.activeSegments(index + 1);
      
      // Update parent observable if provided
      if (context.properties.activeSegments && ko.isObservable(context.properties.activeSegments)) {
        context.properties.activeSegments(index + 1);
      }
    };
  };
  
  return ProgressBarViewModel;
});