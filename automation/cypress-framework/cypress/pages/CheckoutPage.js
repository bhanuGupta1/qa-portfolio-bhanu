class CheckoutPage {
  // Step One selectors
  get firstNameInput() {
    return cy.get('[data-test="firstName"]');
  }

  get lastNameInput() {
    return cy.get('[data-test="lastName"]');
  }

  get postalCodeInput() {
    return cy.get('[data-test="postalCode"]');
  }

  get continueButton() {
    return cy.get('[data-test="continue"]');
  }

  get cancelButton() {
    return cy.get('[data-test="cancel"]');
  }

  get errorMessage() {
    return cy.get('[data-test="error"]');
  }

  // Step Two selectors
  get summaryItems() {
    return cy.get('[data-test="inventory-item"]');
  }

  get subtotalLabel() {
    return cy.get('[data-test="subtotal-label"]');
  }

  get taxLabel() {
    return cy.get('[data-test="tax-label"]');
  }

  get totalLabel() {
    return cy.get('[data-test="total-label"]');
  }

  get finishButton() {
    return cy.get('[data-test="finish"]');
  }

  // Complete selectors
  get completeHeader() {
    return cy.get('[data-test="complete-header"]');
  }

  get completeText() {
    return cy.get('[data-test="complete-text"]');
  }

