# BIBLIOTECA DIGITAL — Construir el backend desde cero.
# Un servidor: 8001. Sin CORS ni base de datos.

# 01. Importar FastAPI, FileResponse y Path.
# FastAPI: framework. FileResponse: archivos. Path: rutas de archivos.
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field


# 02. Definir base con Path(__file__).resolve().parent.
base = Path(__file__).resolve().parent


# 03. Crear la aplicación llamada app con FastAPI().
app = FastAPI()


# 04. Crear la clase Libro después de app.
class Libro(BaseModel):
    id: str = Field(min_length=1)
    titulo: str = Field(min_length=1)
    autor: str = Field(min_length=1)


# 05. Lista de libros ya preparada. No cambiar las claves ni los valores.
libros = [
    {"id": "1", "Titulo": "titulo1", "Autor": "Autor1"},
    {"id": "2", "Titulo": "titulo2", "Autor": "Autor2"},
    {"id": "3", "Titulo": "titulo3", "Autor": "Autor3"}
]


@app.get("/libros")
def obtener_libros():
    return {"Libros": libros}


@app.post("/libros")
def registrar_libro(nuevo_libro: Libro):
    if (nuevo_libro.id.strip() == ""
            or nuevo_libro.titulo.strip() == ""
            or nuevo_libro.autor.strip() == ""):
        return {"mensaje": "El id, el titulo y el autor no pueden estar vacios"}

    for libro in libros:
        if libro["id"] == nuevo_libro.id:
            return {"mensaje": "Ya existe un libro con ese identificador"}

    libros.append({
        "id": nuevo_libro.id,
        "Titulo": nuevo_libro.titulo,
        "Autor": nuevo_libro.autor
    })
    return {"Libros": libros}


# 08-10. Servir la interfaz y sus recursos.
@app.get("/")
def inicio():
    return FileResponse(base / "index.html")


@app.get("/styles.css")
def estilos():
    return FileResponse(base / "styles.css")


@app.get("/script.js")
def javascript():
    return FileResponse(base / "script.js")
