const request = require("supertest");
const app = require("./server");

describe("Testes de Cliente", () => {
  it("Cadastra um cliente", async () => {
    const res = await request(app)
      .post("/clientes")
      .send({ nome: "Luca", email: "luca@example.com" });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.nome).toBe("Luca");
  });

  it("Lista clientes", async () => {
    const res = await request(app).get("/clientes");
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("Cliente deve ter nome e email para cadastro", async () => {
    const res = await request(app)
      .post("/clientes")
      .send({ nome: "", email: "" });

    expect(res.statusCode).toBe(400);
  });
});

