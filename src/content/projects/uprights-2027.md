---
title: 2027 uprights
summary: I ran most of the simulation on our new front and rear knuckles, using linear runs to find the worst load cases and nonlinear runs to check the bolted joints, and helped redesign both along the way.
team: UCD Formula Student
year: '2027'
role: Simulation, and helping with the redesign
tools:
  - Ansys Mechanical
  - OptimumK
  - Onshape
stage: Manufacture
cover: /projects/uprights-2027/new-front-view.png
coverAlt: Front view of the final 2027 front knuckle in Onshape, with the bolt-on brackets shown see-through
metrics:
  - value: '2.29'
    label: front knuckle, lowest safety factor in the bolted model (target 1.8)
  - value: '1.90'
    label: rear knuckle, lowest safety factor in the bolted model (target 1.8)
  - value: 0.823 kg
    label: front knuckle with brackets, down from 0.89 kg
gallery:
  - image: /projects/uprights-2027/nonlinear-contact-pressure.png
    alt: Ansys contact pressure plot on the two bracket faces, peaking at 172 MPa around the bolt holes
    caption: Contact pressure under the brackets in the Brake + Corner case. It peaks at 172 MPa right around the bolt holes, where the preload is.
order: 2
draft: false
---

## What changed this year

After competition we got a lot of feedback on the 2026 uprights, so they changed a lot for 2027.

This is the 2026 front knuckle on the car. It's made from smaller CNC machined parts welded together, and you can see the welds near the bottom:

![The 2026 front knuckle fitted to the car inside its 13 inch wheel, with the wishbones, steering arm and brake disc attached and welds visible near the lower bracket](/projects/uprights-2027/knuckle-2026-fitted.jpg)

And the same part in CAD:

![The 2026 front knuckle in Onshape, made from smaller machined parts welded together, with a small spindle and the bearings in the hub rather than the knuckle](/projects/uprights-2027/knuckle-2026.png)

For 2027 the bearings went from 62 mm, sitting in the hub, to 80 mm OD bearings mounted in the knuckle and spaced well apart. The knuckles are fully machined now, with no welding at all, and the upper pickup bracket and the steering bracket bolt on.

The wheels are also going from 13 inch to 10 inch, and fitting everything inside the smaller wheel was a huge challenge. There's very little clearance to the rim once you fit 80 mm bearings, two brackets and enough material around them.

That's also what decided the material. We started the 2027 knuckle in 6061, the same as last year, and it failed in simulation. 6082 failed too. A 6000 series knuckle could have worked with extra material, but then it wouldn't have cleared the wheel. So we went to 7075, which is much stronger and let us keep the part the size it needed to be.

The suspension team and I worked on the uprights together. My main job was the simulation, and I helped with the redesign whenever the results showed a version wasn't strong enough.

## Where the loads come from

We generated the load cases in OptimumK for the different situations the suspension will see: maximum cornering, maximum braking, maximum acceleration, braking while cornering (for both the outside and the inside wheel), a kerb strike and a 3g bump. Each one gives the forces at the upper and lower ball joints and at the steering pickup. In Ansys I applied those through remote points at the joints, so the load goes into the part the way it would on the car, and held the knuckle at the bearing bore.

Here's the setup for Brake + Corner on the front knuckle. The lower pickup takes the most, at about 4.2 kN, with roughly 2.1 kN at the upper pickup and 2.2 kN at the steering arm. The 515 N·m of brake torque goes in through the caliper mounts:

![Ansys setup for the Brake + Corner case on the front knuckle: 2145.6 N at the upper pickup, 2230.2 N at the steering arm, 4157.5 N at the lower pickup, 515 N·m braking torque at the caliper mounts, and a fixed support at the bearing bore](/projects/uprights-2027/setup-brake-corner.png)

## Two ways of simulating the same part

I simulated both knuckles in two different ways, and they don't give quite the same answer. Most of what I learned on this project came from understanding why.

**Linear.** Every load case goes through a linear static model first. The brackets are bonded to the knuckle, as if they were glued on, so nothing can slide or separate. That makes it quick to solve and easy to compare cases, which is what you need when you're looking for the worst one.

