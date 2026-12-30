# Alder House | Kingston — Launch Kit Builder

**Hackathon concept demonstration only. Not official Patry marketing.**

A reusable marketing launch kit concept for the building at 2314 Princess Street, Kingston, based only on the supplied Project 3 source materials.

## Start here

1. Read this README.
2. Open `brand_guidelines.md` for the concept identity.
3. View `Alder_House_Marketing_Flyer.pdf` and `Social_Post_1.png`, `Social_Post_2.png`, and `Social_Post_3.png`.
4. Open `index.html` in a modern browser to explore the website.
5. Open `test_harness.html` and select **Run all 8 sample tests** to see the validation outcomes.
6. Read `steps.md`, `ai_prompts.md`, and `fact_check.md` to reuse the workflow.

## Repository contents

All files are currently stored in the repository root.

- `index.html`, `style.css`, `script.js`: local website demonstration.
- `test_harness.html`, `test_harness.js`: separate test interface for the eight fictional sample sign-ups.
- `Alder_House_Marketing_Flyer.pdf`: one-page marketing flyer.
- `Social_Post_1.png`, `Social_Post_2.png`, `Social_Post_3.png`: social graphics.
- `social_captions.md`: matching social captions.
- `brand_logo.png`, `brand_guidelines.md`: concept logo and brand guide.
- `rooftop_terrace_illustration.jpg`, `image_source.md`: generated concept illustration and source disclosure.
- `verified_building_facts.json`, `verified_floor_plan_list.csv`: structured source facts and floor-plan list.
- `fictional_test_signups.json`, `test_results.csv`, `test_results.md`: fictional test data and test outcomes.
- `steps.md`, `ai_prompts.md`, `fact_check.md`: reusable workflow, prompts, and fact-check notes.
- `run_instructions.txt`, `video_demo_script.md`, `github_upload_guide.md`, `submission_form_notes.md`: handoff and submission support documents.
- `website_demo.html`: additional supplied website demo file.

## Run the website

No package installation or server is required.

1. Download or clone this repository.
2. Open `index.html` in a current Chrome, Edge, Firefox, or Safari browser.
3. Scroll to **Register your interest** and use fictional details only.
4. Try a blank required field, an invalid email address, and submitting the same email twice during one page session.
5. Open `test_harness.html` and click **Run all 8 sample tests** to review the supplied fictional test cases.

## Important limitations

This is a front-end demonstration only. It does not send submissions to a server, email inbox, CRM, or leasing provider. It does not persist applicant data. Do not enter real personal information. The test data is fictional and supplied for the hackathon. Rents have not yet been set. Accessibility suitability is not confirmed by the supplied source facts.

## AI and other tools

- ChatGPT (OpenAI): brand and copy ideation, prompt drafting, fact-check assistance, and image generation.
- Python: project asset generation and data processing.
- Pillow: image and graphic handling.
- ReportLab: PDF flyer generation.
- HTML, CSS, and JavaScript: website demonstration.
- DejaVu Serif and DejaVu Sans: local typography in generated graphics and PDF. Website typography uses system Georgia and Arial fonts.
- Rooftop terrace visual: generated with OpenAI image generation for this concept; it is not an actual building photo.
- No third-party stock photography is used in the rooftop illustration.

## Reuse with another building

Replace the facts in `verified_building_facts.json`, update `verified_floor_plan_list.csv`, and rerun the workflow described in `steps.md`. Re-check every generated claim against the new source facts before publishing.
