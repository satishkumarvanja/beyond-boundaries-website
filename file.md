# Project: Premium Overseas Education Consultancy Website

Act as a senior UI/UX designer, creative director and senior React.js frontend engineer.

Your task is to design and develop a premium, visually distinctive, conversion-focused website for an overseas education consultancy based in India, helping Indian students pursue higher education in countries such as the UK, Canada, Australia, the USA and Europe.

The website must look like it was designed by an experienced human product design team and developed by a professional frontend engineering team.

**Avoid the typical AI-generated website aesthetic.** Do not create a generic SaaS landing page, template-style layout or repetitive collection of rounded cards.

## 1. Design vision

Create a sophisticated international education brand with a strong visual identity.

Design inspiration:
- Premium international education brands.
- High-end editorial websites.
- Modern university websites.
- Contemporary digital agencies.
- Luxury travel and international lifestyle websites.

The experience should communicate:
- Trust
- Academic excellence
- Global opportunities
- Professional guidance
- Transparency
- Student success

### Visual direction

Use a refined colour palette:
- Deep navy: #10233F
- Warm off-white: #F7F6F2
- Pure white: #FFFFFF
- Muted gold: #C7A66A
- Charcoal: #252A32

Use gold sparingly for accents and important details.

Typography:
- Use an elegant editorial serif font for major headings, such as DM Serif Display or Playfair Display.
- Use a clean sans-serif font such as Inter or Manrope for body text and interface elements.
- Establish a clear typographic hierarchy.

Layout:
- Generous whitespace.
- Strong visual composition.
- Asymmetric editorial layouts where appropriate.
- Large, immersive photography.
- Precise alignment and consistent spacing.
- Subtle borders and restrained shadows.
- Sophisticated navigation and footer.

Avoid:
- Excessive gradients.
- Neon colours.
- Random floating elements.
- Excessive glassmorphism.
- Too many rounded cards.
- Generic AI illustrations.
- Unnecessary icons and decorative elements.
- Excessive animations that reduce usability.

## 2. Technology stack

Build the website using:

- React.js with Vite.
- JavaScript (ES6+).
- Tailwind CSS.
- Framer Motion for animation.
- GSAP with ScrollTrigger for advanced scroll-based animation.
- React Router for navigation.
- Supabase for backend services, database and enquiry storage.
- React Hook Form for forms.
- Zod for form validation.
- Lucide React for icons.
- EmailJS or a secure server-side email integration for enquiry notifications.
- Vercel for deployment.

Use reusable components, a clean folder structure and maintainable code.

Do not use Next.js or React Native. This project is a React.js website.

## 3. Homepage experience

### A. Navigation

Create a premium sticky navigation bar.

Include:
- Logo and consultancy name.
- Home.
- Study Destinations.
- Universities.
- Services.
- About Us.
- Contact.
- A prominent "Book a Free Consultation" CTA.

Navigation behaviour:
- Transparent over the hero initially.
- Transitions into a solid off-white or white background when scrolling.
- Smooth dropdown navigation for destinations.
- Mobile navigation with a refined full-screen or slide-out menu.

### B. Hero section

Create an impressive full-screen hero section.

Main headline:

"Your Global Education Journey Starts Here."

Supporting text:

"Discover the right university, the right course and the right opportunities to build your future abroad."

Primary CTA: Explore Destinations

Secondary CTA: Book a Consultation

Visual direction:
- Use a high-quality cinematic photograph of an international university campus or students walking through a university environment.
- Use a sophisticated image crop.
- Include subtle text reveal animation.
- Use restrained background movement or parallax.
- Add a small scroll indicator.
- Keep the headline highly readable.

The hero must feel premium and memorable.

### C. Trust and credibility section

Create a visually refined statistics section.

Use editable placeholder statistics rather than fabricated achievements.

Potential metrics:
- Students guided.
- University partners.
- Countries covered.
- Years of experience.

Display placeholders clearly in the code and content configuration until genuine figures are supplied.

### D. Study destinations

Create a visually engaging destination section featuring:

- United Kingdom
- Canada
- Australia
- United States
- Europe

Each destination should have:
- Large destination photography.
- Country name.
- Short introduction.
- Popular study options.
- Explore destination link.

Design this section using editorial image compositions rather than identical cards.

Interactions:
- Image zoom on hover.
- Subtle text movement.
- Scroll-triggered reveal.
- Smooth transitions between destination items.

### E. Why choose us

Create an elegant section explaining the consultancy's value.

Include:
- Personalised student counselling.
- Course and university selection.
- Application assistance.
- Documentation guidance.
- Pre-departure support.
- Continued student assistance.

Use a combination of typography, visual storytelling and subtle interactive elements.

Do not make unsupported claims or promise admission or visa approval.

### F. Our process

Present the student journey as a clear visual timeline:

1. Initial consultation.
2. Student profile assessment.
3. Course and university selection.
4. Application preparation.
5. Offer and admission support.
6. Visa guidance through appropriately authorised professionals.
7. Pre-departure preparation.

Use a scroll-linked progress indicator or animated timeline.

### G. University section

Create a professional university discovery section.

Show university logos and names only after they have been verified and permission to use their branding has been established.

