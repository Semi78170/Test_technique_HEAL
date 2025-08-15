// Exemple de code si le formulaire était français
// Ce fichier est juste pour montrer la logique

import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('exemple avec données françaises', async ({ page }) => {
  
  // Données factices avec localisation française
  const nom = faker.person.firstName();
  const prenom = faker.person.lastName();
  const email = faker.internet.email();
  const telephone = faker.string.numeric(10);
  const adresse = faker.location.streetAddress();
  
  // Si le formulaire proposait des régions françaises
  const region = 'Île-de-France';
  const ville = 'La Celle-Saint-Cloud';
  
  console.log('Données françaises:', { nom, prenom, email, telephone, adresse, region, ville });

  // Navigation vers le formulaire
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.waitForTimeout(2000);

  // Remplir les champs de base
  await page.fill('#firstName', nom);
  await page.fill('#lastName', prenom);
  await page.fill('#userEmail', email);
  await page.fill('#userNumber', telephone);
  await page.fill('#currentAddress', adresse);

  // Choisir le genre
  await page.click('input[value="female"]');

  // Date de naissance
  await page.click('#dateOfBirthInput');
  await page.selectOption('.react-datepicker__year-select', '2002');
  await page.selectOption('.react-datepicker__month-select', 'March');
  await page.click('.react-datepicker__day--02');

  // Matières
  await page.click('#subjectsInput');
  await page.fill('#subjectsInput', 'Maths');
  await page.press('#subjectsInput', 'Enter');

  // Hobbies
  await page.check('input[value="Sports"]');
  await page.check('input[value="Reading"]');

  // Si le formulaire proposait des régions françaises, on ferait:
  // await page.click('#state');
  // await page.click('text=Île-de-France');
  // await page.click('#city');
  // await page.click('text=La Celle-Saint-Cloud');
  
  // Mais comme c'est un site indien, on utilise:
  await page.click('#state');
  await page.click('text=NCR');
  await page.click('#city');
  await page.click('text=Delhi');

  // Soumettre
  await page.click('#submit');

  // Vérifications
  await page.waitForTimeout(3000);
  const modal = page.locator('.modal-content');
  await expect(modal).toBeVisible();
  
  const modalText = await modal.textContent();
  console.log('Contenu de la modal:', modalText);

  await page.click('#closeLargeModal');
}); 