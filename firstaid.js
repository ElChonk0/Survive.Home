/* First aid kit contents, sized to the household. Built from the playlist's kit list (videos 1, 11, 40,
 * 62, 66), the American Red Cross family kit and the Government of Canada kit checklist. Consumables
 * scale with people × weeks (capped at 4 weeks: after that you're restocking, not stockpiling); tools
 * are one per kit. Medicines, tourniquets and trauma gear have their own items and are cross-referenced. */

const kitWeeks = (c) => Math.min(4, Math.ceil(c.days / 7));
const per = (c, perPersonWeek, min = 1) => Math.max(min, Math.ceil(c.n * kitWeeks(c) * perPersonWeek));
const units = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// [group, [[key, name, qty(c), note?], …]]
const FAK_KIT = (c) => [
  ["Cuts, scrapes & bleeding", [
    ["bandaids", "Adhesive bandages, assorted sizes (include fingertip and knuckle)", per(c, 25, 30) + "", "About 100 per person for anything over a week, so the box doesn't run out in the first few days of cleanup."],
    ["gauze4", "Sterile gauze pads, 4 × 4 in (10 cm)", per(c, 5, 10) + "", "For cleaning and covering larger wounds, and for packing pressure on a bleed."],
    ["telfa", "Non-stick pads, 3 × 4 in (Telfa type)", per(c, 3, 6) + "", "Go on the wound first so the dressing doesn't tear it open when changed."],
    ["roll2", "Rolled gauze, 2 in (5 cm)", units(per(c, 0.25, 2), "roll", "rolls"), "Holds dressings on fingers, hands and children's limbs."],
    ["roll4", "Rolled gauze, 4 in (10 cm)", units(per(c, 0.25, 2), "roll", "rolls"), "Holds dressings on arms, legs and heads."],
    ["tape", "Medical tape, 1 in (cloth or paper)", units(per(c, 0.25, 2), "roll", "rolls"), "Paper tape is gentler on children's and older skin."],
    ["abd", "Large absorbent pads, 5 × 9 in (ABD)", Math.max(2, c.adults) + "", "For heavy bleeding or a big wound; press hard and hold."],
    ["pressure", "Emergency pressure bandage, 4–6 in (Israeli type)", Math.max(2, Math.ceil(c.n / 2)) + "", "Pad and pressure wrap in one. A tourniquet is its own item, for bleeding pressure can't stop."],
    ["saline", "Sterile saline wound wash (spray can)", units(per(c, 0.125, 1), "can", "cans"), "Flushes dirt out of wounds. Clean drinking water in quantity works too; the key is flushing a lot."],
    ["wipes", "Antiseptic wipes or wound-cleansing towelettes", per(c, 5, 20) + "", "For the skin around a wound and your hands, not inside a deep wound."],
    ["oint", "Antibiotic ointment (tube)", units(per(c, 0.125, 1), "tube", "tubes"), "A thin layer under the dressing keeps it from sticking and helps prevent infection."],
    ["strips", "Wound-closure strips (Steri-Strip type)", units(Math.max(1, Math.ceil(c.n / 2)), "pack", "packs"), "Close clean, straight cuts that gape. Never close a dirty, deep, bite or puncture wound; those need a doctor."],
  ]],
  ["Burns", [
    ["burn", "Hydrogel burn dressings (assorted)", Math.max(4, c.n) + "", "Cool the burn under cool running water for 20 minutes first, never ice or butter, then cover loosely."],
    ["burngel", "Burn gel (tube or packets)", "1", "For small burns after cooling. Burns on a child's face, hands or groin, or bigger than their palm, need a doctor."],
  ]],
  ["Sprains, breaks & slings", [
    ["ace", "Elastic wrap bandages, 3 in and 4 in", "2 (1 of each)", "Wrap firmly but loosely enough to slip a finger under. Rest, ice, compress, elevate."],
    ["cold", "Instant cold packs", Math.max(2, c.n) + "", "Wrap in cloth, 20 minutes on, 20 off. Snow in a bag works in winter."],
    ["tri", "Triangular bandages", "2", "Make a sling for an arm, or pad and tie a splint. A SAM splint is in the trauma add-ons."],
  ]],
  ["Illness, eyes & skin", [
    ["thermo", "Digital thermometers", "2", "One for the kit, one for a second sick person or the go bags. Write each person's normal temperature on the card."],
    ["eyewash", "Sterile eye wash + eye pads", "1 bottle + 2 pads", "Dust and debris in eyes are common in cleanup. Flush for several minutes; get care if vision changes."],
    ["blister", "Blister care (moleskin or hydrocolloid blister pads)", units(Math.max(1, Math.ceil(c.n / 2)), "pack", "packs"), "Walking out in new shoes ruins feet fast. Cover hot spots before they blister."],
    ["hydro", "Hydrocortisone 1% cream", "1 tube", "Rashes, bites and itching. Antihistamines and fever medicine are in the medicine items."],
    ["tick", "Tick remover or fine-point tweezers for ticks", "1", "Pull straight up, slowly, close to the skin. Keep the tick in a bag in case a rash appears."],
    ...(c.kids ? [["syringe", "Oral dosing syringes", "2", "Children's medicine is dosed by weight; a syringe is far more accurate than a spoon."]] : []),
  ]],
  ["Protection & tools", [
    ["gloves", "Nitrile gloves (latex-free), pairs", per(c, 3, 10) + "", "Wear them for every wound and every sick person, including your own family. Change between people."],
    ["cpr", "CPR face shield or pocket mask", "1 + 1 per go bag", "A barrier for rescue breaths. The CPR class is its own item."],
    ["shears", "Trauma shears", "1", "Cut clothing away from an injury, and tape and bandages to size."],
    ["tweez", "Fine-point tweezers", "1", "Splinters, glass and debris. Wipe them first."],
    ["pins", "Safety pins, assorted", "1 card", "Fasten slings and bandages."],
    ["light", "Penlight or small headlamp", "1", "Look into wounds, throats and eyes, hands free."],
    ["bags", "Zip bags + permanent marker", "1 box", "Sort supplies by use, and bag and label used dressings for disposal."],
    ["sanit", "Hand sanitizer", "1 bottle", "Clean hands before and after treating anyone when water is short."],
    ["blanket", "Emergency (mylar) blanket", "1", "Shock and hypothermia set in fast in a hurt person. Keep them warm and off the cold ground."],
    ["card", "Card: each person's allergies, medicines, blood type and doctor", "1", "Also in the documents pouch. Responders and you, under stress, need it in one place."],
  ]],
  [`Mini kit for each go bag (× ${c.at})`, [
    ["go-core", "10 bandages, 4 gauze pads, 1 small roll of tape, 5 antiseptic wipes, 2 pairs of gloves", `${c.at} sets`, "In a zip bag at the top of each bag, so it's found without unpacking."],
    ["go-extra", "Antibiotic ointment packets, moleskin, 1 pressure bandage, pain reliever packets", `${c.at} sets`, "Keep the tourniquet in the same outside pocket on at least one bag."],
  ]],
];

const fakCount = (c) => FAK_KIT(c).reduce((n, [, rows]) => n + rows.length, 0);

const fak = ITEMS.find((it) => it.id === "m-fak");
fak.src.push("gc-kit");
fak.qty = (c) => `1 home kit (${fakCount(c)} supplies) + ${c.at} go-bag mini ${c.at === 1 ? "kit" : "kits"}`;
fak.basis = (c) => `${c.n} people × ${kitWeeks(c)} ${kitWeeks(c) === 1 ? "week" : "weeks"} of consumables`;
DETAILS["m-fak"].kit = FAK_KIT;
DETAILS["m-fak"].use = DETAILS["m-fak"].use + " Pack it in a waterproof bin or tackle box, sorted into clear labelled bags by use (cuts, burns, sprains, illness) so anyone can find the right thing in the dark. Tick each supply off below as you add it.";
