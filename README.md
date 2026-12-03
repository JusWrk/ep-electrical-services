# Juswrk Electrical Services

A static, white-and-teal installation selector with large service buttons, multiple shared cable-route sections, live price breakdowns, printable quotations and matching fuseboard adverts for 4–21 ways.

## Publish on GitHub Pages

Upload the contents of the ZIP to the root of the `ep-electrical-services` repository. In Settings → Pages choose main / (root). The intended GitHub Pages address is https://juswrk.github.io/ep-electrical-services/.

Use an HTTP server to preview locally. JavaScript modules require HTTP rather than opening index.html directly from the filesystem. No package installation or build is required.

## Pricing

Rates are in `data.js`, extracted from ElecTrix(2).ods. Board totals include the £20-per-circuit allowance for testing and certification. Fitting quantities multiply fitting rates. Each route section's length multiplies its installation rate once. Cable count affects the reported cable quantity only. Travel is charged once. Cable materials are initially included in job pricing, as a visible test assumption. The optional separate materials field adds a flat agreed allowance. Additional testing, other work and VAT initially add zero and can be edited.

Fresh visits start with an empty project in Ellesmere Port and a total of £0. Replace existing appears first and is selected by default. New-position sockets use the matrix's per-fitting allowance plus the shared routing cost. Cable supply and CCTV are enquiry-only until rates are supplied. The selector records the work area and estimates price; it does not choose cable sizes or establish circuit suitability.

## Share and quote

Copy project link captures the complete estimate in the URL fragment and can be pasted into Facebook or messages. The recipient can edit it. Customer name and reference entered in the quotation are not included in that share link. Facebook uses the general brochure preview. Old #fuseboards/12 links also remain supported.

View quotation opens an itemised estimate with a print/save-PDF button. WebNest footer links on both views point to https://juswrk.github.io/WebNestStudios/.

The small hexagonal W is a provisional WebNest footer mark.

Service overview images are individual JPG files selected by servicePhotos in app.js. Route controls display a combined installation price without metre rates. Quotations list each route method as a percentage of the combined measured route, grouped by method and rounded to total 100%, as included work, with routing cost included in the overall project total. Rates used for the calculation remain in data.js.

Every fitting has its own JPG file, assets/item-02.jpg through assets/item-36.jpg. Product variants use shared illustrative photography initially, stored as independent files so each can be replaced individually. The product IDs and labels are in data.js. Cable supply and CCTV have separate JPG files.

Start over and the WebNest Studios link sit at the right-hand side of the logo header. Start over resets the entire project. A full-width splash photograph beneath the header reuses the Juswrk homepage project image with a teal overlay.

Branding uses the refreshed teal circuit-J Juswrk logo and “Getting you connected” tagline, without an establishment year.

The splash now uses the supplied montage of actual Juswrk installations. All fuseboard totals include an additional £20 per protected circuit for testing and certification.

Quotations have separate Save PDF and Print controls. Share PDF / Gmail uses the device share sheet when supported; otherwise it downloads the PDF and opens a draft addressed to 4siteonline@gmail.com. The user must attach the PDF and send the email. No email is sent automatically. PDF generation uses bundled pdf-lib (MIT) without a CDN.

Accept quotation requires a customer name and valid email address, then prepares an email to 4siteonline@gmail.com containing the selected work, total and share link. The customer is added in CC so both parties receive the acceptance message. PDF attachments must be added manually in Gmail. The customer must send the email; opening a draft is not recorded as an acceptance or booking.

Lighting is organised into Wall, Ceiling, Security (with PIR) and Flood (without PIR). Fans is a separate service. Existing fitting prices are unchanged. Decorative wall lights are customer-supplied only, at £15 installation per fitting plus any cable routing. The smart switching add-on stays available under Lighting controls.

Fuseboard choices now extend to 21 ways, using the existing matrix totals including testing and certification. All 18 sizes have a matching JPG advert.

Fresh visits start with an empty project at £0; explicit shared project links restore their selected work. Pick your requirement now includes single and double socket fronts. Automation is available as its own service and as an optional £40 add-on per named lighting group; repeated fittings in the same named group do not add the automation charge again. Requested switch type and switch locations are recorded with the lighting group; switching prices await confirmation and are excluded from the estimate.

The top header shows a teal phone icon next to the clickable phone number. WebNest credit remains in the footer and quotations.

The cable route builder is hidden while Fuseboards is selected. Other services retain routing, and route sections already added to a mixed project are preserved.

Job details: reference, house number/name and postcode are included in project links, quotation, print/PDF and acceptance email. Name, phone and email are entered in the quotation acceptance form and are not stored in project links. Acceptance requires contact details and a job address; the customer still sends the prepared email.

Banner updated to the supplied electric-work-by-juswrk montage. Full 4:1 photo strip with teal copy below keeps all project photos visible on desktop and mobile.

Fresh visits and Start over open the Fuseboards selector at 12 ways, with an empty £0 project until an item is added. Shared project links retain their selected services. Pale green interface fills changed to white; teal selection outlines and primary buttons retained.

29 Nov: agreed additional works description and amount replace VAT/testing controls. VAT is no longer added. Legacy testing amounts migrate into agreed works when a shared project opens. Lighting and showers use a single selected image with power/rating dropdown. Quotations group matching sockets by supply and installation mode and show mini pictures on screen, print and PDF (up to 40, then a count). House rewire tab is a scope builder across existing services; final completeness and pricing require survey. No cabling rates changed.

Quotation screen, PDF, print and acceptance email now share explicit blocks generated directly from project data, including every added item and routing. Route-only projects show an explicit no-products-added message. Portrait introduction background changed to white, with teal text/logo.

Header call-out classifier: urgent phone attendance, non-emergency faults, preferred date/time or flexible availability. Enquiries prepare an email for the customer to send; no auto-send, appointment or fixed charges implied. Emergency option offers direct phone contact.

Acceptance now captures optional requested work date, access start/end and access notes. Dates/times are included in the acceptance email, PDF and printed quotation. Overnight windows are labelled as ending next day. Requested attendance needs confirmation.

Header includes a WhatsApp chat link beside 07799 123 067, opening wa.me/447799123067 without automatically sending a message. Red call-out button opens all four attendance options.

1 Dec: header number now has one WhatsApp icon in place of the telephone handset. Clicking the icon or number opens the same WhatsApp chat. Duplicate standalone WhatsApp icon removed. Call-out phone links retained.

1 Dec: teal quote progress dial (10 start, 20 with items, +20 per positive route up to three/cap80; 90 on viewing current scope; 100 when valid agreement email prepared). Project/contact/access changes invalidate milestones. New How we work, Commercial and Landlords pages; official guidance links included. Agreement wording clarifies commencement review, stock/material orders and agreed price adjustments.
