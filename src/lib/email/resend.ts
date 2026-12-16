import { Resend } from "resend";

let resendClient: Resend | null = null;

function getResend(): Resend {
  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }
  return resendClient;
}

export const emailService = {
  async sendEmail({
    to,
    subject,
    html,
    text,
    from = "Ahladha Productions <hello@ahladhaproductions.com>",
  }: {
    to: string;
    subject: string;
    html: string;
    text?: string;
    from?: string;
  }) {
    try {
      const { data, error } = await getResend().emails.send({
        from,
        to,
        subject,
        html,
        text,
      });

      if (error) {
        console.error("Resend error:", error);
        return { success: false, error };
      }

      return { success: true, data };
    } catch (err: any) {
      console.error("Email send failed:", err.message);
      return { success: false, error: err.message };
    }
  },

  async sendNotification({
    to,
    type,
    data,
  }: {
    to: string;
    type: "enquiry" | "booking_confirmed" | "booking_reminder" | "payment_received" | "gallery_ready" | "quotation_sent" | "invoice_sent" | "selection_submitted" | "selection_approved";
    data: Record<string, any>;
  }) {
    const templates: Record<string, (data: Record<string, any>) => { subject: string; html: string; text: string }> = {
      enquiry: enquiryNotificationTemplate,
      booking_confirmed: bookingConfirmedTemplate,
      booking_reminder: bookingReminderTemplate,
      payment_received: paymentReceivedTemplate,
      gallery_ready: galleryReadyTemplate,
      quotation_sent: quotationSentTemplate,
      invoice_sent: invoiceSentTemplate,
      selection_submitted: selectionSubmittedTemplate,
      selection_approved: selectionApprovedTemplate,
    };

    const template = templates[type];
    if (!template) {
      throw new Error(`Unknown email template: ${type}`);
    }

    const { subject, html, text } = template(data);

    return this.sendEmail({ to, subject, html, text });
  },
};

