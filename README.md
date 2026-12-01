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


Room-by-room rewire planner: add/edit/remove up to 40 rooms with separate socket, lighting, switch, TV, phone and network counts, electric floor-heating dimensions and chased/surface-trunking method. Rooms persist in project links and appear in quotation/PDF/email scope. Room works are unpriced pending the revised matrix, and are explicitly excluded from the priced items total. Existing fitting and board prices are unchanged.

Room installation pricing, 1 December 2026: single and double sockets £70 each including 3 m chase; pendant and wall light points £60; switch locations £60 including 1.8 m chase. Surface trunking applies a 30% reduction only to that room's socket/light/switch installation subtotal. TV, phone, network and electric floor heating remain separately quoted. Fuseboard, other cart items, project routing, travel and agreed extras are outside the room discount. Adjust the central rewireRates object in rewire.js for future revisions. These rates supersede the earlier unpriced room-planner note. The original ElecTrix spreadsheet is unchanged.

TV point update: £80 per point including 3 m chase, returning to an amplifier; included in the 30% room surface-trunking reduction. Network returns to hub/router; phone runs from master point; both remain unpriced. Rate held in rewireRates.tv and chase allowance in rewireRates.tvChase.

Electric floor heating: £240 for the first m² per system plus £55 for each further m²; fractional additional area charged proportionately, minimum first-m² charge applies to each system. Choose 150 or 200 W/m²; systems limited to 4000 W, filling each system before adding another. Every system adds its own first-area charge and 3 m chase. Includes stated 20 A supply to skirting, probe and thermostat installation. Heating stays outside surface-trunking reduction. Older room links default to 150 W/m². Network and phone remain separately quoted. Original ElecTrix workbook unchanged.

Commercial subscription calculator: initial check £150 first circuit + £20 each additional circuit, package rounded upwards to £50. Annual 3- or 5-year plan divides rounded package by years and rounds up to £5; construction annual tariff is 3 times rounded package with three-monthly attendance (not three visits per year). For 20 circuits: initial £550; three-year £185/year; five-year £110/year; construction £1650/year. Three/five-year plans include annual interim quarter-installation circuit tests and ongoing records. Intervals/coverage subject to site assessment; quarter tests do not claim a new whole-installation EICR. Initial-check payment/subscription start arrangements are agreed in written offer, not automatically added or charged online. Enquiry uses mailto; no automatic subscription billing.

Commercial fire selector: 2-zone equipment £480 + fitting £250 with 100 m cable; 4-zone £800 + £250 with 200 m; 8-zone £1200 + £250 with 300 m. Panel packages include batteries and sounders, quantities confirmed in specification. Additional sounders/call points/optical smoke/70°C heat/90°C heat £85 each. MasterZone Intelligent panel remains price on enquiry, only extra-device subtotal shown until priced. All configurations feed an enquiry email, not a confirmed booking.

Rewire spotlight/circuit recommendation update: spotlights £65 fitted each, included in the room surface-trunking reduction. Preliminary socket circuit allowance ceil(single+double outlets / 10); lighting allowance max(ceil(lit rooms / 3), ceil(spotlights / 20)); add calculated heating systems and always reserve 3 ways for EV/solar/future. Minimum package 4 ways; above 21 ways requires larger/additional board quote. Recommendation is not automatically charged; View suggested fuseboard opens its package, Add to project includes its price. Quote/PDF/email include the allowance and warning if selected board is smaller. Other dedicated appliances/circuit design confirmed at survey. Legacy rooms without spotlights remain valid and normalize to zero.

Work area follows saved room names, unique case-insensitively and comma-separated. One room uses its name alone. Room changes/removals update scope; no-room projects retain the regular area selector. Shared project validation accepts only the exact derived location summary or existing area values. Quote/PDF/email derive location scope directly from saved rooms.
