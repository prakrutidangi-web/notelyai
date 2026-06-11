import { ROLE_PERMISSIONS } from "../src/types/roles";

describe("role permissions", () => {
  it("allows viewers to search but not create notes", () => {
    expect(ROLE_PERMISSIONS.viewer).toContain("search:run");
    expect(ROLE_PERMISSIONS.viewer).not.toContain("note:create");
  });

  it("allows owners to perform administrative workspace actions", () => {
    expect(ROLE_PERMISSIONS.owner).toContain("workspace:update");
    expect(ROLE_PERMISSIONS.owner).toContain("analytics:read");
  });
});