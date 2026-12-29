(() => {
  const retirar = new Set(['Hawas Ice', 'Odyssey Homme', 'Sì Intense', 'Y Le Parfum', 'La Vie Est Belle Elixir', 'Club de Nuit Intenso Fuego Armaf', 'Invictus Parfum', 'Narciso Rodríguez Pure Musc Blanc', 'Polo 67', 'Versace Eros Flame', 'Versace Versense', 'Dubai Night Midnight', 'Good Girl', 'Good Girl Blush', 'Good Girl Blush Elixir', 'Nitro Red Dumont', 'Rayhaan Italia', 'Salvo Eau de Parfum', 'Yeah! Man Parfum']);
  for (let i = products.length - 1; i >= 0; i--) {
    if (retirar.has(products[i].name)) products.splice(i, 1);
  }
  render();
})();
