"use strict";

// F1 Resident Verification - QR-03 (owner: Malik Sari)
const { setup, request } = require("./helpers/setup");

describe("F1 Resident Verification", () => {
  let ctx;

  beforeEach(() => {
    ctx = setup();
  });

  test("registers a resident as Pending and returns a token", async () => {
    const res = await request(ctx.app).post("/api/users/register").send({
      name: "Lina",
      email: "Lina@toolmate.test",
      houseNumber: "Villa 3",
    });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe("Pending");
    expect(res.body.token).toHaveLength(48);
  });

  test("rejects invalid registration fields with 400", async () => {
    const res = await request(ctx.app)
      .post("/api/users/register")
      .send({ name: "L", email: "bad" });

    expect(res.status).toBe(400);
    expect(res.body.fields).toEqual(["name", "email", "houseNumber"]);
  });

  test.each([
    ["missing @", "user.example.com"],
    ["multiple @ characters", "user@@example.com"],
    ["missing local part", "@example.com"],
    ["missing domain", "user@"],
    ["missing domain extension", "user@example"],
    ["empty domain prefix", "user@.example"],
    ["empty domain extension", "user@example."],
    ["whitespace", "user name@example.com"],
    ["excessive length", `${"a".repeat(243)}@example.com`],
  ])("rejects invalid email: %s", async (_description, email) => {
    const res = await request(ctx.app).post("/api/users/register").send({
      name: "Lina",
      email,
      houseNumber: "Villa 3",
    });

    expect(res.status).toBe(400);
    expect(res.body.fields).toContain("email");
  });

  test("rejects a duplicate email with 409", async () => {
    const body = {
      name: "Lina",
      email: "lina@toolmate.test",
      houseNumber: "Villa 3",
    };

    await request(ctx.app).post("/api/users/register").send(body);

    const res = await request(ctx.app)
      .post("/api/users/register")
      .send({ ...body, email: "LINA@toolmate.test" });

    expect(res.status).toBe(409);
  });

  test("TC-08: an unverified resident cannot access protected F2, F4, F5 or F6 operations (403)", async () => {
    // F2: Listing
    const owner = await ctx.resident();
    const tool = await ctx.tool(owner);
    const pending = await ctx.resident({ verified: false });

    const list = await request(ctx.app)
      .post("/api/tools")
      .set(pending.auth)
      .send({ name: "Ladder", category: "Ladders", deposit: 10 });

    // F4: Booking
    const book = await ctx.booking(pending, tool._id);

    // Prepare an approved booking for F5 and F6
    const approved = await ctx.approvedBooking();
    const handoverUrl = `/api/bookings/${approved.bookingId}/handover`;
    const returnUrl = `/api/bookings/${approved.bookingId}/return`;

    // F5: Unverified resident cannot perform handover
    const handover = await request(ctx.app)
      .post(handoverUrl)
      .set(pending.auth)
      .send({ pin: approved.pin });

    // Complete handover using the verified owner
    const checkout = await request(ctx.app)
      .post(handoverUrl)
      .set(approved.owner.auth)
      .send({ pin: approved.pin });

    // F6: Unverified resident cannot perform return inspection
    const returnRequest = await request(ctx.app)
      .post(returnUrl)
      .set(pending.auth)
      .send({ condition: "Good", rating: 5 });

    expect(list.status).toBe(403);
    expect(book.status).toBe(403);
    expect(handover.status).toBe(403);
    expect(checkout.status).toBe(200);
    expect(returnRequest.status).toBe(403);
  });

  test("requires a valid bearer token (401)", async () => {
    const none = await request(ctx.app).post("/api/tools").send({});

    const wrong = await request(ctx.app)
      .post("/api/tools")
      .set("Authorization", "Bearer nope")
      .send({});

    expect(none.status).toBe(401);
    expect(wrong.status).toBe(401);
  });

  test("admin verifies a resident; a resident cannot", async () => {
    const admin = await ctx.resident({ role: "admin" });
    const resident = await ctx.resident();
    const pending = await ctx.resident({ verified: false });

    const denied = await request(ctx.app)
      .post(`/api/users/${pending.id}/verify`)
      .set(resident.auth);

    const ok = await request(ctx.app)
      .post(`/api/users/${pending.id}/verify`)
      .set(admin.auth);

    const missing = await request(ctx.app)
      .post("/api/users/unknown/verify")
      .set(admin.auth);

    expect(denied.status).toBe(403);
    expect(ok.body.status).toBe("Verified");
    expect(missing.status).toBe(404);
  });
});
