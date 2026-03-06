// Test 1: Positive Test

import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../index";

describe("GET /api/dogs/random", () => {
  it("should return random dog image successfully", async () => {
    const response = await request(app).get("/api/dogs/random");

    // 1. HTTP status should be 200
    expect(response.status).toBe(200);

    // 2. success should be true
    expect(response.body.success).toBe(true);

    // 3. data should be returned
    expect(response.body.data).toBeDefined();

    // 4. data should contain imageUrl
    expect(response.body.data.imageUrl).toBeDefined();

    // 5. imageUrl should be string
    expect(typeof response.body.data.imageUrl).toBe("string");
  });
});

  // Test 2: Negative Test

  describe("Invalid route", () => {
    it("should return 404 for invalid endpoint", async () => {
      const response = await request(app).get("/api/dogs/invalid");

      // 1. Should return 404
      expect(response.status).toBe(404);

      // 2. Response should contain error message
      expect(response.body).toBeDefined();
      expect(response.body.error).toBeDefined();

      // 3. Error message should be correct (must match implementation)
      expect(response.body.error).toBe("Route not found");

      // 4. success should be false
      expect(response.body.success).toBe(false);
    });
  });



