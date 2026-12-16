import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("resend", () => ({
  Resend: class ResendMock {
    emails = {
      send: vi.fn(async () => ({ data: { id: "test-email-id" }, error: null })),
    };
  },
}));

import { emailService } from "@/lib/email/resend";
import { Resend } from "resend";

describe("emailService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Clear the cached resend client so each test gets a fresh mock instance
    // Access the private module state via the exported service
  });

  it("should send an email successfully", async () => {
    const result = await emailService.sendEmail({
      to: "test@example.com",
      subject: "Test Subject",
      html: "<p>Test HTML</p>",
      text: "Test text",
    });

    expect(result.success).toBe(true);
  });

  it("should send notification with enquiry template", async () => {
    const result = await emailService.sendNotification({
      to: "admin@example.com",
      type: "enquiry",
      data: {
        customerName: "John Doe",
        customerEmail: "john@example.com",
        customerPhone: "+91 99999 99999",
        service: "photography",
        packageName: "Wedding Package",
        eventDate: "2026-12-25",
        eventLocation: "Hyderabad",
        eventDetails: "Wedding shoot",
      },
    });

    expect(result.success).toBe(true);
  });

  it("should throw for unknown notification type", async () => {
    await expect(
      emailService.sendNotification({
        to: "admin@example.com",
        type: "invalid_type" as any,
        data: {},
      })
    ).rejects.toThrow("Unknown email template");
  });
});
