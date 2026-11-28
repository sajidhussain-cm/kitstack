---
title: "Runway Gen-4 Tutorial: Your First AI B-Roll, Step by Step"
slug: "runway-gen-4-tutorial"
category: "tutorials"
categoryLabel: "Tutorial"
chip: "tut"
excerpt: "From a blank prompt to a usable 10-second clip: the settings, prompt structure and fixes that make AI B-roll safe to use in a real edit."
author: "Sajid Hussain"
authorRole: "Founder & Editor"
initials: "SH"
avatarColor: "#2563eb"
date: "2026-11-20"
displayDate: "Nov 20, 2026"
readTime: "13 min read"
image: "/img/gear-flatlay.jpg"
imageAlt: "Camera gear flat-lay on a desk"
affiliate: true
tall: 2
---
## What AI B-Roll Actually Is — and Why Creators Use It

B-roll is the cutaway footage that covers a voiceover, hides a jump cut, or sets a scene. A talking-head video about morning routines needs the coffee pouring, the notebook opening, the street outside the window. Shooting all of that yourself takes half a day. Stock libraries help, but the perfect shot — your product, your city, your exact lighting — rarely exists.

That gap is where Runway Gen-4 earns its place. You describe a shot, or upload a still photo and describe how it should move, and Gen-4 generates a short video clip, usually 5 or 10 seconds long. Used well, nobody watching the finished edit pauses to ask where the cutaway came from. Used badly, it produces the warped, dreamlike footage that makes viewers distrust everything else on screen.

This tutorial walks through a workflow built for real client work: choosing the right generation mode, writing prompts that survive contact with reality, picking usable takes, fixing the common failures, and grading the result so it sits naturally inside a real edit. No hype, no gallery of cherry-picked demos — just the process, including the parts where Gen-4 falls short and a camera wins.

## What Gen-4 Is Good At — and Bad At

Before spending a single credit, it helps to know where the model is strong. Gen-4 handles **motion and atmosphere** far better than it handles **people doing specific things**.

It is genuinely good at:

- Landscapes, cityscapes, and establishing shots with slow camera movement
- Product-style shots of simple objects on clean surfaces
- Weather, water, smoke, fire, and other fluid, forgiving subjects
- Abstract backgrounds, textures, and looping ambient clips
- Animating a still photograph you already own into a subtle moving shot

It struggles with:

- Hands doing anything precise — typing, writing, holding small objects
- Readable text, logos, labels, and screens
- Faces in close-up, especially speaking faces with lip movement
- Two or more people interacting in a specific, choreographed way
- Consistent characters or products across multiple separate generations

> The working rule: if the shot would still make sense with the subject slightly out of focus or in wide shot, Gen-4 can probably do it. If the shot depends on a detail the viewer will stare at, shoot it for real.

That single rule will save you more credits than any prompt trick in this guide.

## What You Need Before You Start

You need a Runway account, a browser, and footage or a script to cut the B-roll into. Generation happens on Runway's servers, so your computer's power does not matter — a modest laptop is fine.

Pricing, checked Nov 2026, works on credits. One second of Gen-4 video costs credits, and a 10-second generation costs roughly ten times a 1-second test would suggest, so failed generations add up fast. As of the check for this guide:

| Plan | Monthly price (checked Nov 2026) | Best for |
|---|---|---|
| Free | $0, limited trial credits | Testing the interface only |
| Standard | Around $12–15/month billed yearly | Occasional creators, a few clips a week |
| Pro | Around $28–35/month billed yearly | Regular client work and higher credit needs |
| Unlimited / Max tiers | Higher, varies by region | Heavy daily generation |

Treat those numbers as a snapshot, not a promise — Runway adjusts plans and credit rates, so confirm on the pricing page before a client quote depends on it. The practical point stands regardless of tier: **budget for three to four generations per usable clip**. Anyone who tells you their first prompt is always the keeper is not doing client work.

You will also want:

- A still image you have the rights to, if you plan to use image-to-video
- Your timeline's resolution and frame rate written down, so exports match
- A folder system for takes — you will generate more files than you expect

## Step 1: Choose Image-to-Video or Text-to-Video

Gen-4 gives you two doors into the same room, and picking the right one is the highest-leverage decision in the whole process.

