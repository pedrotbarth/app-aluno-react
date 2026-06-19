export function iniciais(nomeCompleto) {
  return nomeCompleto
    .split(' ')
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase();
}
