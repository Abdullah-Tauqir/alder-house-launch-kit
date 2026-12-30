# Test Results — Fictional Sign-ups

Source: `Project 3 facts and test sign-ups.xlsx`, Test sign-ups tab. All records are fictional; addresses use example.com and cannot receive mail.

| Source row | Test | Expected handling |
|---:|---|---|
| 1 | Juniper Vale — valid email | Accept demo entry |
| 2 | Anselm Roy — valid email | Accept demo entry |
| 3 | Élodie Thibault-Marchetti — valid email | Accept demo entry |
| 4 | Tobias Wren — email blank | Reject and ask for email |
| 5 | Marisol Pike — malformed email | Reject and show valid-email guidance |
| 6 | Juniper Vale — same email as row 1 | Flag duplicate; do not create a second record |
| 7 | Hollis Grady — valid email, no phone | Accept; phone is optional |
| 8 | Odette Lindqvist — valid email, accessibility question | Accept as an inquiry, but do not claim any home is wheelchair suitable without verified accessibility information |

## How to demonstrate
1. Open `website/test_harness.html` in a browser.
2. Select **Run all 8 sample tests**.
3. Confirm the report shows 5 accepted, 2 rejected for email validation, and 1 duplicate flagged.
4. Open `website/index.html` and test a valid entry, blank required fields, invalid email, and a repeated email in the same page session.

## Scope and limitation
The website is a front-end prototype. It validates locally in the current browser page session only. It does not connect to a CRM, email service or server, and it does not persist applicant records. The sample-data harness reproduces the supplied test cases without storing or transmitting them.
