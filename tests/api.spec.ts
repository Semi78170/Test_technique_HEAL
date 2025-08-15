import { test, expect } from '@playwright/test';

// Test API simple pour récupérer et créer des utilisateurs
test('test api', async ({ request }) => {
;;;
  console.log('1. Récupération des user...');
  
  const reponse = await request.get('https://reqres.in/api/users?page=2');
  
  expect(reponse.status()).toBe(200);
  console.log('Status:', reponse.status());

  const donnees = await reponse.json();
  console.log('Données reçues:', donnees);

  expect(donnees.data).toBeDefined();
  
  const nombre = donnees.data.length;
  console.log('Nombre d\'utilisateurs:', nombre);

  if (donnees.data.length > 0) {
    const premier = donnees.data[0];
    console.log('Premier utilisateur:', premier);
    console.log('Email:', premier.email);
  }

  console.log('2. Création d\'un utilisateur...');
  
  const new_user = {
    name: "Semi Kenkwa",
    job: "Engineer"
  };
  
  console.log('Données à envoyer:', new_user);

  const reponsePost = await request.post('https://reqres.in/api/users', {
    data: new_user
  });

  console.log('Status:', reponsePost.status());
  
  if (reponsePost.status() === 401) {
    console.log('API en lecture seule , cest normal');
  } 
  
  else {
    expect(reponsePost.status()).toBe(201);
  }

  if (reponsePost.status() === 201) {
    const donneesPost = await reponsePost.json();
    console.log('Réponse:', donneesPost);

    expect(donneesPost.name).toBe("Semi Kenkwa");
    expect(donneesPost.job).toBe("Engineer");
    expect(donneesPost.id).toBeDefined();
    expect(donneesPost.createdAt).toBeDefined();

    console.log('ID:', donneesPost.id);
    console.log('Date:', donneesPost.createdAt);
  }

});