**Nonlinear.** The brackets aren't actually glued on, though. They're held by bolts, and what matters is whether the clamping force stops them slipping. So the worst cases then go through a nonlinear model with the real joints in it: a pretensioned beam for each M8 bolt, and frictional contact at μ = 0.15 between each bracket and the knuckle, so the faces can stick, slide or separate. It runs in two steps. Step 1 tightens each bolt to 17.1 kN, and step 2 applies the load on top of that preload, which is how the joint sees it on the car. It's much slower to solve, so it only gets the cases that matter.

For both knuckles the target was a minimum safety factor of 1.8 against yield, with 1.6 acceptable for abuse cases like a kerb strike.

## The front knuckle

### The first version

The first version wasn't strong enough. In the linear runs, Brake + Corner came out at a minimum safety factor of 0.77 and the 3g bump at 1.10. Anything under 1 means the material yields, so that version would have failed on the car, and the target was 1.8.

Brake + Corner showed two problems. The plates of the lower pickup clevis were bending, with red patches along both of them:

![Linear Brake + Corner safety factor plot on the earlier knuckle, with red regions below 1 along the plates of the lower pickup clevis](/projects/uprights-2027/early-brake-corner-bracket-sf.png)

And the minimum, 0.77, sat in the sharp corner where the top bracket meets the knuckle:

![Close-up of the earlier knuckle under Brake + Corner, with the minimum safety factor of 0.77 marked in the sharp corner where the top bracket meets the knuckle](/projects/uprights-2027/early-brake-corner-fillet-sf.png)

We tried refining the mesh there first, but that only made it worse. A perfectly sharp corner is a singularity in FEA: the stress there has no real value, so the finer the mesh, the higher the number goes, and it never settles. Instead of chasing it, we changed the geometry and added fillets so the stress had a real radius to spread over.

The 3g bump didn't quite fail, but at 1.10 it was nowhere near the target, and the weak spot was the same kind of place, a sharp corner:

![Close-up of the earlier knuckle under a 3g bump, with a small red region and a minimum safety factor of 1.10 at a sharp corner](/projects/uprights-2027/early-3g-bump-sf.png)

That version had other problems too. The steering mount was poor: the bolts didn't have enough clearance, and it sat too close to the suspension wishbones.

### The final version

The biggest change is the step inwards on the top bracket mount. The bracket now sits in a recess instead of meeting the knuckle at a sharp corner, which is exactly where the 0.77 was. On top of that, the bolt clearances are better all over and the edges are rounded off. Even with the bigger bearings, the front knuckle with its brackets is 0.823 kg, down from 0.89 kg last year, not counting bearings or bolts.

![Side-by-side Onshape views of the earlier knuckle, with sharper edges and a boxy steering mount, and the final version with rounded edges and a stepped top bracket mount](/projects/uprights-2027/old-vs-new.png)

These are the linear results for the final design. Loads are in kN, and the minimum safety factor is against yield:

| Load case | Weak spot | Upper | Lower | Steering | Min SF |
|---|---|---|---|---|---|
| Brake + Corner (outside) | Steering arm fillet | 2.15 | 4.16 | 2.23 | 2.32 |
| Max Brake | Lower pickup clevis | 1.67 | 4.60 | 1.98 | 2.54 |
| 3g Bump | Top bracket, by the bolt holes | 2.65 | 1.04 | 0.27 | 2.60 |
| Kerb Strike | Top bracket, by the bolt holes | 2.13 | 3.15 | 0.24 | 3.03 |
| Max Corner (outside) | Below the top bracket | 1.56 | 3.48 | 0.33 | 3.80 |
| Brake + Corner (inside) | Lower pickup clevis | 0.81 | 2.01 | 0.38 | 7.20 |
| Max Accel | None | 0.09 | 0.03 | 0.01 | over 15 |

