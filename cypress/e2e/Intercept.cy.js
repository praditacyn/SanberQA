describe('Fitur Login OrangeHRM - Automation Suite with Intercept', () => {

  beforeEach(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })

  it('TC-01: Login Berhasil - Validasi Status Code & Redirect', () => {
    cy.intercept('POST', '**/auth/validate').as('loginSuccess')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.wait('@loginSuccess').its('response.statusCode').should('be.oneOf', [200, 302])
    cy.url().should('include', '/dashboard')
    cy.get('.oxd-topbar-header-title').should('have.text', 'Dashboard')
  })

it('TC-02: Login Gagal (Password Salah) - Validasi Error Message di Response', () => {
    cy.intercept('POST', '**/auth/validate').as('loginFailure')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('wrongPassword123')
    cy.get('button[type="submit"]').click()
    cy.wait('@loginFailure').then((interception) => {
      expect(interception.response.statusCode).to.equal(302)
    })
    cy.get('.oxd-alert-content-text').should('have.text', 'Invalid credentials')
  })

  it('TC-03: Login Gagal (Username Salah) - Validasi Request Payload', () => {
    cy.intercept('POST', '**/auth/validate').as('checkPayload')
    const wrongUser = 'WrongUser'
    cy.get('input[name="username"]').type(wrongUser)
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()

    cy.wait('@checkPayload').then((interception) => {
      expect(interception.request.body).to.include('username=' + wrongUser)
    })
    cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials')
  })

  it('TC-04: Login Gagal (Field Kosong) - Intercept Static Asset (Logo)', () => {
    cy.intercept('GET', '**/ohrm_logo.png').as('logoLoad')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.wait('@logoLoad').its('response.statusCode').should('eq', 200)
    cy.get('.oxd-input-group').eq(0).should('contain', 'Required')
  })

  it('TC-05: Verifikasi Reset Password - Intercept Navigation Request', () => {
    cy.intercept('GET', '**/requestPasswordResetCode').as('forgotPasswordPage')
    cy.get('.orangehrm-login-forgot').click()
    cy.wait('@forgotPasswordPage').its('response.statusCode').should('eq', 200)
    cy.url().should('include', '/requestPasswordResetCode')
    cy.get('.orangehrm-forgot-password-title').should('be.visible')
  })

})