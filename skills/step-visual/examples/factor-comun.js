// Algebra: factor común with the wrong path as a second tab.
const R = String.raw;
window.VISUAL = {
  kicker: 'Mira cómo se transforma', title: 'Factor común, paso a paso',
  tracks: [
    { name: 'El camino correcto',
      tokens: { two: '2', sin: R`\sin\theta`, cos1: R`\cos\theta`, cos2: R`\cos\theta`, eq: '=', r3: R`\sqrt{3}`,
                minus: '-', zero: '0', lp: '(', rp: ')', eq2: '=', zeroA: '0', o: R`\text{o}` },
      steps: [
        { row: ['two','sin','cos1','eq','r3','cos2'], note: R`\(\cos\theta\) aparece en los dos lados.` },
        { row: ['two','sin','cos1','minus','r3','cos2','eq','zero'], hl: { minus: 'move', r3: 'move', cos2: 'move' },
          note: R`\(\sqrt3\cos\theta\) cruza el igual y cambia de signo.` },
        { row: ['two','sin','cos1','minus','r3','cos2','eq','zero'], hl: { cos1: 'focus', cos2: 'focus' },
          note: R`Los dos términos tienen \(\cos\theta\): el factor común.` },
        { row: ['cos1','lp','two','sin','minus','r3','rp','eq','zero'], merge: { cos2: 'cos1' }, hl: { cos1: 'focus' },
          note: R`Los dos \(\cos\theta\) salen al frente y se vuelven uno.` },
        { row: ['cos1','eq2','zeroA','gap','o','gap','two','sin','minus','r3','eq','zero'],
          note: 'Un producto vale 0 solo si un factor vale 0: dos ecuaciones.' },
        { row: ['cos1','eq2','zeroA','gap','o','gap','two','sin','eq','r3'], hl: { r3: 'move' },
          note: R`El \(\sqrt3\) cruza el igual: estaba restando, ahora suma.` },
        { row: ['cos1','eq2','zeroA','gap','o','gap','sin','eq',{ frac: [['r3'],['two']] }], hl: { two: 'move' },
          note: 'El 2 estaba multiplicando: pasa abajo, dividiendo.' } ] },
    { name: R`¿Y si divido entre \(\cos\theta\)?`, wrong: true,
      tokens: { two: '2', sin: R`\sin\theta`, cos1: R`\cos\theta`, cos2: R`\cos\theta`, eq: '=', r3: R`\sqrt{3}`,
                lost: R`\text{perdiste } \cos\theta = 0` },
      steps: [
        { row: ['two','sin','cos1','eq','r3','cos2'], note: 'La tentación: dividir entre cos θ.' },
        { row: ['two','sin','cos1','eq','r3','cos2'], strike: ['cos1','cos2'], note: 'Se tachan...' },
        { row: ['two','sin','eq','r3'], note: 'Parece más fácil.' },
        { row: ['two','sin','eq','r3','gap','lost'], hl: { lost: 'bad' }, note: R`Pero perdiste \(\theta = \frac{\pi}{2}\) y \(\frac{3\pi}{2}\).` } ] }
  ]
};
