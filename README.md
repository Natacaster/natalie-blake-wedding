# Natalie + Blake's Wedding

A mobile-first cinematic wedding website with an animated sapphire envelope, silver monogram seal, original photography, parallax, scroll reveals, countdown and RSVP / physical invitation request preview.

## Preview
Open index.html in a browser, or run `python -m http.server 8000` here and visit http://localhost:8000. Internet is optional except for Google Fonts.

## Publish free on GitHub Pages
1. Create a public repository named `natalie-blake-wedding` at https://github.com/new.
2. Extract this ZIP and upload the **contents** of the folder to the repository root (including assets/).
3. Commit to main. Go to Settings > Pages > Build and deployment > Deploy from a branch > main > /(root) > Save.
4. Use the URL shown by GitHub, typically https://YOUR-USERNAME.github.io/natalie-blake-wedding/.

## Make the RSVP live (required before sending invitations)
The local preview form deliberately does not transmit or save responses. Create a free form at https://tally.so/ with fields for name, optional email, attendance (yes/no/not sure), physical invitation checkbox, mailing address (shown and required only if checkbox is selected), optional note. Publish the form. In script.js replace the empty `TALLY_FORM_URL` with the published https://tally.so/r/FORMID URL. The site will then replace the preview form with a button linking to the live private-response form. Test a submission and verify it in Tally. Keep responses private; never commit guest data or addresses to GitHub. Tally's conditional logic and form availability depend on its service. You may connect Tally to a private spreadsheet if desired.

## Finish before sharing
- Replace draft story text with your own if desired.
- Confirm schedule, registry and reception details in index.html. The precise address is intentionally omitted; share privately with guests.
- Countdown currently targets midnight Arizona time on April 2, 2027, not an unconfirmed ceremony hour.
- Music is intentionally omitted until you select an audio track you have permission to share. No autoplay.
- The Instagram reference could not be viewed, so the envelope sequence is an original interpretation.
- All 5 original supplied images are included; the public repository will expose them. Publish only if you are comfortable with that.
- Test on your phone and desktop before sharing.
