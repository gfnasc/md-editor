/**
 * Retorna uma versão "debounced" de fn que só executa
 * após `wait` ms sem ser chamada novamente.
 *
 * @param {Function} fn   - Função a ser adiada
 * @param {number}   wait - Tempo de espera em ms
 */
export function debounce(fn, wait) {
  let timer
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), wait)
  }
}
