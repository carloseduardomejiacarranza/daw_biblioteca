# DAW LAB · Biblioteca Digital
### EPSUMDAW2026 | Solicitud de servicio — GET y POST

## 📩 Petición del cliente

El equipo de frontend ha entregado la interfaz de Biblioteca Digital y solicita al equipo de backend desarrollar los servicios de consulta y registro de libros. Para evitar afectar las dependencias de otros proyectos de la empresa, se debe trabajar en un entorno virtual independiente.

Primero se desarrollará y comprobará la API mediante Swagger UI. Después se conectará el formulario de registro con el servicio POST, utilizando JavaScript. La aplicación crecerá durante la semana; en este laboratorio solo se trabajará GET y POST.

**Condiciones:** un servidor en el puerto 8001, datos en memoria, sin CORS y sin base de datos. No hay que corregir HTML, CSS ni el JavaScript inicial: únicamente completar los apartados señalados.

---

## 01 · Entorno virtual

Descomprime el ZIP. En VS Code, selecciona **Archivo → Abrir carpeta** y abre la carpeta que contiene directamente `main.py`, `index.html`, `styles.css`, `script.js` y este README. Abre una terminal PowerShell en esa carpeta. Con `dir` comprueba que ves los cinco archivos antes de ejecutar los comandos.

Ejecuta cada comando por separado:

| Comando | Finalidad |
|---|---|
| `python --version` | Comprobar la versión de Python. |
| `python -m venv .venv` | Crear un entorno virtual llamado .venv. |
| `.\.venv\Scripts\Activate.ps1` | Activar el entorno en PowerShell. |
| `python -m pip install fastapi uvicorn` | Instalar FastAPI y Uvicorn; Pydantic se instala como dependencia. |
| `python -m pip list` | Mostrar los paquetes instalados. |

**Comando exacto de activación en PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

Comprueba que aparece `(.venv)` al inicio de la terminal. No crees otro entorno si ya existe. Si la ruta no se encuentra, revisa `dir` y que estés en la carpeta correcta. El aviso de actualización de pip no impide continuar.

**E01 — Pregunta y evidencia:** ¿Qué aporta un entorno virtual? Captura de la terminal con el entorno activo y las dependencias instaladas.

---

## 02 · Backend: construir y comprobar la API

Abre `main.py` y sigue los comentarios numerados. Conserva los tres libros proporcionados. Al principio no necesitas la clase `Libro`: la crearás en la evolución del POST.

### 02.1 — GET: consulta de libros

- Completa los pasos 01–03: importaciones, ruta base e instancia `app`.
- Revisa la lista del paso 05. Implementa el GET del paso 06.
- Guarda el archivo y ejecuta:

```powershell
python -m uvicorn main:app --reload --port 8001
```

`main:app` identifica el archivo Python y la instancia FastAPI. `--reload` recarga la aplicación cuando guardas cambios en Python. `--port 8001` establece el puerto.

Abre `http://127.0.0.1:8001/libros` y `http://127.0.0.1:8001/docs`. No uses Live Server.

**E02 — Pregunta y evidencia:** ¿Qué relación tienen el decorador, la ruta y el return? Captura el GET y el JSON con los tres libros.

### 02.2 — POST: primer registro

En el paso 07, crea el POST sin parámetros y añade el libro ID `4`, título `titulo4`, autor `Autor4` con `append()`. Devuelve la lista actualizada.

En `/docs`, abre POST `/libros` → **Try it out → Execute**. Repite la operación.

**E03 — Pregunta y evidencia:** ¿Qué sucede si ejecutas el POST dos veces? Captura el resultado. ¿Por qué no conviene modificar Python cada vez que se registra otro libro?

### 02.3 — POST dinámico

Completa el paso 04: importa `BaseModel` desde Pydantic y define `Libro` con `id`, `titulo` y `autor` de tipo `str`. Sustituye el POST fijo del paso 07 por uno que reciba `nuevo_libro: Libro`. No dejes dos POST con la misma ruta.

Prueba en Swagger el cuerpo JSON:

```json
{"id": "4", "titulo": "titulo4", "autor": "Autor4"}
```

**E04 — Pregunta y evidencia:** ¿Qué cambia al recibir un objeto en vez de escribir datos fijos? Captura Request body y Response body.

### 02.4 — Políticas de validación del cliente

Antes de insertar, incorpora el control de ID duplicado con `for` e `if`; después añade `Field(min_length=1)` y el control con `strip()` de los tres campos. Las comprobaciones de espacios van fuera del bucle. Prueba los casos siguientes en `/docs`. Si el ID 5 ya existe, elige otro libre para la prueba válida.

