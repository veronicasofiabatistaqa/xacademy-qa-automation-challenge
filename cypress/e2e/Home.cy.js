describe('template spec', () => {
  it('visita la página y valida que cargue', () => {
    cy.visit('https://endearing-lollipop-19f16d.netlify.app/')

    // Validar que la URL es la esperada
    cy.url().should('eq', 'https://endearing-lollipop-19f16d.netlify.app/')

    // Validar que algún texto clave está visible (ajusta el texto según el contenido real)
    cy.contains('Bienvenido').should('be.visible')
  })
})