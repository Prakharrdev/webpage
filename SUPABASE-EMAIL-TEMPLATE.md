# Supabase Email Template for OTP Authentication

## Setup Instructions

1. Go to your Supabase Dashboard
2. Navigate to **Authentication** → **Email Templates**
3. Select **Magic Link** template
4. Replace the content with the template below

---

## Custom Email Template

### Subject Line
```
Your Login Code for Admin Dashboard
```

### Email Body (HTML)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Login Code</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #000000;">
    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #000000; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table cellpadding="0" cellspacing="0" border="0" width="600" style="background: linear-gradient(135deg, #001a0f 0%, #000000 100%); border-radius: 24px; border: 2px solid #10b981; box-shadow: 0 20px 60px rgba(16, 185, 129, 0.3); overflow: hidden;">
                    
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(90deg, #059669 0%, #10b981 100%); padding: 30px; text-align: center;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold; text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);">
                                🔐 Admin Access Code
                            </h1>
                        </td>
                    </tr>
                    
                    <!-- Body -->
                    <tr>
                        <td style="padding: 40px 30px;">
                            <p style="margin: 0 0 20px 0; color: #a7f3d0; font-size: 16px; line-height: 1.6;">
                                Hello Admin,
                            </p>
                            
                            <p style="margin: 0 0 30px 0; color: #d1fae5; font-size: 16px; line-height: 1.6;">
                                You requested access to the Admin Dashboard. Use the verification code below to complete your login:
                            </p>
                            
                            <!-- OTP Code Box -->
                            <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 30px 0;">
                                <tr>
                                    <td align="center">
                                        <div style="background: linear-gradient(135deg, #064e3b 0%, #022c22 100%); border: 3px solid #10b981; border-radius: 16px; padding: 30px; box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);">
                                            <div style="color: #6ee7b7; font-size: 14px; font-weight: 600; letter-spacing: 2px; margin-bottom: 10px; text-transform: uppercase;">
                                                Your Verification Code
                                            </div>
                                            <div style="color: #ffffff; font-size: 42px; font-weight: bold; letter-spacing: 8px; font-family: 'Courier New', monospace; text-shadow: 0 0 20px rgba(16, 185, 129, 0.6);">
                                                {{ .Token }}
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </table>
                            
                            <!-- Click Link Alternative -->
                            <p style="margin: 30px 0 20px 0; color: #a7f3d0; font-size: 16px; line-height: 1.6; text-align: center;">
                                Or click the button below to login automatically:
                            </p>
                            
                            <table cellpadding="0" cellspacing="0" border="0" width="100%">
                                <tr>
                                    <td align="center" style="padding: 20px 0;">
                                        <a href="{{ .ConfirmationURL }}" style="display: inline-block; background: linear-gradient(90deg, #059669 0%, #10b981 100%); color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 12px; font-size: 16px; font-weight: bold; box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4); transition: all 0.3s ease;">
                                            Verify & Login →
                                        </a>
                                    </td>
                                </tr>
                            </table>
                            
                            <!-- Security Notice -->
                            <div style="margin-top: 40px; padding: 20px; background: rgba(239, 68, 68, 0.1); border-left: 4px solid #ef4444; border-radius: 8px;">
                                <p style="margin: 0; color: #fca5a5; font-size: 14px; line-height: 1.6;">
                                    <strong>⚠️ Security Notice:</strong><br>
                                    This code expires in <strong>60 minutes</strong>. Never share this code with anyone. If you didn't request this login, please ignore this email.
                                </p>
                            </div>
                            
                            <p style="margin: 30px 0 0 0; color: #6ee7b7; font-size: 14px; line-height: 1.6;">
                                Best regards,<br>
                                <strong style="color: #10b981;">Admin Team</strong>
                            </p>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background: #001a0f; padding: 25px 30px; border-top: 1px solid #064e3b;">
                            <p style="margin: 0; color: #6ee7b7; font-size: 12px; text-align: center; line-height: 1.6;">
                                This is an automated message from your Admin Dashboard.<br>
                                © 2025 All rights reserved.
                            </p>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
```

---

## Alternative Plain Text Template

For the plain text version (fallback):

```
Your Admin Login Code

Hello Admin,

You requested access to the Admin Dashboard. Use the verification code below to complete your login:

VERIFICATION CODE: {{ .Token }}

Or click this link to login automatically:
{{ .ConfirmationURL }}

⚠️ SECURITY NOTICE:
- This code expires in 60 minutes
- Never share this code with anyone
- If you didn't request this login, please ignore this email

Best regards,
Admin Team

---
This is an automated message from your Admin Dashboard.
© 2025 All rights reserved.
```

---

## Additional Supabase Settings

### 1. Enable Email OTP
- Go to **Authentication** → **Providers** → **Email**
- Enable "Enable email provider"
- Toggle ON "Confirm email"

### 2. Configure OTP Expiry
- Go to **Authentication** → **Settings**
- Set "OTP expiry" to 3600 seconds (60 minutes)

### 3. Rate Limiting (Optional but Recommended)
- Go to **Authentication** → **Rate Limits**
- Set appropriate limits for OTP requests to prevent abuse
- Recommended: 5 requests per hour per IP

### 4. Email Delivery Settings
- Go to **Project Settings** → **Auth**
- Configure your SMTP settings for production
- For development, Supabase's built-in email service works fine

---

## Testing the OTP Feature

1. Visit your login page
2. Click on the "OTP" tab
3. Enter your email address
4. Click "Send OTP"
5. Check your email for the code
6. Enter the 6-digit code
7. You should be redirected to the dashboard

---

## Customization Tips

- Replace `Admin Team` with your actual team/organization name
- Update the copyright year and organization name
- Adjust colors to match your brand (currently uses emerald/green theme)
- Add your logo by inserting an `<img>` tag in the header section

---

## Variables Available in Supabase Templates

- `{{ .Token }}` - The OTP code (6 digits)
- `{{ .ConfirmationURL }}` - Magic link for one-click login
- `{{ .SiteURL }}` - Your site URL from Supabase settings
- `{{ .Email }}` - The recipient's email address

