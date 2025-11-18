describe('Sauce Demo Login Functionality', () => {
    
  // 1. กำหนด URL หลักของเว็บไซต์
  const baseUrl = 'https://www.saucedemo.com/';

  // 2. Test Case ที่ 1: ล็อกอินสำเร็จ (Positive Test)
  it('should allow a standard user to login successfully', () => {
      // A. เข้าสู่เว็บไซต์
      cy.visit(baseUrl);

      // B. ใส่ Username (ใช้ Selector ID)
      cy.get('#user-name').type('standard_user');

      // C. ใส่ Password (ใช้ Selector ID)
      cy.get('#password').type('secret_sauce');

      // D. คลิกปุ่ม Login
      cy.get('#login-button').click();

      // E. ตรวจสอบว่าล็อกอินสำเร็จโดยดูจาก URL และ Element
      cy.url().should('include', '/inventory.html'); 
      cy.get('.title').should('have.text', 'Products');
  });

  // 3. Test Case ที่ 2: ล็อกอินไม่สำเร็จ (Negative Test)
  it('should show an error message for invalid credentials', () => {
      // A. เข้าสู่เว็บไซต์
      cy.visit(baseUrl);

      // B. ใส่ Username ที่ไม่ถูกต้อง
      cy.get('#user-name').type('wrong_user');

      // C. ใส่ Password ที่ไม่ถูกต้อง
      cy.get('#password').type('wrong_password');

      // D. คลิกปุ่ม Login
      cy.get('#login-button').click();

      // E. ตรวจสอบว่ามีข้อความแจ้งเตือนข้อผิดพลาดปรากฏ
      cy.get('[data-test="error"]').should('be.visible')
          .and('contain', 'Username and password do not match');
  });
});