import { describe, test, expect, vi, afterEach } from "vitest";
import errorLogger from "./error-logger";

const originalDEV = import.meta.env.DEV;

describe("errorLogger", () => {
  const consoleErrorSpy = vi.spyOn(console, "error");

  afterEach(() => {
    import.meta.env.DEV = originalDEV;
    vi.unstubAllEnvs();
    consoleErrorSpy.mockClear();
  });

  test("in dev environment, logs message and error", () => {
    import.meta.env.DEV = true;
    const error = new Error("Test error");
    errorLogger("Test message", error);
    expect(consoleErrorSpy).toHaveBeenCalledTimes(2);
    expect(consoleErrorSpy).toHaveBeenNthCalledWith(1, "Test message");
    expect(consoleErrorSpy).toHaveBeenNthCalledWith(2, error);
  });

  describe("in production environment, only logs message", () => {
    test("CI environment", () => {
      import.meta.env.DEV = false;
      const error = new Error("Test error");
      errorLogger("Test message", error);
      expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
      expect(consoleErrorSpy).toHaveBeenNthCalledWith(1, "Test message");
    });

    test("production environment", () => {
      import.meta.env.DEV = false;
      const error = new Error("Test error");
      errorLogger("Test message", error);
      expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
      expect(consoleErrorSpy).toHaveBeenNthCalledWith(1, "Test message");
    });
  });
});
