WHERE TO PUT YOUR REAL PHOTOS
==============================
Every photo/certificate on the site is currently a styled placeholder (a colored
box with an icon and a small caption telling you the expected filename). Add your
real files with these EXACT names and paths, and every placeholder will need no
further code changes — just point the <img> tag's src at the file, or ask Claude
to wire it up once the photos are uploaded.

images/doctor.jpg              -> Dr. Dhananjay Singh Patel's profile photo (used in Hero + About)

images/gallery/exterior-1.jpg  -> Clinic exterior / signage
images/gallery/exterior-2.jpg  -> Clinic exterior / signage (alt shot)
images/gallery/reception-1.jpg -> Reception area
images/gallery/waiting-1.jpg   -> Waiting area
images/gallery/treatment-1.jpg -> Treatment room
images/gallery/interior-1.jpg  -> Exercise / interior area
images/gallery/interior-2.jpg  -> Exercise / interior area (alt shot)
images/gallery/equipment-1.jpg      -> General equipment shot (Home preview)
images/gallery/equipment-ift.jpg    -> IFT machine
images/gallery/equipment-ultrasound.jpg -> Ultrasound therapy unit
images/gallery/equipment-tens.jpg   -> TENS unit
images/gallery/patients-1.jpg  -> Patient / therapy session (get consent before publishing)
images/gallery/patients-2.jpg  -> Patient / therapy session (get consent before publishing)
images/gallery/before-after-1.jpg -> Before/after case 1 (get consent before publishing)
images/gallery/before-after-2.jpg -> Before/after case 2 (get consent before publishing)

images/certificates/cert-bpt.jpg    -> BPT degree certificate
images/certificates/cert-mpt.jpg    -> MPT degree certificate
images/certificates/cert-miapl.jpg  -> MIAPL registration certificate
images/certificates/cert-other.jpg  -> Any additional certifications

NOTE ON PATIENT PHOTOS
Always get written consent before publishing any patient photo, before/after
image, or testimonial with a real name.

GOOGLE MAPS EMBED
The "Google Maps Embed Placeholder" boxes in contact.html and the footer should
be replaced with a real <iframe> embed. In Google Maps, search the clinic address,
click Share > Embed a map, and paste the provided <iframe> code in place of the
placeholder div.