function enquiryNotificationTemplate(data: Record<string, any>) {
  const { customerName, customerEmail, customerPhone, service, packageName, eventDate, eventLocation, eventDetails } = data;

  return {
    subject: "New Booking Enquiry - Ahladha Productions",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Booking Enquiry</title>
        <style>
          body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { background: linear-gradient(135deg, #7C3AED 0%, #EC4899 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
          .content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 12px 12px; }
          .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
          .detail-label { font-weight: 600; color: #64748b; }
          .detail-value { color: #1e293b; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #94a3b8; font-size: 14px; }
          .btn { display: inline-block; background: #7C3AED; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ahladha Productions</h1>
            <p>New Booking Enquiry Received</p>
          </div>
          <div class="content">
            <h2>Hello Ahladha Team!</h2>
            <p>You have received a new booking enquiry from a customer.</p>

            <div class="detail-row">
              <span class="detail-label">Customer Name:</span>
              <span class="detail-value">${customerName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Email:</span>
              <span class="detail-value">${customerEmail}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Phone:</span>
              <span class="detail-value">${customerPhone}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Service:</span>
              <span class="detail-value">${service}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Package:</span>
              <span class="detail-value">${packageName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Event Date:</span>
              <span class="detail-value">${eventDate}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Location:</span>
              <span class="detail-value">${eventLocation}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Details:</span>
              <span class="detail-value">${eventDetails}</span>
            </div>

            <a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/bookings" class="btn">View Booking</a>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Ahladha Productions. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
New Booking Enquiry - Ahladha Productions

Customer: ${customerName}
Email: ${customerEmail}
Phone: ${customerPhone}
Service: ${service}
Package: ${packageName}
Event Date: ${eventDate}
Location: ${eventLocation}
Details: ${eventDetails}

View booking: ${process.env.NEXT_PUBLIC_APP_URL}/admin/bookings

© ${new Date().getFullYear()} Ahladha Productions
    `,
  };
}

function bookingConfirmedTemplate(data: Record<string, any>) {
  const { customerName, eventDate, packageName, totalAmount, advanceAmount } = data;

  return {
    subject: "Booking Confirmed - Ahladha Productions",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Booking Confirmed</title>
        <style>
          body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
          .content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 12px 12px; }
          .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
          .detail-label { font-weight: 600; color: #64748b; }
          .detail-value { color: #1e293b; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #94a3b8; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ahladha Productions</h1>
            <p>Booking Confirmed!</p>
          </div>
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Great news! Your photography booking has been confirmed.</p>

            <div class="detail-row">
              <span class="detail-label">Event Date:</span>
              <span class="detail-value">${eventDate}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Package:</span>
              <span class="detail-value">${packageName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Total Amount:</span>
              <span class="detail-value">₹${totalAmount.toLocaleString("en-IN")}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Advance Paid:</span>
              <span class="detail-value">₹${advanceAmount.toLocaleString("en-IN")}</span>
            </div>

            <p>We'll contact you closer to the event date to finalize details.</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Ahladha Productions. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Booking Confirmed - Ahladha Productions

Hi ${customerName},

Your photography booking has been confirmed!

Event Date: ${eventDate}
Package: ${packageName}
Total Amount: ₹${totalAmount.toLocaleString("en-IN")}
Advance Paid: ₹${advanceAmount.toLocaleString("en-IN")}

We'll contact you closer to the event date to finalize details.

© ${new Date().getFullYear()} Ahladha Productions
    `,
  };
}

function bookingReminderTemplate(data: Record<string, any>) {
  const { customerName, eventDate, eventLocation } = data;

  return {
    subject: "Event Reminder - Ahladha Productions",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Event Reminder</title>
        <style>
          body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
          .content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 12px 12px; }
          .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
          .detail-label { font-weight: 600; color: #64748b; }
          .detail-value { color: #1e293b; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #94a3b8; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ahladha Productions</h1>
            <p>Event Reminder</p>
          </div>
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>This is a friendly reminder about your upcoming photography event.</p>

            <div class="detail-row">
              <span class="detail-label">Event Date:</span>
              <span class="detail-value">${eventDate}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Location:</span>
              <span class="detail-value">${eventLocation}</span>
            </div>

            <p>We look forward to capturing your special moments!</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Ahladha Productions. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Event Reminder - Ahladha Productions

Hi ${customerName},

This is a friendly reminder about your upcoming photography event.

Event Date: ${eventDate}
Location: ${eventLocation}

We look forward to capturing your special moments!

© ${new Date().getFullYear()} Ahladha Productions
    `,
  };
}

function paymentReceivedTemplate(data: Record<string, any>) {
  const { customerName, amount, paymentMethod, bookingId, remainingBalance } = data;

  return {
    subject: "Payment Received - Ahladha Productions",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Payment Received</title>
        <style>
          body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
          .content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 12px 12px; }
          .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
          .detail-label { font-weight: 600; color: #64748b; }
          .detail-value { color: #1e293b; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #94a3b8; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ahladha Productions</h1>
            <p>Payment Received</p>
          </div>
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Thank you for your payment!</p>

            <div class="detail-row">
              <span class="detail-label">Amount:</span>
              <span class="detail-value">₹${amount.toLocaleString("en-IN")}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Payment Method:</span>
              <span class="detail-value">${paymentMethod}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Booking ID:</span>
              <span class="detail-value">${bookingId}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Remaining Balance:</span>
              <span class="detail-value">₹${remainingBalance.toLocaleString("en-IN")}</span>
            </div>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Ahladha Productions. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Payment Received - Ahladha Productions

Hi ${customerName},

Thank you for your payment!

Amount: ₹${amount.toLocaleString("en-IN")}
Payment Method: ${paymentMethod}
Booking ID: ${bookingId}
Remaining Balance: ₹${remainingBalance.toLocaleString("en-IN")}

© ${new Date().getFullYear()} Ahladha Productions
    `,
  };
}

function galleryReadyTemplate(data: Record<string, any>) {
  const { customerName, galleryName, galleryLink, expiresAt } = data;

  return {
    subject: "Your Photo Gallery is Ready - Ahladha Productions",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Gallery Ready</title>
        <style>
          body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { background: linear-gradient(135deg, #7C3AED 0%, #EC4899 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
          .content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 12px 12px; text-align: center; }
          .btn { display: inline-block; background: #7C3AED; color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; margin: 20px 0; }
          .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
          .detail-label { font-weight: 600; color: #64748b; }
          .detail-value { color: #1e293b; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #94a3b8; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ahladha Productions</h1>
            <p>Your Photos Are Ready!</p>
          </div>
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Your photo gallery <strong>${galleryName}</strong> is now ready for viewing and download.</p>

            <div class="detail-row">
              <span class="detail-label">Gallery:</span>
              <span class="detail-value">${galleryName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Expires:</span>
              <span class="detail-value">${expiresAt}</span>
            </div>

            <a href="${galleryLink}" class="btn">View Gallery</a>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Ahladha Productions. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Your Photo Gallery is Ready - Ahladha Productions

Hi ${customerName},

Your photo gallery "${galleryName}" is now ready for viewing and download.

Gallery: ${galleryName}
Expires: ${expiresAt}

View gallery: ${galleryLink}

© ${new Date().getFullYear()} Ahladha Productions
    `,
  };
}

function quotationSentTemplate(data: Record<string, any>) {
  const { customerName, quotationNumber, totalAmount, validUntil } = data;

  return {
    subject: "Your Quotation - Ahladha Productions",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Quotation Sent</title>
        <style>
          body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
          .content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 12px 12px; }
          .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
          .detail-label { font-weight: 600; color: #64748b; }
          .detail-value { color: #1e293b; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #94a3b8; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ahladha Productions</h1>
            <p>Your Quotation</p>
          </div>
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Your quotation has been prepared and is ready for your review.</p>

            <div class="detail-row">
              <span class="detail-label">Quotation Number:</span>
              <span class="detail-value">${quotationNumber}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Total Amount:</span>
              <span class="detail-value">₹${totalAmount.toLocaleString("en-IN")}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Valid Until:</span>
              <span class="detail-value">${validUntil}</span>
            </div>

            <p>Please review and let us know if you have any questions or would like to proceed.</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Ahladha Productions. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Your Quotation - Ahladha Productions

Hi ${customerName},

Your quotation has been prepared and is ready for your review.

Quotation Number: ${quotationNumber}
Total Amount: ₹${totalAmount.toLocaleString("en-IN")}
Valid Until: ${validUntil}

Please review and let us know if you have any questions or would like to proceed.

© ${new Date().getFullYear()} Ahladha Productions
    `,
  };
}

function invoiceSentTemplate(data: Record<string, any>) {
  const { customerName, invoiceNumber, totalAmount, dueDate } = data;

  return {
    subject: "Invoice - Ahladha Productions",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Invoice Sent</title>
        <style>
          body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
          .content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 12px 12px; }
          .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
          .detail-label { font-weight: 600; color: #64748b; }
          .detail-value { color: #1e293b; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #94a3b8; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ahladha Productions</h1>
            <p>Your Invoice</p>
          </div>
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Your invoice has been generated and is ready for payment.</p>

            <div class="detail-row">
              <span class="detail-label">Invoice Number:</span>
              <span class="detail-value">${invoiceNumber}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Total Amount:</span>
              <span class="detail-value">₹${totalAmount.toLocaleString("en-IN")}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Due Date:</span>
              <span class="detail-value">${dueDate}</span>
            </div>

            <p>Please make the payment by the due date.</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Ahladha Productions. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Invoice - Ahladha Productions

Hi ${customerName},

Your invoice has been generated and is ready for payment.

Invoice Number: ${invoiceNumber}
Total Amount: ₹${totalAmount.toLocaleString("en-IN")}
Due Date: ${dueDate}

Please make the payment by the due date.

© ${new Date().getFullYear()} Ahladha Productions
    `,
  };
}

function selectionSubmittedTemplate(data: Record<string, any>) {
  const { customerName, galleryName, totalSelected, favouritesCount } = data;

  return {
    subject: "Photo Selection Received - Ahladha Productions",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Selection Received</title>
        <style>
          body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { background: linear-gradient(135deg, #7C3AED 0%, #EC4899 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
          .content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 12px 12px; }
          .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
          .detail-label { font-weight: 600; color: #64748b; }
          .detail-value { color: #1e293b; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #94a3b8; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ahladha Productions</h1>
            <p>Photo Selection Received</p>
          </div>
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Thank you for submitting your photo selections!</p>

            <div class="detail-row">
              <span class="detail-label">Gallery:</span>
              <span class="detail-value">${galleryName}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Photos Selected:</span>
              <span class="detail-value">${totalSelected}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Favourites:</span>
              <span class="detail-value">${favouritesCount}</span>
            </div>

            <p>Our editing team will review your selections and get back to you soon.</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Ahladha Productions. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Photo Selection Received - Ahladha Productions

Hi ${customerName},

Thank you for submitting your photo selections!

Gallery: ${galleryName}
Photos Selected: ${totalSelected}
Favourites: ${favouritesCount}

Our editing team will review your selections and get back to you soon.

© ${new Date().getFullYear()} Ahladha Productions
    `,
  };
}

function selectionApprovedTemplate(data: Record<string, any>) {
  const { customerName, galleryName } = data;

  return {
    subject: "Photo Selection Approved - Ahladha Productions",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Selection Approved</title>
        <style>
          body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
          .header { background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 30px 20px; border-radius: 12px 12px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
          .content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 12px 12px; }
          .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
          .detail-label { font-weight: 600; color: #64748b; }
          .detail-value { color: #1e293b; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #94a3b8; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Ahladha Productions</h1>
            <p>Selection Approved!</p>
          </div>
          <div class="content">
            <h2>Hi ${customerName},</h2>
            <p>Great news! Your photo selection for <strong>${galleryName}</strong> has been approved.</p>

            <p>Our editing team will now begin working on your selected photographs.</p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Ahladha Productions. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Photo Selection Approved - Ahladha Productions

Hi ${customerName},

Great news! Your photo selection for "${galleryName}" has been approved.

Our editing team will now begin working on your selected photographs.

© ${new Date().getFullYear()} Ahladha Productions
    `,
  };
}