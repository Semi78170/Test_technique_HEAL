import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('test minimal qui marche', async ({ page }) => {
  
  console.log('=== Test Minimal ===');
  
  // Données
  const nom = faker.person.firstName();
  const prenom = faker.person.lastName();
  const mail = faker.internet.email();
  const telephone = faker.string.numeric(10);
  const adresse = faker.location.streetAddress();
  
  console.log('Données:', { nom, prenom, mail, telephone, adresse });

  // Aller sur la page
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.waitForTimeout(3000);

  // Remplir les champs obligatoires
  await page.fill('#firstName', nom);
  await page.fill('#lastName', prenom);
  await page.fill('#userEmail', mail);
  await page.fill('#userNumber', telephone);
  await page.fill('#currentAddress', adresse);

  // Genre
  await page.click('label[for="gender-radio-1"]');

  // Date
  await page.click('#dateOfBirthInput');
  await page.waitForTimeout(1000);
  await page.selectOption('.react-datepicker__year-select', '2002');
  await page.selectOption('.react-datepicker__month-select', 'March');
  await page.click('.react-datepicker__day--015');

  // Matières
  await page.click('#subjectsInput');
  await page.fill('#subjectsInput', 'Maths');
  await page.press('#subjectsInput', 'Enter');

  // Hobbies
  await page.click('label[for="hobbies-checkbox-1"]');
  await page.click('label[for="hobbies-checkbox-2"]');

  // État et ville - méthode plus robuste
  await page.click('#state');
  await page.waitForTimeout(1000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  
  await page.click('#city');
  await page.waitForTimeout(1000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');

  // Soumettre
  await page.click('#submit');
  console.log('✅ Formulaire soumis');

  // Vérifier la modal
  await page.waitForTimeout(3000);
  const modal = page.locator('.modal-content');
  await expect(modal).toBeVisible();
  
  console.log('✅ Modal visible');

  // Fermer
  await page.click('#closeLargeModal');
  
  console.log('=== Test terminé avec succès ===');
}); 