| Caso | ID | Título | Autor | Resultado esperado |
|---|---|---|---|---|
| V1 | `5` | `titulo5` | `Autor5` | Se añade el libro. |
| V2 | `1` | `Prueba` | `Autor` | Mensaje de duplicado. |
| V3 | `""` | `Prueba` | `Autor` | HTTP 422. |
| V4 | `6` | `""` | `Autor` | HTTP 422. |
| V5 | `6` | `Prueba` | `""` | HTTP 422. |
| V6 | `6` | `"   "` | `Autor` | Mensaje de validación. |
| V7 | `"   "` | `Prueba` | `Autor` | Mensaje de validación. |
| V8 | `6` | `Prueba` | `"   "` | Mensaje de validación. |

Los mensajes manuales de esta práctica se devuelven con HTTP 200. Las restricciones del modelo y los campos obligatorios ausentes generan HTTP 422. Comprueba con GET que los registros rechazados no se añaden.

**E05 — Pregunta y evidencia:** ¿Por qué validar en backend, aunque HTML tenga `required`? Captura el código y los resultados de las pruebas V1–V8. Explica qué ocurre con los libros añadidos al reiniciar el servidor (la lista vuelve a los tres registros iniciales).

**Punto de control:** no comenzar la integración hasta comprobar que GET y POST cumplen las reglas del cliente.

---

## 03 · Integración: del formulario a la API

### 03.1 — Servir la interfaz desde el mismo servidor

Completa los comentarios 08–10 de `main.py`:

| GET | Archivo que debe devolver FileResponse |
|---|---|
| `/` | `index.html` |
| `/styles.css` | `styles.css` |
| `/script.js` | `script.js` |

Guarda y abre `http://127.0.0.1:8001/`. Comprueba catálogo, campo Identificador y buscador. Busca `titulo2` y borra la búsqueda. Si deseas partir de tres libros, reinicia el servidor con Ctrl+C y el mismo comando Uvicorn.

**E06 — Evidencia:** captura del catálogo con los tres libros y una búsqueda por título o autor.

### 03.2 — Completar el submit en JavaScript

Abre `script.js`. No modifiques la primera parte: ya contiene la consulta GET, el catálogo y el buscador. El evento `submit` y `preventDefault()` están preparados. Completa únicamente sus cinco apartados numerados:

| Paso | Acción | Referencia |
|---|---|---|
| JS01 | Recoger los valores | `id`, `titulo`, `autor`; getElementById y .value |
| JS02 | Agrupar en un objeto | `nuevo_libro`; propiedades en minúsculas |
| JS03 | Enviar al backend | `/libros`; await, POST, headers, body |
| JS04 | Recibir la respuesta | `respuesta.json()`; no repetir fetch |
| JS05 | Comprobar y mostrar | `respuesta.ok`, `datos.mensaje`, `datos.Libros` |

Recuerda el orden de fetch: **ruta → método → formato → datos**. En el último paso, actualiza la lista global `libros` para que el buscador también conozca los libros nuevos.

**E07 — Pregunta y evidencia:** ¿Por qué ejecutamos POST en el submit y GET al cargar la página? Captura el código completo del submit.

### 03.3 — Probar desde HTML

Guarda todos los archivos y actualiza con Ctrl+F5. Registra un ID libre, un título y un autor. Busca el nuevo libro y vuelve a intentar registrar el mismo ID. El catálogo debe conservar los registros correctos y el duplicado debe mostrar un mensaje.

**E08 — Evidencia:** capturas del registro nuevo, búsqueda del nuevo libro y mensaje de duplicado. Comprueba el JSON en `/libros`.

---

## 📎 Entrega del laboratorio

Un PDF con las evidencias E01–E08 en orden, numeradas y acompañadas de una explicación breve con tus propias palabras. Conserva el código para continuar ampliando Biblioteca Digital en las próximas sesiones. No hay hora límite indicada en este README.

## Referencia común — No cambiar nombres

| Elemento | Nombre exacto |
|---|---|
| HTML | `formulario`, `id`, `titulo`, `autor`, `catalogo`, `contador`, `buscador` |
| API | GET y POST `/libros` |
| Modelo y entrada JSON | `Libro`; `id`, `titulo`, `autor` |
| Salida JSON | `Libros`; `id`, `Titulo`, `Autor` |
| JavaScript | `datos.Libros`, `datos.mensaje` |

Si la página no se actualiza, comprueba que has abierto la carpeta de este ZIP, guarda todos los archivos y pulsa Ctrl+F5. Si el catálogo queda vacío después de escribir el submit, abre F12 → Console y revisa errores de sintaxis en todo el archivo. Si hay otro servidor en 8001, detenlo antes de iniciar el de este proyecto.
#   d a w _ b i b l i o t e c a _ a l u m n o  
 