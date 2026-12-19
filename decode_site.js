(async () => {
  const url = 'https://wompi-6f95eeb5.vercel.app/_astro/index.astro_astro_type_script_index_0_lang.vViBrwqb.js';
  const text = await (await fetch(url)).text();
  const m = text.match(/function _0x56fb\(\)\{var _0x56935e=(\[[\s\S]*?\]);_0x56fb=/);
  const arr = Function('return ' + m[1])();
  console.log('PRIMEROS 30 STRINGS CRUDOS:');
  arr.slice(0, 30).forEach((s, i) => console.log(i, JSON.stringify(s)));
  console.log('--- DECODED CON EL ALGORITMO DEL SITIO ---');
  const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';
  function decode(s) {
    let out = '', c1, c2, c3, i = 0;
    while ((c1 = alphabet.indexOf(s.charAt(i++))) !== -1 &&
           (c2 = alphabet.indexOf(s.charAt(i++))) !== -1 &&
           (c3 = alphabet.indexOf(s.charAt(i++))) !== -1) {
      // same as site decoder
    }
    // simpler: use the site's exact decoder
    let a = '', b = '';
    for (let n = 0, x, y, z, k = 0; (y = s.charAt(k++)); ~y && (x = n % 4 ? x * 64 + y : y, n++ % 4) ? a += String.fromCharCode(255 & x >> (-2 * n & 6)) : 0) {
      y = alphabet.indexOf(y);
    }
    for (let n = 0; n < a.length; n++) b += '%' + ('00' + a.charCodeAt(n).toString(16)).slice(-2);
    try { return decodeURIComponent(b); } catch { return a; }
  }
  arr.slice(0, 30).forEach((s, i) => console.log(i, JSON.stringify(decode(s))));
})();