**Text-to-video** means you describe everything and the model invents the frame. Use it for generic, atmospheric shots: a rainy street, steam over a coffee cup, clouds over a coastline. You give up control over exact composition in exchange for speed.

**Image-to-video** means you upload a starting frame — a photo you shot, a licensed stock photo, or a frame from your own footage — and describe only the motion. Use it whenever the subject must be *specific*: a real product, a real location, a frame that must match the rest of your video. The starting image locks in composition, colours, and the product's actual appearance, which removes most of the model's worst guessing.

For client-safe B-roll, image-to-video is the default. A client will forgive slightly soft motion. They will not forgive a generated version of their product with the wrong shape, wrong colour, and a melted logo.

## Step 2: Write the Prompt Using a Four-Part Structure

Vague prompts produce vague, wandering footage. The structure that consistently works has four parts, in this order:

1. **Subject** — what is in the frame, described plainly
2. **Camera move** — one move only: slow push-in, static, gentle pan, tracking shot
3. **Lighting** — time of day, direction, quality of light
4. **Mood and style** — cinematic, documentary, bright commercial, muted

Notice what is missing: a list of actions. One subject doing one simple thing beats three subjects doing three things. Every extra action you request multiplies the chance of a warped result.

Here is a weak prompt and the same idea rebuilt:

- Weak: "A busy creative studio with people working and lots going on, dynamic and exciting"
- Strong: "A wooden desk with an open notebook and a ceramic coffee cup, steam rising slowly. Camera: very slow push-in. Lighting: soft morning window light from the left. Mood: calm, cinematic, shallow depth of field."

And a second example, for an establishing shot:

- "A small coastal town at golden hour, fishing boats resting in a harbour. Camera: slow aerial drift forward. Lighting: warm low sun, long shadows. Mood: peaceful documentary travel footage."

Two habits matter here. First, **name one camera move and stop** — asking for a pan *and* a zoom *and* a tilt produces a queasy, drifting shot. Second, describe the end state you want to *see*, not the story behind it. The model renders surfaces and motion, not intentions.

## Step 3: Set Camera Controls, Duration, and Aspect Ratio

After the prompt, Gen-4 exposes camera-control settings that let you nudge direction and intensity of movement — horizontal and vertical pan, tilt, zoom, and roll, depending on the mode you are in. Keep these values **low**. Beginners crank them up expecting a dramatic shot and get a distorted one. A small push-in value with a prompt that already asks for a slow push-in is usually enough; the controls should reinforce the prompt, never fight it.

Then set duration and format before you generate, because re-generating at a different size costs the same credits again:

| Use case | Duration | Aspect ratio | Notes |
|---|---|---|---|
| YouTube Shorts / Reels / TikTok B-roll | 5–10 seconds | 9:16 vertical | Generate vertical natively; do not crop a wide clip |
| Standard YouTube or client video | 5–10 seconds | 16:9 widescreen | Match your timeline resolution on export |
| Website hero or background loop | 10 seconds | 16:9 or wider crop later | Choose subjects that loop calmly, like water or clouds |
| Square social post | 5 seconds | 1:1 | Rarely worth it; crop from 16:9 instead |

A practical tip on duration: generate **10 seconds even if you only need 3**. The first and last half-second of a generation are often the least stable. A longer take gives you a clean middle section to cut from, plus handles for transitions.

## Step 4: Generate Takes and Pick Ruthlessly

Generate, then watch each take at full size, not as a thumbnail. Thumbnails hide exactly the flaws your viewers will catch on a television or a paused frame. You are checking four things:

1. **Stability** — do straight lines, edges, and backgrounds hold still or do they breathe and warp?
2. **Subject integrity** — does the main subject keep its shape for the whole clip?
3. **Motion logic** — does anything move backwards, melt, or change direction for no reason?
4. **Cut points** — is there a clean 2–4 second window with none of the above problems?

Expect a keeper rate of roughly one in three or four for ambitious prompts, and better for simple ones. If a take is 90 percent right, do not re-roll the whole thing hoping for 100 — check whether the flawed moment falls outside the window you actually need. Editors have always cut around imperfections; generated footage is no different.

