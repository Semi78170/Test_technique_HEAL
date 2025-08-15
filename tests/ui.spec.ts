import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('test', async ({ page }) => {
  
  const nom = faker.person.firstName();
  const prenom = faker.person.lastName();
  const mail = faker.internet.email();
  const telephone = faker.string.numeric(10);
  const adresse = faker.location.streetAddress();
  
  console.log('Données générées:', { nom, prenom, mail, telephone, adresse });

  await page.goto('https://demoqa.com/automation-practice-form');
  
  await page.waitForTimeout(5000);

  await page.fill('#firstName', nom);
  await page.fill('#lastName', prenom);
  await page.fill('#userEmail', mail);
  await page.fill('#userNumber', telephone);
  await page.fill('#currentAddress', adresse);

  await page.click('label[for="gender-radio-2"]');

  await page.click('#dateOfBirthInput');
  await page.waitForTimeout(1000);
  await page.selectOption('.react-datepicker__year-select', '2002');
  await page.selectOption('.react-datepicker__month-select', 'March');
  await page.click('.react-datepicker__day--015');

  await page.click('#subjectsInput');
  await page.fill('#subjectsInput', 'Maths');
  await page.press('#subjectsInput', 'Enter');

  await page.click('label[for="hobbies-checkbox-1"]');
  await page.click('label[for="hobbies-checkbox-2"]');

  const file = page.waitForEvent('filechooser');
  await page.click('#uploadPicture');
  const fileChooser = await file;
  await fileChooser.setFiles('semiramis.jpg');


  await page.click('#state');
  await page.waitForTimeout(1000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  
  await page.click('#city');
  await page.waitForTimeout(1000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');

  await page.click('#submit');

  await page.waitForTimeout(3000);
  
  const modal = page.locator('.modal-content');
  await expect(modal).toBeVisible();

  const modalText = await modal.textContent();
  console.log('Contenu de la modal:', modalText);

  await page.keyboard.press('Escape');

});
