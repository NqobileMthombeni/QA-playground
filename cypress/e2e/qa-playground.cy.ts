// Cypress example tests for QA Playground
// Place this in cypress/e2e/qa-playground.cy.ts

describe('QA Playground Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
  })

  describe('Dashboard', () => {
    it('should load the dashboard', () => {
      cy.contains('QA Dashboard').should('be.visible')
      cy.contains('Bug Tracking').should('be.visible')
      cy.contains('Test Automation').should('be.visible')
    })

    it('should display bug statistics', () => {
      cy.contains('Total Bugs').should('be.visible')
      cy.contains('Open').should('be.visible')
      cy.contains('Critical').should('be.visible')
    })

    it('should display test statistics', () => {
      cy.contains('Total Tests').should('be.visible')
      cy.contains('Passed').should('be.visible')
      cy.contains('Success Rate').should('be.visible')
    })
  })

  describe('Navigation', () => {
    it('should navigate between pages', () => {
      cy.contains('Bug List').click()
      cy.contains('Bug List').should('be.visible')
      
      cy.contains('Report Bug').click()
      cy.contains('Report a Bug').should('be.visible')
      
      cy.contains('Test Results').click()
      cy.contains('Test Results').should('be.visible')
    })
  })

  describe('Bug List', () => {
    it('should display bug list', () => {
      cy.contains('Bug List').click()
      cy.contains('BUG-001').should('be.visible')
    })

    it('should filter bugs by severity', () => {
      cy.contains('Bug List').click()
      cy.get('select').first().select('critical')
      cy.contains('Dashboard chart not rendering data').should('be.visible')
    })

    it('should search bugs', () => {
      cy.contains('Bug List').click()
      cy.get('input[placeholder="Search bugs..."]').type('Login')
      cy.contains('Login button not responsive on mobile').should('be.visible')
    })
  })

  describe('Bug Creation', () => {
    it('should create a new bug', () => {
      cy.contains('Report Bug').click()
      cy.get('input[name="title"]').type('Test Bug')
      cy.get('textarea[name="description"]').type('This is a test bug')
      cy.get('select[name="severity"]').select('high')
      cy.contains('Report Bug').click()
      cy.contains('Bug').should('be.visible')
    })
  })

  describe('Test Results', () => {
    it('should display test suites', () => {
      cy.contains('Test Results').click()
      cy.contains('Total Tests').should('be.visible')
      cy.contains('Passed').should('be.visible')
    })

    it('should expand test suite', () => {
      cy.contains('Test Results').click()
      cy.contains('User Authentication Tests').click()
      cy.contains('should successfully login with valid credentials').should('be.visible')
    })

    it('should run tests', () => {
      cy.contains('Test Results').click()
      cy.contains('Run Tests').click()
      // Wait for test run to complete
      cy.contains('Mock Cypress Run', { timeout: 5000 }).should('be.visible')
    })
  })
})
