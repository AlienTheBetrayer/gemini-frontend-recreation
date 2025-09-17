export const randomHSL = () => {
    const h = Math.floor(Math.random() * 360);
    const s = 20 + Math.floor(Math.random() * 20); 
    const l = 30 + Math.floor(Math.random() * 20); 
    return `hsl(${h}, ${s}%, ${l}%)`;
}

export const randomLetter = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  return letters[Math.floor(Math.random() * letters.length)];
}

export const randomNumber = (from, to) => {
  return from + Math.floor(Math.random() * to) + 1;
}