Under acceleration the weight moves to the rear, so the front knuckle hardly sees any load. The two worst cases are both braking cases, because the brake torque goes through the knuckle as well: 515 N·m in Brake + Corner and 553 N·m in Max Brake. Brake + Corner on the outside wheel came out worst, at 2.32, in a small area on the edge of the fillet where the steering arm joins the body:

![Ansys safety factor plot for the Brake + Corner case, mostly blue, with a minimum of 2.32 at the root of the steering arm](/projects/uprights-2027/linear-brake-corner-sf.png)

![Close-up of the minimum safety factor region at the steering arm fillet, minimum 2.32](/projects/uprights-2027/linear-brake-corner-sf-zoom.png)

The three worst cases then went through the nonlinear model:

| Load case | Weak spot (nonlinear) | Linear SF | Nonlinear SF |
|---|---|---|---|
| Brake + Corner (outside) | Top bracket bolt holes | 2.32 | 2.29 |
| Max Brake | Lower pickup clevis | 2.54 | 2.40 |
| 3g Bump | Top bracket | 2.60 | 2.56 |

Brake + Corner is still the worst, at 2.29. That's close to the linear answer, but in a completely different place: around the bolt holes on the top bracket instead of the steering arm fillet.

![Ansys safety factor plot for the nonlinear Brake + Corner case on the outside wheel, minimum 2.29 at the bolt holes of the top bracket](/projects/uprights-2027/nonlinear-brake-corner-sf.png)

The contact results are what this model was really for. In Brake + Corner, almost all of each bracket face stays sticking, with a ring of "near" contact around the edges where the faces just start to open up. The most any point slides is about 0.025 mm, right at the edge of the top bracket. So the joint holds, and the bolts are clamping rather than taking the load in shear.

![Ansys contact status plot of the two bracket faces, mostly sticking around the bolts with near contact at the edges](/projects/uprights-2027/nonlinear-contact-status.png)

![Ansys sliding distance plot, maximum about 0.025 mm at the edge of the top bracket](/projects/uprights-2027/nonlinear-sliding-distance.png)

### Why the two answers are different

The two models put the weak spot in different places because they pass the load through the joint differently. With bonded contact, the bracket and knuckle act as one solid piece. The load spreads across the whole face, and the highest stress ends up wherever the geometry is sharpest, which here is the steering arm fillet.

With real bolts and friction, the load goes through the clamped area around each bolt instead. The preload already squeezes the material there before any load is applied, and that's where the contact pressure peaks, at 172 MPa. So the stress concentrates around the holes, and that becomes the critical spot.

I needed both. The linear model is fast enough to run every load case and find the worst ones. The nonlinear model takes much longer, but it's the only one that checks the joints hold with the bolts and torque spec we chose: M8 12.9 bolts at 36 N·m dry (27 N·m oiled), with hardened washers under the heads and nuts.

## Checking the joints by hand

I didn't want to trust the nonlinear model without a quick hand check on whether the front brackets should slip. A bolted joint holds by friction, so the most shear it can carry before it slips is the clamp force times the friction coefficient:

```text
F_slip = μ · n · F_preload
```

At 36 N·m an M8 12.9 bolt should give about 22.8 kN of preload. Torque is a rough way to set preload, though, and it can be 25% out either way, so I used the low end, 17.1 kN, which is the worst case for slip. That's the same value I used in Ansys. With two bolts and μ = 0.15 for dry aluminium on aluminium:

```text
F_slip = 0.15 × 2 × 17.1 kN = 5.1 kN
```

The biggest load through the top bracket is in the 3g bump, where the upper pickup puts 2.65 kN through it. That gives a margin of about 1.9 against slip, and still about 1.3 if the friction drops to μ = 0.1. I treated the whole force as shear, which overestimates the shear on the joint, so the real margin is a bit higher.

The steering bracket started out with a single bolt, but we were worried one bolt wouldn't keep it in alignment, so it now has two as well. That also helps with slip. Its biggest load is 2.23 kN in Brake + Corner, which gives a margin of about 2.3, or 1.5 at μ = 0.1. With one bolt it would only have been 1.15, and at μ = 0.1 friction alone wouldn't have held it.

