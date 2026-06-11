import { ApiError } from "../src/utils/ApiError";

describe("ApiError", () => {
  it("creates a forbidden error", () => {
    const error = ApiError.forbidden("No access");

    expect(error.statusCode).toBe(403);
    expect(error.code).toBe("FORBIDDEN");
    expect(error.message).toBe("No access");
  });

  it("creates a validation error with details", () => {
    const details = { fieldErrors: { title: ["Required"] } };
    const error = ApiError.badRequest("Invalid payload", details);

    expect(error.statusCode).toBe(400);
    expect(error.details).toEqual(details);
  });
});