Keep a simple naming habit, such as `project_shot_take#`, and delete failures early. A downloads folder with forty unnamed clips is where good takes go to be lost.

## Common Failures and How to Fix Them

### Warped Hands and Fingers

The classic failure. Fingers multiply, bend wrongly, or fuse with objects. Fixes, in order of reliability: reframe the shot so hands are out of frame or in wide shot, have hands hold nothing, or animate a still photo where the hands were already correct and only the camera moves. If the client deliverable *is* a close-up of hands using a product, that is a shoot-it-for-real shot.

### Garbled Text and Logos

Gen-4 cannot be trusted with words. Book covers, shop signs, packaging, and screens will come out as plausible-looking nonsense lettering. Fix it by choosing angles without visible text, keeping signage blurred in the background, or adding real text and logos yourself in your editor as an overlay on a clean generated surface.

### Uncanny Faces

Faces in medium and close shots drift — expressions slide, eyes wander, skin looks waxen. Keep generated people distant, turned away, silhouetted, or in soft focus, and use real footage for anyone the audience is meant to connect with. This is also an honesty point for client work: do not generate a fake testimonial face, ever.

### Morphing Objects and Backgrounds

Objects quietly change shape mid-clip and background details rearrange themselves. Shorter cuts hide most of it. So does motion: a moving camera draws the eye and covers small background shifts, while a locked-off shot exposes every wobble. If morphing persists, simplify the scene — fewer objects, plainer background.

### The Dreamy, Over-Smooth Look

Everything is slightly too perfect and slightly too slow. This is a grading and editing problem as much as a generation one, and the next section covers it.

## Step 5: Export and Upscale

Export the best take at the highest resolution the plan allows, in the aspect ratio you generated. If your timeline is 4K and the generation is lower resolution, you have three honest options:

- Use Runway's upscale option, where available on your plan, and inspect the result — upscaling sharpens edges but can also sharpen artefacts
- Use the clip at a smaller size in the frame, such as inside a picture-in-picture or split-screen layout
- Accept a slightly soft cutaway — brief B-roll at a few seconds long tolerates softness far better than a hero shot does

Download and archive the original generation alongside the upscaled version. If a client later asks for a change, you will be glad the source take still exists.

## Step 6: Cut It Into a Real Edit So It Belongs

Raw generated footage dropped into a timeline of camera footage sticks out immediately. Four finishing steps close most of the gap:

1. **Cut short.** Two to four seconds per clip is the sweet spot for B-roll. Artefacts need time to be noticed; do not give them time.
2. **Match the grade.** Generated clips tend to arrive contrasty and saturated. Pull saturation down slightly, match black and white points to your camera footage, and apply the same LUT or correction you use on the rest of the timeline — one consistent finish over everything.
3. **Add grain or texture.** A whisper of film grain or noise, matched to your main footage, unifies the image and hides the over-smooth generated surface better than any other single trick.
4. **Let sound do the work.** Real recorded ambience — room tone, street noise, a genuine coffee pour — laid under a generated visual sells the shot. Viewers believe their ears.

Cut on movement where you can, keep the generated clip under a voiceover rather than in silence, and never open or close a client video with your weakest material. The first and last shots should be the ones you trust most, generated or not.

## Honest Limits: When to Put the Prompt Down and Pick Up a Camera

Gen-4 is a tool for specific gaps in an edit, not a replacement for production. Shoot for real when:

- The shot features a named person, a testimonial, or anyone whose likeness matters
- A product must be shown accurately, in use, at close range
- The scene is the point of the video rather than decoration around it
- You need the same setup from multiple angles or across multiple days
- A client's brand, legal, or disclosure rules restrict generated imagery

That last point deserves emphasis for freelancers: **ask the client**. Some brands welcome AI B-roll for backgrounds and establishing shots and prohibit it for product representation. Get the answer in writing before the edit, not after delivery, and disclose generated footage where the platform or the client's policy requires it.

Budget honestly, too. Between failed takes, generation time, and the grading work to blend clips in, a generated cutaway is not free or instant — it is simply cheaper and faster than a half-day reshoot for a three-second shot. Priced and planned that way, Gen-4 is a genuinely useful part of a working creator's toolkit: it fills the gaps, covers the edits, and buys back shooting time for the footage that only a camera can get.
