# Momentum and Origin: Phase 3 Requirements

Status: captured for later. Not part of the glossary build.

This document preserves the learning problem behind the project so the data model can absorb it later without a rewrite.

## 1. The problem

A dancer trained outside African dance traditions can copy the shape of an Amapiano move and still get it wrong, because the shape does not say where the movement is driven from. Two examples:

- A step can look like it starts in the hips but is actually driven by a heel push and a knee rebound.
- A step can look like a shoulder move but is timed around the log drum, not on the kick.

The glossary answers "what is this called and what does it mean". This phase answers "where does the momentum come from and where did the movement come from".

## 2. Definitions

- Momentum profile: the engine of the move. Which body part initiates, what kind of force is used, how weight transfers, and how the movement relates to the pulse.
- Body origin: the anatomical starting point and path of the momentum.
- Cultural origin: the scene, region, era, people, song, or challenge that produced or popularized the move, including disputed claims and common misattributions.
- Bridge: a comparison to a movement vocabulary the learner already knows, written by a practitioner and labeled as a proposed analogy.

## 3. Proposed term fields

```yaml
movement:
  starts: heel            # heel | ball | toe | ankle | knee | pelvis | ribcage | shoulder | elbow | wrist | head
  drive: rebound          # push | pull | drop | rebound | swing | twist | bounce | glide | stomp | ripple | isolation | hold
  weight: grounded        # grounded | lifted | traveling | in place
  path: heel to hip       # short free text, ordered
  pulse: around-log-drum  # on-log-drum | around-log-drum | offbeat | half-time | double-time | free
  note: One or two sentences on the engine.

origin:
  era: "2019"
  region: Gauteng
  scene: Pretoria
  lineage: [older dance, related step]
  credit: ["@creator", "song or challenge"]
  certainty: documented   # documented | disputed | unknown
  note: One or two sentences, including common misattributions.

bridges:
  - tradition: Indian classical
    note: Proposed analogy. Label it as proposed and attribute the author.
```

## 4. Proposed clip fields

```yaml
clips:
  - start: 3
    end: 9
    term: pouncing-cat
    focus: footwork
    starts: heel
    drive: rebound
    note: The shoulders arrive after the foot lands.
```

Clip-level fields are optional overrides. The term-level profile is the summary; clips show variations.

## 5. Controlled vocabulary

Descriptive, not universal truth. The curator picks the closest term and explains the exception in `note`.

- Starts: heel, ball, toe, ankle, knee, pelvis, ribcage, shoulder, elbow, wrist, head.
- Drive: push, pull, drop, rebound, swing, twist, bounce, glide, stomp, ripple, isolation, hold.
- Weight: grounded, lifted, traveling, in place.
- Pulse: on-log-drum, around-log-drum, offbeat, half-time, double-time, free.
- Certainty: documented, disputed, unknown.

## 6. UX

- Term page gains an "Engine" block: a simple body map that highlights the start point, the path, and the pulse row against the log drum.
- Term page gains an "Origin" block: era, region, scene, lineage, credits, and a certainty badge.
- "Bridges" appears only when a practitioner has written one. It is clearly labeled as a proposed analogy, not a fact.
- Clip chips gain `starts` and `drive` labels so a learner can compare variations across creators.
- Filters: start point, drive, pulse, region, certainty.

## 7. Curation method

- Every profile cites at least one clip and one public source.
- A profile can be marked `unknown` rather than guessed.
- Disputed origin claims stay visible with both versions and sources.
- Bridges are opt-in and attributed. Do not invent cross-tradition equivalences.
- A reviewer with dance training checks momentum profiles before `documented`.

## 8. Example leads, not conclusions

- Pouncing Cat: sources describe the shoulders as the driver, with feet pouncing side to side and fists folded like paws. Proposed starts: ball or heel with a shoulder-led rebound. Verify from clips.
- Bacardi (Bacardi ya Pitori): sources describe isolated lower-body movement and a back-to-camera stance. Proposed starts: pelvis, grounded weight, around-log-drum pulse. Verify from clips.
- Bhenga: a Gqom dance from Durban, not Amapiano. Useful as a context entry and a reminder that origin claims need checking.

## 9. Out of scope for Phase 3

- Automatic pose estimation or momentum detection.
- Universal claims about "correct" technique.
- Comparisons that no practitioner has reviewed.
- Storing or rehosting video. Profiles still reference embedded TikTok clips.

## 10. Open questions

- Who reviews momentum profiles, and what qualifies them?
- Should bridges be private notes first, then published after review?
- How do we show uncertainty without making the page feel unreliable?
- Does the body map need illustration, or is a labeled list enough for the first release?
