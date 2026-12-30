# Alder House | Kingston — Launch Kit Builder

**Hackathon concept demonstration only. Not official Patry marketing.**

A reusable marketing launch kit concept for the building at 2314 Princess Street, Kingston, based only on the supplied Project 3 source workbook.

## Start here
1. Read this README.
2. Open `brand/brand_guidelines.md` for the identity.
3. View `marketing/Alder_House_Marketing_Flyer.pdf` and the three social post PNGs.
4. Open `website/index.html` in a modern browser to explore the website.
5. Open `website/test_harness.html` and select **Run all 8 sample tests** to see validation outcomes.
6. Read `workflow/steps.md`, `workflow/ai_prompts.md` and `workflow/fact_check.md` to reuse the process.

## What's included
- `brand/`: original concept logo and brand guide.
- `marketing/`: one-page flyer, three social graphics and captions.
- `images/`: generated rooftop terrace concept illustration.
- `website/`: HTML, CSS, JavaScript, floor-plan list and local registration form demo.
- `workflow/`: reusable steps, AI prompts, fact-check notes, video script, GitHub upload guide and submission notes.
- `testing/`: test cases and expected outcomes for all eight fictional sign-ups.
- `data/`: verified building facts, floor-plan list and fictional test data for repeatable checks.

## Run the website
No package installation or server is required.
- Open `website/index.html` in a modern web browser.
- The interest form validates required name, email format and preferred home type.
- Repeated email addresses are flagged within the current page session.
- Open `website/test_harness.html` and click **Run all 8 sample tests** to see the supplied fictional test cases.

## Important limitations
This is a front-end demonstration only. It does not send submissions to a server, email inbox, CRM or leasing provider. It does not persist applicant data. Do not enter real personal information. The test data is fictional and supplied for the hackathon. Accessibility suitability is not confirmed by the source facts.

## AI and other tools
- ChatGPT (OpenAI): brand and copy ideation, prompt drafting, fact-check assistance and image generation.
- Python: project asset generation and data processing.
- Pillow: image/graphic handling.
- ReportLab: PDF flyer generation.
- HTML, CSS and JavaScript: website demo.
- DejaVu Serif and DejaVu Sans: local typography in generated graphics/PDF. Website typography uses system Georgia and Arial fonts.
- Rooftop terrace visual: generated with OpenAI image generation for this concept; not an actual building photo.
- No third-party stock photography is used in the rooftop illustration.

## Reuse with another building
Replace the facts in `data/verified_building_facts.json`, update `data/verified_floor_plan_list.csv`, then rerun the workflow in `workflow/steps.md`. Re-check every generated claim against the new source facts before publishing.
