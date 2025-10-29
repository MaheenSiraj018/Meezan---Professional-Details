define([
  'knockout',
  'ojs/ojcomposite',
  'ojs/ojarraydataprovider',
  'ojs/ojselectsingle',
  'ojs/ojinputtext',
  'ojs/ojlabel'
], function (ko, Composite, ArrayDataProvider) {
  'use strict';

  var ProfessionalFormViewModel = function (context) {
    var self = this;

    // ===== Observables =====
    // raw digits-only string (no commas). This is the single source-of-truth numeric value.
    self.monthlyIncome = ko.observable('');

    // Example other fields (keep as before)
    self.selectedOccupation = ko.observable('Self Employed/Business');
    self.selectedNatureOfBusiness = ko.observable();
    self.selectedTypeOfBusiness = ko.observable();

    // ===== DataProviders (unchanged) =====
    var occupationData = [
      { value: 'Self Employed/Business', label: 'Self Employed/Business' },
      { value: 'Salaried', label: 'Salaried' },
      { value: 'Professional', label: 'Professional' },
      { value: 'Retired', label: 'Retired' },
      { value: 'Homemaker', label: 'Homemaker' },
      { value: 'Student', label: 'Student' },
      { value: 'Others', label: 'Others' }
    ];
    self.occupationDP = new ArrayDataProvider(occupationData, { keyAttributes: 'value' });

    var natureOfBusinessData = [
      { value: 'Manufacturing', label: 'Manufacturing' },
      { value: 'Trading', label: 'Trading' },
      { value: 'Services', label: 'Services' },
      { value: 'Retail', label: 'Retail' },
      { value: 'IT/Software', label: 'IT/Software' },
      { value: 'Construction', label: 'Construction' },
      { value: 'Agriculture', label: 'Agriculture' },
      { value: 'Finance', label: 'Finance' },
      { value: 'Healthcare', label: 'Healthcare' },
      { value: 'Education', label: 'Education' }
    ];
    self.natureOfBusinessDP = new ArrayDataProvider(natureOfBusinessData, { keyAttributes: 'value' });

    var typeOfBusinessData = [
      { value: 'Proprietorship', label: 'Proprietorship' },
      { value: 'Partnership', label: 'Partnership' },
      { value: 'Private Limited', label: 'Private Limited' },
      { value: 'Public Limited', label: 'Public Limited' },
      { value: 'LLP', label: 'LLP (Limited Liability Partnership)' },
      { value: 'One Person Company', label: 'One Person Company' }
    ];
    self.typeOfBusinessDP = new ArrayDataProvider(typeOfBusinessData, { keyAttributes: 'value' });

    // ===== Formatted computed (pureComputed read/write) =====
    // The oj-input-text binds to formattedIncome. User sees commas.
    // Internal stored value (self.monthlyIncome) is digits only.
    const MAX_DIGITS = 9;

    self.formattedIncome = ko.pureComputed({
      read: function () {
        var raw = self.monthlyIncome(); // digits-only string, e.g. "123456"
        if (!raw) return '';
        // Format with grouping separators:
        try {
          // Use Number for formatting (safe for up to 15 digits).
          // If raw is large, you can use Intl.NumberFormat on strings but here MAX_DIGITS limits it.
          return Number(raw).toLocaleString('en-US');
        } catch (err) {
          // Fallback: simple regex grouping
          return raw.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
      },
      write: function (value) {
        // 'value' is what the input tries to set (could contain letters/commas/paste)
        if (typeof value !== 'string') {
          value = String(value || '');
        }

        // Remove all non-digit characters
        var digits = value.replace(/\D/g, '');

        // Enforce max digits
        if (digits.length > MAX_DIGITS) {
          digits = digits.slice(0, MAX_DIGITS);
        }

        // Debug logs (remove after debugging)
        // console.log('formattedIncome.write -> incoming:', value, 'cleaned:', digits);

        // Only write if changes (avoids loops)
        if (digits !== self.monthlyIncome()) {
          self.monthlyIncome(digits);
        }
      },
      owner: self
    });

    // Optional: expose a small validation flag/messages (useful for oj-messages)
    self.isIncomeValid = ko.pureComputed(function () {
      var d = self.monthlyIncome();
      if (!d) return true; // empty allowed — change according to your rules
      // Example rule: must be <= MAX_DIGITS
      return d.length <= MAX_DIGITS;
    });

    // If you want to debug whether bindings are wired up:
    // console.log('ProfessionalFormViewModel initialized. monthlyIncome observable and formattedIncome computed created.');
  };

  return ProfessionalFormViewModel;
});
