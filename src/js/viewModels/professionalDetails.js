define(["knockout", 'app-header/loader','progress-bar/loader', 'app-toast/loader','professional-form/loader','app-footer/loader'], function (ko) {
  function ProfessionalDetailsViewModel() {
    const self = this;

    // --- MUST DEFINE THESE OBSERVABLES ---
    self.toastMessage = ko.observable('');
    self.showToast = ko.observable(false);

    // --- MUST DEFINE THESE FUNCTIONS (Bound via app-header/app-footer params) ---
    self.handleBackClick = function () {
      console.log("Back button clicked - showing toast"); // ADD THIS for debugging
      self.toastMessage("Back button pressed");
      self.showToast(true); 
    };

    self.handleNextClick = function () {
      console.log("Next button clicked - showing toast"); // ADD THIS for debugging
      self.toastMessage("Next pressed");
      self.showToast(true);
      
    };
  }

  return ProfessionalDetailsViewModel;
});