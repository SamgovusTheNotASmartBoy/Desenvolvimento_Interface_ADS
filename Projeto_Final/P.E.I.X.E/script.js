const zonas = [
["Águas rasas (0 a 200 m)", [
    ["🐠 Peixe-palhaço", "Todos nascem machos. Quando a fêmea do grupo morre, o macho dominante vira fêmea."],
    ["🐡 Baiacu", "Infla engolindo água e tem uma toxina até mil vezes mais forte que o cianeto."],
    ["🦈 Tubarão-branco", "Percebe uma gota de sangue em meio a uma piscina olímpica de água."],
    ["🐟 Atum", "Precisa nadar sem parar para respirar, porque é o movimento que faz a água passar pelas brânquias."]]],
  ["Zona do crepúsculo (200 a 1.000 m)", [
    ["🐟 Peixe-lanterna", "Está entre os vertebrados mais numerosos do planeta e sobe à superfície à noite para comer."],
    ["🗡️ Peixe-espada", "Aquece os próprios olhos e o cérebro para enxergar melhor na água fria."],
    ["🐟 Bacalhau", "Uma única fêmea pode soltar vários milhões de ovos numa só desova."]]],
  ["Zona da meia-noite (1.000 a 4.000 m)", [
    ["🎣 Peixe-diabo", "Usa uma “isca” luminosa na cabeça, feita por bactérias, para atrair presas."]]],
  ["Abismo (abaixo de 4.000 m)", [
    ["👻 Peixe-caracol", "Já foi filmado a mais de 8.300 m de profundidade, o recorde entre os peixes."]]]
];
document.getElementById("zonas").innerHTML = zonas.map(([nome, peixes], i) => `
  <section class="${i > 1 ? "fundo" : ""}">
    <h2>${nome}</h2>
    ${peixes.map(([p, f]) => `<button class="peixe"><strong>${p}</strong><span class="fato">${f}</span></button>`).join("")}
  </section>`).join("");

document.querySelectorAll(".peixe").forEach(b => b.onclick = () => b.classList.toggle("aberto"));

const todos = zonas.flatMap(z => z[1]);
document.getElementById("sortear").onclick = () => {
  const [p, f] = todos[Math.floor(Math.random() * todos.length)];
  document.getElementById("sorteio").textContent = `${p}: ${f}`;
};