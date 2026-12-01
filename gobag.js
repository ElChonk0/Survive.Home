/* Go bag contents for the whole household: one pack per adult and teen, a light pack per child 4–12,
 * and the youngest children's things split across the adult packs. Built from the playlist's go-bag
 * videos (0, 18, 33, 36, 53, 54, 77), the Government of Canada kit and the existing go-bag items, which
 * are listed here too so the bag can be packed from one list. Hazards, babies, pregnancy, pets,
 * medicines and mobility needs add their own rows. */

const kidPacks = (c) => Math.max(0, c.kids - c.toddlers - c.infants);
const smalls = (c) => c.toddlers + c.infants;

const GO_KIT = (c) => {
  const packs = c.at + kidPacks(c);
  const walkers = c.n - c.infants;
  return [
    ["The bags", [
      ["pack", "Backpack, about 30–45 L, with a hip belt", `${c.at}`, "One per adult and teen. A hip belt moves the weight onto the hips; keep the packed bag under ⅓ of body weight (much lighter in pregnancy)."],
      ...(kidPacks(c) ? [["kidpack", "Small backpack for each child aged 4–12", `${kidPacks(c)}`, "Their own clothes, snack, water, whistle and a comfort toy, about 10% of their body weight at most."]] : []),
      ["liner", "Contractor bag as a pack liner", `${packs}`, "Keeps everything dry in rain or a river crossing; doubles as a poncho or ground sheet."],
      ["label", "Name tag + contact card in each pack", `${packs}`, "Each child's card names a parent, the out-of-area contact and the meeting place."],
    ]],
    ["Water", [
      ["water", "Water in bottles: 2 L per adult and teen, 1 L per child", `${c.at * 2 + c.kids} L`, "Enough to walk out; refill on the way with the filter. Plastic bottles if the bag lives in a cold car."],
      ["steel", "Single-wall steel bottle (can boil water)", `${c.at}`, "Wrap 6 ft of duct tape around it for repairs."],
      ["filter", "Squeeze water filter", `${c.at}`, "Filters don't stop viruses, so pair them with tablets. Keep it from freezing."],
      ["tabs", "Water purification tablets", units(c.at, "pack", "packs"), "Each tablet treats about 1 L, and they work in the cold."],
    ]],
    ["Food (3 days)", [
      ["food", "No-cook, calorie-dense food: bars, nuts, nut butter, jerky, dried fruit", `${fmtK(c.goKcal)} kcal ≈ ${up(c.goKcal / 2000)} lb`, "Pack what the kids will actually eat. Swap it every 6 months."],
      ["electro", "Electrolyte packets", `${walkers * 3}`, "One a day each; walking in heat or stress drains salt fast."],
      ["utensil", "Spoon (spork) for each person", `${walkers}`, "Nut butter and pouches need one."],
    ]],
    ["Clothing", [
      ["clothes", "Change of clothes that fits now (quick-dry, no cotton)", `${c.n} sets`, "Check children's sizes twice a year."],
      ["socks", "Wool socks", `${walkers * 2} pairs`, "Two pairs each: dry feet are what get you to the next stop."],
      ["shoes", "Sturdy, broken-in closed-toe shoes", `${walkers} pairs`, "Kept with the bags; night evacuations happen barefoot."],
      ["shell", "Rain shell or poncho", `${c.n}`, "Wet clothing loses heat 25 times faster than dry."],
      ["hat", "Wool hat", `${c.n}`, "Year-round. In summer, add a sun hat."],
      ["gloves", "Work gloves", `${c.at} pairs`, "Debris, broken glass and rope."],
    ]],
    ["Shelter & warmth", [
      ["tarp", "Tarp + 50 ft cord", `${Math.max(1, Math.ceil(c.at / 2))}`, "A quick roof or windbreak; split between the adult packs."],
      ["mylar", "Emergency (mylar) blanket or bivvy", `${c.n}`, "Inside a coat or under a blanket it holds body heat. A bivvy is sturdier than a sheet."],
      ...(c.hz.cold ? [["warmers", "Hand and foot warmers", `${c.n * 4}`, "In pockets, gloves and boots."]] : []),
    ]],
    ["Light, fire & communication", [
      ["headlamp", "Headlamp + spare batteries", `${c.at}`, "Hands free in the dark. Lithium batteries handle cold and storage best."],
      ...(c.kids ? [["glow", "Glow sticks for each child", `${c.kids * 2}`, "Easy to see children at night, and a comfort."]] : []),
      ["fire", "Lighter + ferro rod + tinder in a zip bag", `${c.at} sets`, "The ferro rod works wet and after the lighter runs out."],
      ["whistle", "Pealess whistle on each person's bag", `${walkers}`, "Three blasts is the distress signal; teach the children."],
      ["radio", "Hand-crank or battery radio", "1", "Emergency broadcasts tell you where shelters and closures are."],
      ["power", "Phone cable + charged power bank", `${c.at} sets`, "Recharge the power bank when you check the bags."],
      ["frs", "Two-way (FRS) radios", "1 pair", "Keeps the family linked if you split up or phones are down."],
    ]],
    ["First aid & medicine", [
      ["fak", "First aid mini kit (see the first aid kit list)", `${c.at} kits`, "In a zip bag at the top of each pack."],
      ["tq", "Tourniquet", "1", "In an outside pocket where anyone can reach it."],
      ["pain", "Pain and fever reliever, adult and children's", "1 small bottle each", "Children's medicine is dosed by weight; pack the oral syringe."],
      ["allergy", "Antihistamine", "1 small pack", "Bites, stings and allergic reactions."],
      ["masks", "N95 masks", `${walkers * 2}`, "Smoke, dust and crowded shelters. Children's sizes for the kids."],
      ["sun", "Sunscreen + lip balm", "1 of each", "Hours outdoors in an evacuation line."],
      ...(c.glasses ? [["glasses", "Spare glasses or contacts + solution", `${c.glasses} ${c.glasses === 1 ? "set" : "sets"}`, "An old prescription is far better than none."]] : []),
      ...(c.over40 ? [["readers", "Reading glasses", `${c.over40} pairs`, "For dosing labels and maps."]] : []),
    ]],
    ["Hygiene", [
      ["tp", "Toilet paper (flattened, in a zip bag) + wipes", `${Math.max(1, c.at)} rolls + 1 pack`, "Shelters and roadsides run out first."],
      ["sanit", "Hand sanitizer", `${c.at}`, "Before eating and after the toilet when there's no water to spare."],
      ["teeth", "Toothbrush + small toothpaste", `${walkers} brushes + 1 paste`, "Small comforts matter on day three."],
      ["soap", "Small soap, travel towel and garbage bags", "1 of each per pack", "Garbage bags also make ponchos and ground sheets."],
      ...(c.mens ? [["mens", "Menstrual products", "3 days' worth", "Stress can bring a period early."]] : []),
    ]],
    ["Documents, money & keys", [
      ["docs", "Copies of IDs, insurance, medical records in a waterproof pouch", "1 pouch", "Also on an encrypted USB stick or in cloud storage."],
      ["cash", "Cash in small bills and coins", "$100–200", "Card machines and ATMs fail with the power."],
      ["contacts", "Printed contact cards", `${walkers}`, "Family, doctors, school, and an out-of-area contact."],
      ["map", "Paper map with routes and meeting places marked", "1 per adult pack", "Two routes out, in case one is closed."],
      ["keys", "Spare house and car keys", "1 set", "A Government of Canada kit item: you may leave without your usual keys."],
      ["notepad", "Notepad + pencil", "1", "Pencil writes when wet or cold, for notes left on the door or for responders."],
    ]],
    ["Tools", [
      ["knife", "Multi-tool or fixed-blade knife", `${c.at}`, "Cord, tape, cans and splints."],
      ["tape", "Duct tape (on the steel bottle)", "1", "Repairs to packs, shoes and tarps."],
      ["zip", "Zip bags, assorted", "1 box", "Sort supplies, keep documents and phones dry."],
    ]],
    ...(c.hz.heat || c.hz.fire || c.hz.flood ? [["For your hazards", [
      ...(c.hz.heat ? [["cool", "Cooling towel + extra electrolytes", `${c.n}`, "Walk in the cool of morning and evening when you can."]] : []),
      ...(c.hz.fire ? [["goggles", "Goggles for smoke and ash", `${walkers}`, "Fire season: keep the bags in the car."]] : []),
      ...(c.hz.flood ? [["dry", "Dry bags for phones and documents", `${c.at}`, "Don't walk or drive through moving water; 6 in can knock you down."]] : []),
    ]]] : []),
    ...(smalls(c) || c.preg.length || c.rx || c.device || c.mobility || c.petCount ? [["For your household", [
      ...(smalls(c) ? [["carrier", "Child carrier", `${smalls(c)}`, "You can't carry a toddler and a bag in your arms for long."],
        ["diapers", "Diapers, wipes, rash cream and changing pad", "3 days' worth", "About 8 diapers a day each for infants, 6 for toddlers."],
        ["formula", "Ready-to-feed formula or milk + bottles", c.infants ? "3 days' worth" : "for the toddlers", "Ready-to-feed needs no clean water."]] : []),
      ...(c.kids ? [["comfort", "A comfort toy, book or game for each child", `${c.kids}`, "Calm children make every other decision easier."]] : []),
      ...(c.preg.length ? [["preg", "Prenatal vitamins, prenatal records and the warning-signs card", "1 set", "Shelters and new doctors need the records."]] : []),
      ...(c.rx ? [["meds", "A 7-day supply of each daily medicine + list of doses", `${c.rx} ${c.rx === 1 ? "person" : "people"}`, "Rotate it with the home supply so it doesn't expire."]] : []),
      ...(c.device || c.mobility ? [["support", "Spare hearing-aid batteries, chargers, cane or walker", "1 set", "And a written plan for who helps with the move."]] : []),
      ...(c.petCount ? [["pet", "Leash, carrier, 3 days of food and water, bowl, records and photo of each pet", `${c.petCount} ${c.petCount === 1 ? "set" : "sets"}`, "Many shelters require a carrier and vaccine records."]] : []),
    ]]] : []),
  ];
};

const goCount = (c) => GO_KIT(c).reduce((n, [, rows]) => n + rows.length, 0);
const bag = ITEMS.find((it) => it.id === "b-bag");
bag.src.push("gc-kit");
bag.qty = (c) => `${c.at} adult ${pl(c.at, "pack")}` + (kidPacks(c) ? ` + ${kidPacks(c)} child ${pl(kidPacks(c), "pack")}` : "") + ` (${goCount(c)} supplies in all)`;
bag.basis = (c) => (c.n === 1 ? "3 days on foot" : `3 days on foot for all ${c.n} of you`) + (smalls(c) ? "; the youngest's things go in the adult packs" : "");
DETAILS["b-bag"].kit = GO_KIT;
const bagUse = DETAILS["b-bag"].use;
DETAILS["b-bag"].use = (c) => val(bagUse, c) + " The list below covers every pack together; the other go-bag items (shoes, food, whistles, tarp) are included so you can pack from one place. Tick each supply off as you add it.";
