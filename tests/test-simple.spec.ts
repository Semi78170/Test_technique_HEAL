import { test, expect } from '@playwright/test';

// Test très simple pour identifier le problème
test('test simple - juste navigation', async ({ page }) => {
  
  console.log('=== Test simple ===');
  
  // 1. Aller sur la page
  console.log('1. Navigation...');
  await page.goto('https://demoqa.com/automation-practice-form');
  
  // 2. Attendre
  console.log('2. Attente...');
  await page.waitForTimeout(5000);
  
  // 3. Vérifier que la page est chargée
  console.log('3. Vérification...');
  const titre = await page.title();
  console.log('Titre de la page:', titre);
  
  // 4. Prendre une capture d'écran
  console.log('4. Capture d\'écran...');
  await page.screenshot({ path: 'test-simple.png' });
  
  console.log('=== Test simple terminé ===');
}); 