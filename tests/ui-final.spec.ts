import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('test formulaire final', async ({ page }) => {
  
  console.log('=== Test UI Final ===');
  
  // Données factices
  const nom = faker.person.firstName();
  const prenom = faker.person.lastName();
  const mail = faker.internet.email();
  const telephone = faker.string.numeric(10);
  const adresse = faker.location.streetAddress();
  
  console.log('Données:', { nom, prenom, mail, telephone, adresse });

  // 1. Aller sur la page
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.waitForTimeout(3000);

  // 2. Remplir les champs de base
  await page.fill('#firstName', nom);
  await page.fill('#lastName', prenom);
  await page.fill('#userEmail', mail);
  await page.fill('#userNumber', telephone);
  await page.fill('#currentAddress', adresse);

  // 3. Sélectionner le genre - méthode plus robuste
  await page.waitForSelector('input[name="gender"]');
  
  // Utiliser un sélecteur plus général
  const genderInputs = page.locator('input[name="gender"]');
  const count = await genderInputs.count();
  console.log('Nombre de boutons radio trouvés:', count);
  
  // Cliquer sur le premier (Male)
  await genderInputs.first().click();
  console.log('✅ Genre sélectionné');

  // 4. Date de naissance
  await page.click('#dateOfBirthInput');
  await page.waitForTimeout(1000);
  await page.selectOption('.react-datepicker__year-select', '2002');
  await page.selectOption('.react-datepicker__month-select', 'March');
  await page.click('.react-datepicker__day--02');

  // 5. Matières
  await page.click('#subjectsInput');
  await page.fill('#subjectsInput', 'Maths');
  await page.press('#subjectsInput', 'Enter');

  // 6. Hobbies
  await page.check('input[value="Sports"]');
  await page.check('input[value="Reading"]');

  // 7. État et ville
  await page.click('#state');
  await page.waitForTimeout(1000);
  await page.click('text=NCR');
  
  await page.click('#city');
  await page.waitForTimeout(1000);
  await page.click('text=Delhi');

  // 8. Soumettre
  await page.click('#submit');
  console.log('✅ Formulaire soumis');

  // 9. Vérifier la modal
  await page.waitForTimeout(3000);
  const modal = page.locator('.modal-content');
  await expect(modal).toBeVisible();
  
  const modalText = await modal.textContent();
  console.log('Modal:', modalText);

  // 10. Fermer
  await page.click('#closeLargeModal');
  
  console.log('=== Test terminé avec succès ===');
}); 