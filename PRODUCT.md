# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: sponsors.** Companies and donors deciding whether to fund the team or donate materials. They want to know whether this is a serious program that will last or a one-off, and what their support turns into.
- **Seasonal: recruits.** UW students deciding whether to join. They matter most while applications are open, and the site leans toward them then. The rest of the year they are a secondary audience.
- Parents and the general public also read the site, but are not designed for first.

## Product Purpose

The public website of Washington Solar Car, the student solar car racing team at the University of Washington. It exists to win sponsorship and donations, recruit members when applications are open, and record what the team has built and raced. It succeeds when a sponsor finishes reading convinced the team is a credible, growing program worth backing.

## Positioning

A young team with real results. The team was founded in 2023 and took its first car, Sockeye, from design to the starting line in eleven months, less than half the usual two years. Its rookie season at FSGP 2025 earned Rookie of the Year. Sakura (2026) is the first car the team designed from the ground up. At ASC 2026 it finished as the #1 American team in the SOV class (4th in SOV overall), and it was the only American SOV team to complete the entire base route. The community that stepped up with a trailer and funding when the team needed them is part of the story.

## Operating Context

- Built with Next.js 16, React 19 and Tailwind 4, and deployed on Vercel. A separate lab branch deployment exists but is not linked from the site.
- Pages: Home, About, Cars, Team, Sponsors, Apply, Contact.
- Applying is per subteam (Mechanical, Electrical, Business) through Google Forms, collected on `/apply`.
- Donations go through Zeffy. The contact email is svtuw@uw.edu.

## Capabilities and Constraints

- The name is "Washington Solar Car", and it lives in `lib/site.ts`. There is no short form or initialism, and SVTUW / UW SVT are retired. The rename is in progress and has to stay reversible from that single constant.
- Every figure comes from `lib/data.ts`, which is the source of truth. Nothing is estimated or inferred. An unconfirmed value is left out, never filled with something plausible.
- The American-team claim always carries the SOV qualifier ("#1 American SOV team" or "top American team in the Single-Occupant Vehicle class").
- Don't mention Formula UW or other UW engineering teams.
- Car names are capitalized: Sakura (2026) and Sockeye (2025).
- Still undecided: recruiting timeline, sponsor tiers and benefits, faculty advisor, member and majors counts, and the sponsorship contact.

## Content and Claim Rules

Decided with the team during the 2026 redesign. Change only with leadership sign-off.

- **Result phrasing.** Lead with the top-American result, then the place: "the top American team in the SOV class and 4th overall." On Home the results headline is "The only American team in our class to finish the race." The results table may say "full base route"; elsewhere avoid "base route", which newcomers don't know.
- **Headlines.** Persuasive sections get a specific statement ("Every system, designed by students."); utility sections get a plain label ("Our partners", "Leadership", "About the race"). No stock phrases or clichés ("in good company", "more than a line on a résumé").
- **Confidential, never published:** solar cell efficiency, solar cell part numbers, drag area (CdA), and team telemetry or race-strategy data. Allowed: Samsung 45T battery cells, Maxeon as the cell brand, total solar power (1,540 W), motor power, and mass.
- **Left out on purpose:** the BMS "five minutes to spare" scrutineering story, the chassis crack, the "powered on the day before" anecdote, the toaster comparison, and mass with driver and ballast or ground clearance. Mass is published as one figure: 460 lb, without a driver.
- **Car history.** Sockeye (2025) is the first car the team raced. Sakura (2026) is the first it designed from the ground up. Don't call Sakura the team's first car.
- **Build claim.** "Every system, designed by students." Don't claim everything is built in house: the aeroshell, suspension parts and circuit boards are made by outside shops.
- **Donations.** Link to "our donation page" generically; don't name the payment provider in copy.
- **Race stops.** The 2026 stage points (Edwardsville, Carthage, Elk City) appear only as the stage-end locations on the route bar; no dates.

## Brand Commitments

- The logo files `main-logo-black.png` and `Main-logo-white.png` stay as they are.
- Real race photography leads the imagery: the ASC 2026 and Monument Valley shots in `public/gallery` and `public/images`.
- Voice: professional, plain and specific. Body copy is short declarative sentences built on verified facts; punch is rationed to a few headlines. "Sun into speed." is the one slogan: it appears as the home hero tagline and in the footer's full tagline ("Washington Solar Car turns sun into speed, and students into leaders.") and nowhere else.
- The team name leads. "Washington Solar Car" is the home page's h1, because the logo files and the email and social handles still carry the old name during the rename.
- The old SVTUW name may appear inside photographs (banners, shirts). It is never written in copy.

## Evidence on Hand

- Race results and car specs for Sakura (array, battery, drivetrain, aero, mass, performance) are in `lib/data.ts` and the questionnaire `wsc questionaire.txt`.
- Race photography is in `public/gallery`, and sponsor logos are in `public/sponsors`.
- Alumni employers (Blue Origin, Boeing, Tesla, Archer and others) come from the questionnaire.
- Not available, and never to be fabricated: member quotes, telemetry data, press coverage, budget, and sponsor tier dollar amounts.

## Product Principles

1. Prove it with real numbers. Every claim is a verified figure, and missing data means the element is left out.
2. Program, not one-off. Every page makes the case that the team will last and grow.
3. The race is the story. Photos of the car on real roads carry more than any graphic.
4. Results over drama. Credibility comes from verified results and plain statements of what the team does next, not from near-miss stories.
5. The program, not the current car. Copy about why the team exists and how it works stays true when the next car replaces Sakura; car-specific numbers live on the Cars page.
