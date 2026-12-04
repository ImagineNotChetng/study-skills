// Biology: a cycle on the ring layout. The focus walks around; a token's text grows to explain its stage.
const R = String.raw;
window.VISUAL = {
  kicker: 'Biología', title: 'El ciclo celular', layout: 'ring', boxes: true,
  tokens: { g1: R`\text{G1}`, s: R`\text{S}`, g2: R`\text{G2}`, m: R`\text{M}`, c: R`\text{citocinesis}` },
  steps: [
    { row: ['g1','s','g2','m'], note: 'Cuatro fases. La célula pasa por ellas en orden, en círculo.' },
    { row: ['g1','s','g2','m'], hl: { g1: 'focus' }, tokens: { g1: R`\text{G1: crece}` }, note: 'G1: la célula crece y hace proteínas.' },
    { row: ['g1','s','g2','m'], hl: { s: 'focus' }, tokens: { s: R`\text{S: copia el ADN}` }, note: 'S: copia todo su ADN.' },
    { row: ['g1','s','g2','m'], hl: { g2: 'focus' }, tokens: { g2: R`\text{G2: se prepara}` }, note: 'G2: revisa la copia y se prepara.' },
    { row: ['g1','s','g2','m','c'], hl: { m: 'focus', c: 'move' }, tokens: { m: R`\text{M: mitosis}` },
      note: 'M: se reparten los cromosomas; la citocinesis parte la célula en dos.' },
    { row: ['g1','s','g2','m','c'], hl: { g1: 'good' }, note: 'Cada célula hija vuelve a empezar en G1.' } ]
};
