# Pliego · Cotizador comercial

Aplicación estática en español. Los precios están en pesos mexicanos (MXN) antes de impuestos. El IVA del 16 % es un ejemplo editable. Los cambios se pierden al recargar.

## Ejecutar en local

Desde la carpeta que contiene index.html, ejecuta con Python 3

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre http://127.0.0.1:8000/ y usa Ctrl+C para detener el servidor. No hay dependencias ni compilación.

## Probar

Los tres conceptos de ejemplo suman $10,000.00 más $1,600.00 de IVA. Cambia la cantidad de plantillas de 5 a 6 y verifica que el total pase de $11,600.00 a $12,064.00. Agrega o elimina conceptos y usa **Imprimir o guardar PDF** para elegir el destino en el navegador.

## Publicar en GitHub Pages

1. Crea un repositorio vacío en GitHub con Pages disponible. Revisa que los archivos solo contengan datos públicos.
2. Desde la raíz del proyecto, sustituye USUARIO y REPOSITORIO y ejecuta

   ```sh
   git add AGENTS.md README.md index.html estilos.css app.js netlify.toml
   git commit -m "Crear cotizador comercial"
   git remote add origin https://github.com/USUARIO/REPOSITORIO.git
   git push -u origin main
   ```

3. En **Settings → Pages**, selecciona **Deploy from a branch**, rama **main**, carpeta **/ (root)** y pulsa **Save**.
4. Cuando termine el despliegue, abre el enlace de Pages y comprueba el total inicial. Para actualizar, confirma los cambios con Git y ejecuta `git push`.

## Publicar en Netlify

Sube el proyecto a Git con `index.html` y `netlify.toml` en la raíz. Importa ese repositorio en Netlify, selecciona la rama `main` y usa estos valores.

| Campo | Valor |
| --- | --- |
| Base directory | Dejar vacío |
| Build command | Dejar vacío |
| Publish directory | `.` |

Inicia el despliegue. Netlify sirve los archivos estáticos directamente, sin compilación.
