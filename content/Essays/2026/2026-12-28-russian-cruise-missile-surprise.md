---
title: Russian cruise missile surprise
date: '2026-12-28'
description: "Could a navigation failure explain the Kh-101 shot down over Finland on 23 December 2026? A hypothesis, what would disprove it, and a simulation of how often random tracks pass near military sites."
lang: en
license: Copyright
tags:
- security/defence
- place/finland
- place/russia
- modelling/methods
---

On 23 Dec 2026, a Russian Kh-101 (NATO reporting name AS-23 Kodiak) cruise missile was shot down in Finland. At the moment (28 Dec 2026), Finnish government and military sources say accident remains the leading hypothesis for the cause, but are tight-lipped about the exact nature of the accident. In the following, I present one potential explanation of how a failure of one or few components, or human error, could ultimately explain the observations known publicly at the time of writing.

The analysis that follows is based on publicly available information about cruise missiles and their navigation and guidance systems in general, and what is known about Kh-101s in particular. It is not meant to be a definitive answer, and as more information emerges, it may turn out to be wrong. Nevertheless, I believe it is interesting enough to lay out in some detail.

Furthermore, I wish to make clear that even if the incursion turns out to be accidental, it doesn't absolve Russia of the responsibility. Apology should be a given; other consequences, like shutting down Russia's consulate in Åland islands (legally complicated, as it is based on [a 1940 treaty](https://sites.utu.fi/bre/80-years-of-the-moscow-agreement-on-alands/)) and/or increase in aid to Ukraine, should also follow.

### The facts

At 11:18 Finnish time on Wednesday, 23 Dec 2026, [an unidentified aerial vehicle entered Finnish airspace from Russia above Parikkala.](https://yle.fi/a/74-20263961)  It flew in a straight line and was immediately followed by two Finnish Air Force F/A-18 Hornet fighters. I have not found any official figure for its speed or altitude. The often repeated figure of about 550 km/h [comes from Jarmo Lindberg](https://www.mtvuutiset.fi/artikkeli/tama-ohjuksen-reitista-tiedetaan-suuntasi-aivan-suoralla-linjalla-kohti-asevarikkoa/9439510), a retired Air Force general and current MP; Yle's own indicative estimate was 380-630 km/h, and my rough calculation from the reported times and places gives about 500 km/h. The altitude has been described as ["several hundred metres"](https://100toolkit.com/blog/kh101-finland/), albeit only by an outside expert. The missile was flying in cloud and was eventually shot down [without visual identification](https://theaviationist.com/2026/12/25/finland-shot-down-russian-kh-101/). At 11:43, the fighters were ordered to shoot it down over sparsely inhabited forest area near Pyhäjärvi. Ten minutes later, one of the Hornets fired [an AIM-120 AMRAAM radar guided missile,](https://missilematters.substack.com/p/malfunction-mistake-or-message-russias/) bringing down the target.

Finnish police and Defence Forces isolated the area and subsequently located the crash site early in the following morning. On Friday 25th Dec, president Stubb announced the vehicle was "extremely likely" a Russian Kh-101 cruise missile with a live explosive warhead. The warhead was later safely disposed of, and the police reported missile electronics had been recovered and were being studied.

In public statements, Finnish officials have emphasised they did not have any evidence of a deliberate act, and noted that Finnish Air Force had been tipped off by a warning from Russia - which gave Finnish Hornets time to scramble and be ready for the missile as it crossed the border. Finnish media has also quoted anonymous government and military sources as saying that accident remains the leading theory, that more than one missile may have escaped Russian control, and [that Russians had tried to prevent damage.](https://yle.fi/a/74-20264051) According to the Air Force commander, Finland also knows the launch position, and [at least one reporter's sources "stress" that if evidence of foul play emerges, it will be published.](https://yle.fi/a/74-20264062) Finally, just as I'm writing this, Finnish news report mr Putin having acknowledged to President Stubb that [the missile flew to Finland due to a technical malfunction.](https://yle.fi/a/74-20264241) 

This was not the first such incident. In November, [three Kh-101s crossed into Polish airspace](https://defensenews.com/global/europe/2026/11/30/not-an-accident-russian-missiles-hit-poland-as-ukraines-allies-wrap-first-major-postwar-force-drill/), and the Polish defence minister called it deliberate. I will return to this below.

### The hypothesis

My working hypothesis can be stated simply:

*The missile(s) experienced a navigation integrity failure involving an erroneous inertial navigation solution that was not successfully corrected by its supplementary navigation systems.*

This hypothesis, if true, could explain the otherwise puzzling features of the incident, including

- Reported relatively low speed and straight track, at an altitude that is high for an attack run (cruise missiles typically fly those at 700-900 km/h and at 30-60 meters, and very rarely on a straight line), although [low for a Kh-101's cruise phase](https://missilethreat.csis.org/missile/kh-101-kh-102)
- Russian warning
- Reported Russian shootdown of a missile over Lake Ladoga.

If the hypothesis is true, the fact that the missile seemed to be heading towards a FDF munitions depot would be a coincidence, and - as we shall later see - not a particularly remarkable one.

The hypothesis rests largely on what is publicly known about cruise missile navigation and guidance systems. In essence, cruise missiles are small robotic planes that navigate to their targets using an inertial navigation system (INS). Inertial navigation system keeps track of where it is by continuously measuring its own movements. Starting from a known position, speed and orientation, it uses sensitive instruments called accelerometers and gyroscopes to measure changes in speed and direction, calculating where it must now be. It is essentially an extremely precise form of dead reckoning.

Inertial navigation is common in aircraft and particularly attractive to weapons like cruise missiles because it is completely self-contained. Unlike satellite navigation, it does not require external signals or any other inputs that could be jammed or spoofed. However, its principal weakness is that small measurement errors accumulate over time, causing the estimated position to gradually drift from the actual position. Despite much research over decades, even the most precise sensors cannot entirely eliminate this inertial drift.

For this reason, modern cruise missiles have auxiliary systems that regularly "update" the position derived from the INS. Two types of systems in particular are in use: terrain matching and global satellite navigation, or GNSS. Terrain matching comes in two varieties. Terrain Comparison or TERCOM measures the height profile of the terrain below with a radar altimeter and compares it to data saved in the missile's memory before launch, while optical Digital Scene Matching Area Correlator (DSMAC) systems compare camera images to stored ones. The Kh-101 is reported to have both, although [sources](https://www.twz.com/intriguing-features-seen-on-largely-intact-russia-cruise-missile-wreck) [differ](https://missilethreat.csis.org/missile/kh-101-kh-102) on which is used at which phase of the flight.

It is important to understand that these are generally not *alternative* navigation methods the missile's computer could choose to use. Instead, they *supplement* the primary INS in order to reduce errors caused by inertial drift.

Additionally, the missile has very limited means of independently verifying whether its INS works correctly and has been initialised with correct settings, such as speed, heading, altitude and position. 

In particular, an erroneous but plausible initial setting may be difficult for the missile computer to correct or even detect. If, for example, the initial position is incorrect, the missile may steer towards its next waypoint from where it *thinks* it is, and fly otherwise perfectly but into an incorrect direction. 

For example, in 2015, [an AirAsia Airbus A330 left Sydney with its inertial position off by about 11 000 kilometers.](https://www.atsb.gov.au/investigations/ao-2015-029) This happened because the crew had typed in starting longitude 15° instead of 151°.  Nothing was broken, and the aircraft took off anyway. But due to navigation system thinking it was elsewhere, the heading displayed in flight instruments was wrong by about 38°. The GNSS receivers were disrupted as well, and the crew, following the instruments, turned left instead of right. To be clear, the details don't transfer directly to our case. However, it serves to illustrate the type of error possible, and its consequences. Notably, a cruise missile does not have a crew that could notice the problem and recover.

Of course, GNSS updates would diverge increasingly from the inertially derived position. However, since those signals can be spoofed, the missile would likely be programmed to ignore all GNSS readings that differ too much from what the unjammable self-contained INS is saying: otherwise GNSS jamming or spoofing would be an easy way to render very expensive cruise missiles impotent.

Likewise, terrain comparison would be useless: it would have been programmed to look for a match along the missile's programmed flight path, but as the missile veers off course, the terrain below would obviously not match. 

A simplified analogy might be a person who tries to navigate using a list of instructions, like "head to northwest, walk straight for three kilometers, turn to north and go straight for one kilometer" but who has been dropped off at the wrong starting point. The person could follow the instructions perfectly, and would still end up in the wrong place.

### What may have happened

There are likely several ways in which the failure outlined above could occur. Components or whole subsystems can fail, and human errors in inputting navigation data are far from unknown. There is precedent, too: in 2024, a missile of this type launched towards Ukraine came down in Russia's Saratov region, and [UK intelligence judged](https://www.pravda.com.ua/eng/news/2024/04/9/7450396/) that this was highly likely due to a malfunction, reflecting production problems caused by sanctions and haste. In September 2026, Ukraine also struck [a plant that reportedly makes navigation parts for the Kh-101.](https://defensenews.com/global/europe/2026/10/01/ukraine-has-struck-russian-factory-vital-for-moscows-missiles-private-intelligence-firm-says)Although we don't know how or if this has affected production quality, it is probably safe to say it likely hasn't improved it.

Furthermore, Kh-101s are air launched from decades-old Russian bombers - for example, [the last Tu-95MS was manufactured in 1992](https://militarnyi.com/en/news/satellite-images-confirm-destruction-of-russian-tu-95ms-bomber/) - that have seen heavy use during the war in Ukraine and had maintenance issues even before. As the initial INS position and heading data have to be provided by the bomber, a fault in bomber's systems or in data connections could also be a possible source of failure, particularly if (as Finnish sources suspect) more than one missile went haywire.

Therefore, one plausible sequence of events runs as follows:

1. A single upstream fault - bad alignment data from the bomber, a corrupted mission load, a navigation computer failure - invalidates the navigation solution.
2. The missile computer rejects GNSS fixes, or they are jammed to begin with.
3. Terrain comparison finds no match.
4. The missile never finds the terrain-referenced waypoint where it should begin its low level, high speed attack run. 
5. At some point, the computer gives up on the programmed course and falls back to holding heading, altitude and speed stable until something stops it. This could explain why the observed track was straight, without the turns a programmed route would normally include.

A crucial detail we don't know are the failure and fallback modes of a Kh-101. It is very plausible that in case of navigation failure, the missile would settle to a fallback mode that makes it easier to detect and shoot down (higher altitude and lower speed). It is also possible that "about 550 km/h" is the most economical (longest range) throttle setting for Kh-101's engine, or a speed it was programmed to fly before starting its attack run (e.g. in order to hit Ukrainian targets at the same time with other missiles to saturate defences) and the missile was flying as it had during its mid-course phase. However, reported cruising speed of Kh-101 is higher, [in the region of 700 km/h](https://missilethreat.csis.org/missile/kh-101-kh-102). Third possible explanation is a malfunction that caused speed to drop; fourth is damage from a Russian interception attempt.

Note that in a slight correction[ to some of my earlier statements,](https://substack.com/@jmkorhonen/note/c-424110020?utm_source=activity_item) it turns out an incorrect initial position seems to be more likely to result to above sequence of events than incorrect heading. A small heading error would cause a gradually changing position error, but a large one would also corrupt the missile's idea of its own speed and position, and the results would soon become absurd. However, it is possible that such corruption could also cause the missile computer to default to a "fail safe" mode.

### What would disprove the hypothesis

The hypothesis actually contains two claims, and they can fail separately. The first is that the incursion was an accident. The second is that the accident was a navigation failure of the kind outlined above. The second could be entirely wrong while the first remains true.

**The accident theory** would be in serious trouble if:

- *The recovered electronics contain a route or a target in Finland.* This would settle the matter. According to [Yle](https://yle.fi/a/74-20264051), the electronics survived relatively intact and are being studied to work out the missile's flight and target.
- *The launch does not fit the strike against Ukraine.* The commander of the Finnish Air Force has said that Finland knows the launch position, but it [has not been made public](https://yle.fi/a/74-20264062). A missile launched from a different place, at a different time or by a different aircraft than the rest of the salvo would need a very good explanation.
- *Radar tracks show deliberate turns towards Finland,* rather than a missile that simply kept going.
- *It keeps happening.* I find this the strongest argument against my theory today. In November, three Kh-101s [crossed into Polish airspace](https://defensenews.com/global/europe/2026/11/30/not-an-accident-russian-missiles-hit-poland-as-ukraines-allies-wrap-first-major-postwar-force-drill/) and one fell near a site where coalition troops were exercising. The Polish defence minister said it "wasn't an accident", although the reported grounds were timing and political context rather than forensic evidence. One stray missile is an accident; a series begins to look like a policy, or at least like indifference.

**The navigation failure theory** would be wrong, even if the incursion was an accident, if:

- *Fault logs show that the navigation solution was healthy to the end,* or that the first thing to fail was something else, such as the engine, the flight controls or the airframe.
- *The wreckage shows damage from Russian air defences* that preceded the change of course.
- *A Kh-101 that loses its navigation is known to do something else,* such as self-destruct or crash, instead of flying on. This is the weakest link in my chain, because I have found no public information about it.
- *The timeline cannot be made to fit.* [One analysis](https://100toolkit.com/blog/kh101-finland/) notes that the last launches reported by Ukraine were at 9:23, and calculates that a direct flight should have reached Finland by about 10:47. The missile crossed the border at 11:18. If those times are correct, it spent at least half an hour somewhere else first. My theory allows for this - the missile may have been performing its programmed flight profile - but does not conclusively explain it.

If more than one missile really did go astray, a random component failure in each becomes an unlikely explanation. A shared cause, such as the bomber or the mission data, would then look more plausible. Unfortunately, so would intent.

Some things, on the other hand, prove less than they seem to. A live warhead is what one would expect to find in a missile fired at Ukraine. The Russian warning fits an accident, but as the Finnish defence minister [has pointed out](https://yle.fi/a/74-20264062), it could also be a deception. Mr Putin's word is worth what it usually is: generally speaking, the way to tell a kremlin is lying is to watch if his mouth moves. And the missile's heading, as we shall see next, is weaker evidence than one might think.


### Was the depot really a target? A simulation approach

According to the commander of the Finnish Air Force, the missile flew [in a completely straight line](https://www.mtvuutiset.fi/artikkeli/tama-ohjuksen-reitista-tiedetaan-suuntasi-aivan-suoralla-linjalla-kohti-asevarikkoa/9439510) from the Ladoga area towards the area of the Haapajärvi ammunition depot. That sounds damning evidence of malicious intent. But Finland has plenty of depots, garrisons, air bases and other places a missile might plausibly be aimed at. Yle's military sources made the point succinctly: whenever you draw a vector across Finland, [some depots end up on its path](https://yle.fi/a/74-20264002).

This can be tested. I instructed Claude to query military and other potentially interesting sites from OpenStreetMap, draw 30 000 random straight tracks across Finland from each of three starting areas, and count how many passed close to at least one site. The results are below:

**Share of random tracks passing within 5 km (10 km) of at least one site:**

| Type of site | Number of sites | Anywhere on the eastern border | From the Ladoga area | Entry at Parikkala, any heading |
|---|---:|---:|---:|---:|
| Haapajärvi depot only | 1 | 1% (3%) | 1% (3%) | 1% (2%) |
| Any known depot | 16 | 14% (24%) | 17% (31%) | 14% (25%) |
| Any named military site | 53 | 31% (46%) | 41% (60%) | 36% (52%) |
| Military or defence industry | 69 | 35% (51%) | 46% (65%) | 40% (56%) |
| All of the above, unnamed military areas, energy, fuel, transport and data | 247 | 72% (86%) | 81% (91%) | 73% (82%) |

You can try it yourself:

<iframe src="https://jmkorhonen.github.io/models/random_tracks/?region=F&from=C&km=5&k=1&reported=1" title="Random track simulation" style="width:100%;height:1150px;border:0" loading="lazy"></iframe>

It's tempting to fixate on the 1 percent chance of passing close to this particular depot. It is also incorrect. Had the missile been heading for another depot, or for an air base, we would be asking exactly the same question about that place instead. What matters is the chance of pointing at *something* of the kind that would have made headlines. In other words, we shouldn't be painting bullseyes around observed hits.

For depots, that chance is about one in seven. For any named military site, it is about one in three. In other words, a coincidence of this kind is not the most likely outcome of a random track, but neither is it remarkable. If we assume that a missile aimed at a depot would always point straight at it, the heading favours "aimed" over "random" by at most six or seven to one. If any military site counts, the figure drops to about three to one. That is some evidence of intent, but it has to be weighed against everything else we know. (Cruise missiles also normally fly via waypoints, so an aimed missile need not point at its target at any given moment. This weakens the evidence further.)

It is also tempting to read something into the missile having been only about 30 kilometres from the depot when it was shot down. But according to President Stubb, the depot's proximity [was one of the reasons](https://theaviationist.com/2026/12/25/finland-shot-down-russian-kh-101/) for shooting it down there. The depot helped to choose the place, so the place tells us nothing about the missile.

Several caveats apply. No exact track has been published. I estimated the shoot-down point from news reports, and a line drawn through it from Parikkala misses the depot by about 4 km, but the uncertainty is such that the real figure could be anything from under one to more than ten. OpenStreetMap does not include every military site, which means the military percentages are probably too low. Some of the "depots" are medical or general stores, which means the figure for ammunition depots alone would be lower. And I decided what counts as a target after the event: with a long enough list, every track looks suspicious.

So was the depot the target? The heading alone cannot tell us. It gives a reason to ask the question, not an answer. The answer, if there is one, is probably in the electronics now being studied by the Finnish police.
