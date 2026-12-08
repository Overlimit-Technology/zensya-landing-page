// CloudFront Function (runtime cloudfront-js-2.0, evento viewer-request) de www.zensya.cl / zensya.cl.
// Cómo instalarla: ver docs/seo/LEEME.md.
//
// 1. Dominio único: www.zensya.cl redirige con 301 (permanente) a zensya.cl, que es el dominio del canonical
//    y del sitemap (VITE_SITE_URL). Si algún día se cambia el dominio principal, cambiar DOMINIO aquí también.
// 2. Rutas antiguas: 301 a la ruta nueva (antes lo hacía React en el navegador, que Google ve como un 200).
// 3. URLs limpias: /planes se sirve desde /planes/index.html, el HTML con el SEO de esa página (seo-estatico.js).
//    /planes/ redirige a /planes para que cada página tenga una sola URL.
// 4. Landings de campaña (/l/<slug>): se crean en el dashboard y no tienen HTML propio; se sirven con index.html.
// Lo que no existe en el bucket cae en la respuesta de error de CloudFront: /404.html con código 404.

var DOMINIO = 'zensya.cl';

var REDIRECCIONES = {
  '/about-us': '/soluciones',
  '/como-te-ayudamos': '/soluciones',
  '/pricing': '/planes',
  '/pricing-plan': '/planes',
  '/faq': '/preguntas-frecuentes',
  '/demo': '/',
};

function redirigir(destino) {
  return { statusCode: 301, statusDescription: 'Moved Permanently', headers: { location: { value: destino } } };
}

// CloudFront llama a handler(); no se importa desde el sitio
// oxlint-disable-next-line no-unused-vars
function handler(event) {
  var req = event.request;
  var host = req.headers.host ? req.headers.host.value : DOMINIO;
  var uri = req.uri;
  var qs = Object.keys(req.querystring).length
    ? '?' + Object.keys(req.querystring).map(function (k) {
      var v = req.querystring[k];
      return v.multiValue ? v.multiValue.map(function (m) { return k + '=' + m.value; }).join('&') : k + '=' + v.value;
    }).join('&')
    : '';

  if (host !== DOMINIO) return redirigir('https://' + DOMINIO + uri + qs);

  if (uri.length > 1 && uri.endsWith('/')) uri = uri.replace(/\/+$/, '');
  if (REDIRECCIONES[uri]) return redirigir(REDIRECCIONES[uri] + qs);
  if (uri !== req.uri) return redirigir(uri + qs);

  if (uri === '/' || uri.indexOf('/l/') === 0) {
    req.uri = '/index.html';
  } else if (uri.indexOf('/admin') === 0) {
    return redirigir('https://app.zensya.cl/super-admin/marketing');
  } else if (uri.split('/').pop().indexOf('.') === -1) {
    req.uri = uri + '/index.html';
  }
  return req;
}
