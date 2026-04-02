# Mobio Search

## Current State
New project with empty Motoko backend and no frontend pages.

## Requested Changes (Diff)

### Add
- Homepage with Mobio Search branding, hero section, IMEI search bar + phone brand dropdown, How It Works section, and feature highlights
- Track Phone page: IMEI input + brand selector, submit triggers search, results card showing device status (switched off / online), last seen info, and whether IMEI is in the lost/stolen database
- Report Lost Phone page: form with IMEI, brand, contact name, contact email, report details, date submitted; stores entry in backend
- About page: description of the service
- Navigation bar: Home, Track Phone, Report Lost Phone, About
- Footer with links
- Motoko backend:
  - `reportLostPhone(imei, brand, contactName, contactEmail, details)` -> stores record with timestamp and status
  - `searchIMEI(imei)` -> returns matching report if IMEI is in the lost/stolen database
  - `getAllReports()` -> returns all reported phones (admin view)
  - `updateReportStatus(imei, newStatus)` -> update status of a report
- Comprehensive phone brand list (50+ brands)
- Dark blue (#06142A / #0A2342) and white color scheme with teal (#1AA6A6) accents
- Status indicators: green pill for online, orange/red for switched off, gray for unknown

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Generate Motoko backend with lost phone report storage, IMEI search, and report management
2. Build React frontend with 4 pages (Home, Track Phone, Report Lost Phone, About)
3. Wire IMEI search to backend `searchIMEI` call
4. Wire report form to backend `reportLostPhone` call
5. Implement brand dropdown with 50+ brands, searchable
6. Style with dark navy + white + teal design system matching the design preview
