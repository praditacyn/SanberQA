describe('Fitur Login OrangeHRM - Automation Suite', () => {

  // Alur: Mengunjungi halaman login sebelum setiap skenario dijalankan
  beforeEach(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })

  it('TC-01: Login Berhasil dengan Kredensial Valid', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/dashboard')
    cy.get('.oxd-topbar-header-title').should('have.text', 'Dashboard')
  })

  it('TC-02: Login Gagal dengan Password Salah', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('wrongPassword123')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-alert-content-text').should('have.text', 'Invalid credentials')
  })

  it('TC-03: Login Gagal dengan Username Salah', () => {
    cy.get('input[name="username"]').type('WrongUser')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials')
  })

  it('TC-04: Login Gagal dengan Username Kosong', () => {
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-input-group').eq(0).should('contain', 'Required')
  })

  it('TC-05: Login Gagal dengan Password Kosong', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-input-group').eq(1).should('contain', 'Required')
  })

  it('TC-06: Login Gagal dengan Seluruh Field Kosong', () => {
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-input-group').eq(0).should('contain', 'Required')
    cy.get('.oxd-input-group').eq(1).should('contain', 'Required')
  })

  it('TC-07: Verifikasi Fungsi Reset Password (Forgot Password)', () => {
    cy.get('.orangehrm-login-forgot').click()
    cy.url().should('include', '/requestPasswordResetCode')
    cy.get('.orangehrm-forgot-password-title').should('be.visible')
  })

  it('TC-08: Verifikasi Keamanan Input Password (Masking)', () => {
    cy.get('input[name="password"]').should('have.attr', 'type', 'password')
  })

})