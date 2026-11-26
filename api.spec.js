const { test, expect } = require("@playwright/test");

// PRUEBA API 1: consultar estudiantes
test("La API debe responder con HTTP 200 y datos JSON", async ({ request }) => {

    const respuesta = await request.get("/api/estudiantes");

    expect(respuesta.status()).toBe(200);

    expect(respuesta.headers()["content-type"])
        .toContain("application/json");

    const datos = await respuesta.json();

    expect(Array.isArray(datos)).toBe(true);

    expect(datos.length).toBeGreaterThan(0);

    expect(datos[0]).toHaveProperty("nombre");

    expect(datos[0]).toHaveProperty("matricula");

    expect(datos[0]).toHaveProperty("carrera");
});

// PRUEBA API 2: validar error HTTP 400
test("La API debe responder HTTP 400 si faltan datos", async ({ request }) => {

    const respuesta = await request.post("/api/estudiantes", {
        data: {
            nombre: "Pedro"
        }
    });

    expect(respuesta.status()).toBe(400);

    const datos = await respuesta.json();

    expect(datos).toHaveProperty("error");

    expect(datos.error).toBe("Todos los campos son obligatorios");
});

// PRUEBA API 3: validar error HTTP 404
test("La API debe responder HTTP 404 si no existe el estudiante", async ({ request }) => {

    const respuesta = await request.get("/api/estudiantes/999999");

    expect(respuesta.status()).toBe(404);

    const datos = await respuesta.json();

    expect(datos).toHaveProperty("error");

    expect(datos.error).toBe("Estudiante no encontrado");
});