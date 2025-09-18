document.addEventListener('DOMContentLoaded', () => {
    let pactEnergy = 0;
    const pactEnergyDisplay = document.getElementById('pact-energy');
    const summonBtn = document.getElementById('summon-btn');
    const characterNameDisplay = document.getElementById('character-name');
    const characterImageDisplay = document.getElementById('character-image');

    const characters = [
      { name: 'Rias Gremory', rarity: 'SSR', imageUrl: 'https://i.pinimg.com/736x/22/04/0a/22040a3233c5e0031a04b1621985392d.jpg' },
      { name: 'Akeno Himejima', rarity: 'SSR', imageUrl: 'https://i.pinimg.com/736x/88/2c/3f/882c3f8f9037c80525d1e2e171b3068f.jpg' },
      { name: 'Issei Hyoudou', rarity: 'SR', imageUrl: 'https://i.pinimg.com/736x/f6/2c/64/f62c64b5c777e4971c26c04f475a89c2.jpg' },
      { name: 'Koneko Toujou', rarity: 'SR', imageUrl: 'https://i.pinimg.com/originals/a0/0a/b4/a00ab43534b8686d63426e82f7c08b67.jpg' },
      { name: 'Asia Argento', rarity: 'R', imageUrl: 'https://i.pinimg.com/originals/12/36/40/1236402e604f3583f7c46114b3506132.png' }
    ];

    function updatePactEnergy() {
        pactEnergy++;
        pactEnergyDisplay.textContent = pactEnergy;
    }

    setInterval(updatePactEnergy, 1000);

    summonBtn.addEventListener('click', () => {
        if (pactEnergy >= 100) {
            pactEnergy -= 100;
            pactEnergyDisplay.textContent = pactEnergy;

            const randomIndex = Math.floor(Math.random() * characters.length);
            const summonedCharacter = characters[randomIndex];

            characterNameDisplay.textContent = summonedCharacter.name;
            characterImageDisplay.src = summonedCharacter.imageUrl;
            characterImageDisplay.alt = summonedCharacter.name;
        } else {
            alert("Not enough Pact Energy!");
        }
    });
});