The bolts and the knuckle also have to survive the top end of the scatter, 28.5 kN. From the preload alone:

```text
Bolt stress    = 28.5 kN / 36.6 mm² = 779 MPa
Washer bearing = 28.5 kN / 146 mm²  = 195 MPa
```

That's 71% of the bolt's 1,100 MPa yield, and well under the roughly 460 MPa yield of 7075. Without a washer, a bare socket head would press about 370 MPa into the aluminium at that preload, which is too close to yield. That's why there are hardened washers under the heads and nuts.

The hand calculation agrees with the nonlinear result that both brackets stick. What it can't capture is the moment from the pickup sitting out from the joint, which tries to peel the bracket off at one edge. That shows up in Ansys as the ring of "near" contact around the edges, and it's why I still needed the nonlinear model.

## The rear knuckle

The rear knuckles went through the same process, with their own OptimumK loads and the same targets. They're 7075 too, designed around the same M8 12.9 bolts, and the finished one is 0.874 kg with both brackets.

![The original and final 2027 rear knuckles in Onshape. The original has both brackets bolted flat onto faces of the knuckle; the final one sets them into recesses, and the toe link arm widens where it meets the body](/projects/uprights-2027/rear-original-vs-final.png)

The original design bolted both brackets flat onto faces of the knuckle. The final one sets them into recesses, the same idea as the step inwards on the front knuckle's top bracket, and the arm carrying the steering bracket, which takes the toe link, now widens where it joins the body. On the way there, one in-between design failed outright, at 0.83 under Max Accel in a tight internal corner, so the area around the steering bracket was reworked again.

| Load case | Original | Final, linear | Final, nonlinear |
|---|---|---|---|
| Max Accel | 1.02 | 1.81 | 2.12 |
| 3g Bump | 1.19 | 2.30 | 1.91 |
| Kerb Strike | 1.04 | 2.45 | 1.90 |
| Max Corner (outside) | 1.45 | 3.79 | – |
| Brake + Corner (outside) | – | 4.29 | – |
| Max Brake | 1.66 | over 10 | – |

The rear loads look very different from the front. Under acceleration the weight moves onto the rear wheels and the toe link pulls with about 2.8 kN, more than in any other case, so Max Accel is the worst case in the linear run, at 1.81 on the steering bracket. Braking goes the other way: the weight moves forward, so Max Brake barely loads the rear knuckle. The original design's 1.66 in that case came from stress concentrations elsewhere on the part, which the redesign got rid of.

![Ansys safety factor plot of the final rear knuckle under Max Accel in the linear model, minimum 1.81 on the steering bracket where it meets the arm](/projects/uprights-2027/rear-final-max-accel-sf.png)

The nonlinear runs moved the numbers in both directions. Max Accel went up to 2.12, because the bonded contact on the steering bracket had been giving a misleading result there. The 3g bump and kerb strike went down, to 1.91 and 1.90, with the minimum moving off the upper bracket and onto the knuckle itself, the same kind of shift the bolted model caused on the front. That makes the kerb strike the worst case in the bolted model, but every case still clears 1.8.

The joints held as well. The bolts stayed at their 17.1 kN preload, the most any bracket slid was 0.04 mm, and contact pressure under the upper bracket peaked at 169 MPa in the 3g bump. In the kerb strike, both bracket faces stay stuck around the bolts, with the outer edges only in near contact, the same pattern as on the front:

![Ansys contact status on both rear bracket faces at full load in the nonlinear kerb strike case: sticking around the bolts, near contact towards the edges](/projects/uprights-2027/rear-nl-contact-status.png)

![Ansys contact pressure on both rear bracket faces at full load in the kerb strike case, highest in rings around the bolt holes and peaking at 150 MPa](/projects/uprights-2027/rear-nl-contact-pressure.png)

## What's next

With both knuckles passing in simulation, we're moving on to manufacturing checks before they go out to be CNC machined. That means adding relief chamfers at the bearing seats and fillets that make the parts easier to machine. I'll add photos of the machined parts here when they come back.
