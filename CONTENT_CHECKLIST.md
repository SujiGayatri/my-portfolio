# Remaining content and setup

- The n8n showcase currently has a repository link.
- Confirm Suji’s preferred public location, then set `profile.location`. The internship location does not establish a home location.
- Vite loads .env.local automatically. .env.example is a reference file. For contact delivery, copy `.env.example` to `.env.local` and enter the EmailJS service ID, template ID and public key. In EmailJS, connect Gmail as the email service. Set the template recipient to your Gmail address, keep the connected service as the sender, and set Reply-To to {{from_email}}. Use {{from_name}} and {{message}} in the template body. Restart Vite after saving .env.local, then submit a test and confirm it arrives in Gmail.
- Optional additions include individual coding counts, certificate images and verification links, and final social-sharing artwork.