Provide filters for:
- Country.
- Study level.
- Subject area.
- University.

Initially use sample data clearly labelled as demonstration content.

### H. Student stories

Create a testimonial section with a premium editorial layout.

Include:
- Student photograph placeholders.
- Name placeholders.
- Destination.
- Course.
- Genuine testimonial content placeholders.

Never invent student testimonials or success stories.

### I. Insights and resources

Create a modern editorial blog section.

Suggested topics:
- Study in the UK.
- Study in Canada.
- Scholarships for Indian students.
- University application guidance.
- Student visa preparation.
- Cost of studying abroad.
- International student life.

Use an elegant magazine-style layout.

### J. Final CTA

Create a visually strong closing section.

Headline:

"Your Future Has No Borders."

Supporting copy:

"Let's find the right opportunity for your next chapter."

CTA: Start Your Journey

### K. Footer

Include:
- Logo.
- Short company description.
- Navigation links.
- Destination links.
- Contact information placeholders.
- Social media links.
- Privacy policy.
- Terms and conditions.
- Disclaimer.

## 4. Scroll-based animations and interactions

This is a major requirement.

The website should have carefully choreographed scrolling interactions that make the experience engaging without compromising usability.

Use GSAP ScrollTrigger and Framer Motion.

Implement:

1. Hero headline staggered text reveal.
2. Hero image subtle parallax.
3. Section headings revealed as they enter the viewport.
4. Destination photography with controlled image scaling.
5. Horizontal scrolling destination gallery on desktop where appropriate.
6. Sticky process timeline with scroll progress.
7. Image and text reveal transitions.
8. Subtle number count-up animations for genuine statistics.
9. Smooth section transitions.
10. Elegant hover interactions for navigation and CTAs.

Animation principles:
- Use natural easing.
- Keep animations subtle and intentional.
- Avoid excessive motion.
- Respect prefers-reduced-motion.
- Ensure animations work on mobile.
- Do not hijack normal page scrolling.
- Prioritise performance and accessibility.

## 5. Responsive design

Develop mobile-first and ensure excellent experiences across:

- Mobile phones.
- Tablets.
- Laptops.
- Large desktop screens.

Mobile must not simply be a compressed desktop layout.

Rework layouts, image crops, typography and navigation appropriately.

## 6. Functional requirements

Build functional components for:

- Consultation booking form.
- Student enquiry form.
- WhatsApp contact CTA.
- Contact page.
- Destination pages.
- About page.
- Services page.
- University listing page.
- Blog listing and article pages.

The enquiry form should collect:
- Student name.
- Email.
- Phone number with country code.
- Preferred destination.
- Intended study level.
- Preferred intake.
- Message.

Use proper client-side validation.

Store enquiries in Supabase with appropriate security rules. Never expose service-role keys in frontend code.

Use environment variables for credentials.

## 7. SEO and performance

Implement:
- Semantic HTML.
- Proper heading hierarchy.
- Page-specific titles and meta descriptions.
- Open Graph metadata.
- Sitemap.
- Robots.txt.
- Descriptive image alt text.
- Lazy-loaded images.
- Responsive image sizes.
- Optimised fonts.
- Code splitting where appropriate.

Prioritise Core Web Vitals and fast page loading.

## 8. Code architecture

Use reusable components and separate data from presentation.

Suggested structure:

src/
  components/
    Navbar.jsx
    Footer.jsx
    Hero.jsx
    DestinationSection.jsx
    TrustSection.jsx
    ServicesSection.jsx
    ProcessTimeline.jsx
    Testimonials.jsx
    BlogSection.jsx
    CTASection.jsx
  pages/
    Home.jsx
    About.jsx
    Destinations.jsx
    DestinationDetail.jsx
    Services.jsx
    Universities.jsx
    Contact.jsx
    Blog.jsx
  data/
    destinations.js
    services.js
    universities.js
    testimonials.js
  hooks/
  lib/
    supabase.js
  styles/
  assets/
  App.jsx
  main.jsx

You may refine the structure if necessary.

## 9. Development approach

Do not generate the entire website as one generic block of code.

Work in stages:

Stage 1: Establish the visual identity, design system, typography and spacing.

Stage 2: Build the navigation and homepage hero.

Stage 3: Develop the complete homepage section by section.

Stage 4: Implement animations and scroll interactions.

Stage 5: Build destination, services, about and contact pages.

Stage 6: Integrate Supabase and enquiry forms.

Stage 7: Optimise responsiveness, accessibility, SEO and performance.

After each stage:
- Check the layout visually.
- Review spacing and typography.
- Fix inconsistencies.
- Test interactions.
- Remove unnecessary components.

## 10. Final quality standard

The final result should feel like a professionally commissioned website for an established international education consultancy.

It should be visually memorable, trustworthy, elegant and conversion-focused.

Every section should have a reason to exist.

Do not sacrifice usability for animation.

Do not fabricate company achievements, university partnerships, student testimonials or statistics.

Use clearly labelled placeholders wherever actual company information is unavailable.

Begin by creating the design system and homepage hero. Do not proceed with generic template styling. Make deliberate design decisions and maintain visual consistency throughout the project.