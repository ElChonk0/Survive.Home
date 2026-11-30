/* Car emergency kit contents, per vehicle, sized to the household (everyone may be in the car when it
 * gets stuck). Built from the playlist's car videos (1, 38, 106, 109), the Government of Canada car kit
 * and the existing car items. Winter, heat, children, pets and daily medicines add their own rows.
 * The jump starter and the tire repair / walking kit are separate items and are cross-referenced. */

const CAR_KIT = (c) => [
  ["Water, food & warmth", [
    ["water", "Water in plastic bottles (not glass, so they don't burst when frozen)", `${c.n * 2} × 16.9 oz bottles`, "Two per person covers a long wait. Swap them every 6 months, and drink the old ones."],
    ["food", "High-calorie food that won't spoil (energy bars, nuts, crackers)", `${c.n * 3} bars or servings`, "Choose things that survive heat and freezing; chocolate melts and cans can freeze. Replace once a year."],
    ["blanket", "Wool or fleece blanket", c.hz.cold ? `${c.n} (1 per person)` : "1", "A car cools to outside temperature within an hour with the engine off. Wool still warms when damp."],
    ["mylar", "Emergency (mylar) blankets", `${c.n}`, "Light and tiny: under a real blanket they trap far more heat."],
    ["clothes", "Spare warm layer and socks for each person", `${c.n} sets`, "Wet socks and thin city shoes are how a cold wait becomes dangerous."],
  ]],
  ["Safety & signalling", [
    ["cutter", "Seatbelt cutter + window punch tool", "1, within the driver's reach", "Mount it on the visor or console, not in the trunk: you need it after a crash or in floodwater."],
    ["triangles", "Reflective warning triangles or LED road flares", "3", "Place them 10, 50 and 100 paces behind the car so traffic sees you in time."],
    ["vest", "Reflective safety vest", `${Math.max(1, c.adults)}`, "Wear it whenever you're outside the car at the roadside."],
    ["ext", "Car fire extinguisher (ABC or BC, about 2.5 lb)", "1", "Strap it down so it can't roll. For a small fire only; if it spreads, get everyone well away."],
    ["whistle", "Whistle", "1", "Three blasts is the distress signal, and carries farther than a voice."],
    ["light", "Headlamp or wind-up flashlight + spare batteries", "1", "Keeps both hands free for a tire change at night. Lithium batteries handle cold best."],
  ]],
  ["Power, phone & navigation", [
    ["charger", "Phone charging cable + 12 V USB adapter", "1 of each", "Keep the cable in the car permanently, not borrowed from the house."],
    ["bank", "Charged power bank", "1", "Works with the engine off. Recharge it every season when you check the kit."],
    ["maps", "Paper road maps or atlas for your region", "1", "Cell service and GPS can fail in a big emergency, exactly when roads are closed."],
    ["plan", "Copy of the family plan, contacts and insurance card", "1 in a zip bag", "Include a list of daily medicines and allergies for each person."],
    ["cash", "Cash in small bills and coins", "$40–60", "For fuel, food or a tow when card machines are down."],
  ]],
  ["Roadside tools", [
    ["tow", "Tow strap or rope (rated for your vehicle's weight)", "1", "Attach to tow points only, never the bumper."],
    ["gloves", "Work gloves", "1 pair", "Hot engines, wet tires and broken glass."],
    ["tool", "Multi-tool + duct tape", "1 of each", "Temporary fixes to hoses, mirrors, bags and splints."],
    ["poncho", "Rain ponchos", `${Math.max(1, c.adults)}`, "Stay dry while changing a tire or waiting outside the car."],
    ["spare", "Check the spare tire, jack and lug wrench", "every season", "Jump starter and tire repair kit are their own items; keep them in the car too."],
    ["fak", "First aid kit (the go-bag mini kit) + tourniquet", "1", "Store it where you can reach it from the front seat."],
  ]],
  ["Hygiene", [
    ["tp", "Toilet paper, wipes and hand sanitizer", "1 small bag", "Long waits in traffic jams and evacuations rarely have open bathrooms."],
    ["bags", "Garbage bags + zip bags", "1 roll + 6 bags", "A garbage bag also makes an emergency poncho or ground sheet."],
  ]],
  ...(c.hz.cold ? [["Winter", [
    ["shovel", "Small folding shovel", "1", "Dig out the wheels and keep the tailpipe clear: snow over the exhaust fills the car with carbon monoxide."],
    ["scraper", "Snow brush + ice scraper", "1", "Clear all the glass and lights, not just a peephole."],
    ["traction", "Sand, salt or non-clumping cat litter", "1 × 10 lb bag", "Pour under the drive wheels for grip. The bag also adds weight over the drive wheels."],
    ["fluid", "Winter windshield washer fluid + antifreeze", "1 jug each", "Salt spray empties the washer tank fast on winter highways."],
    ["warmers", "Hand and foot warmers", `${c.n * 4}`, "In pockets, gloves and boots. They need air to work; don't seal them in a sleeping bag against skin."],
    ["winter-wear", "Toque, mittens and winter boots for each person (if not worn)", `${c.n} sets`, "People get stranded in the clothes they left the house in."],
    ["candle", "Candle in a deep can + waterproof matches", "1", "A Government of Canada car kit item for light and a little heat. Use it only awake, in the can, with a window cracked."],
  ]]] : []),
  ...(c.hz.heat ? [["Heat", [
    ["water-heat", "Extra water", `${c.n * 2} more × 16.9 oz bottles`, "A parked car can pass 120°F in under an hour. Never leave children or pets in it."],
    ["shade", "Reflective windshield shade", "1", "Keeps the cabin and kit cooler; also a signal panel."],
    ["sun", "Sunscreen, hats and cooling towels", "1 of each per person", "Waiting outside in the shade beats a hot car with the engine off."],
  ]]] : []),
  ...(c.kids || c.petCount || c.rx ? [["For your household", [
    ...(c.kids ? [["kid", "Snacks, a small toy or book, and spare clothes for each child", `${c.kids} sets`, "A long wait with a bored, hungry child is when adults make poor decisions."]] : []),
    ...(c.toddlers + c.infants ? [["diapers", "Diapers, wipes and formula or milk for a day", "1 day's worth", "Babies can't wait out a traffic jam."]] : []),
    ...(c.petCount ? [["pet", "Leash, collapsible bowl and water for each pet", `${c.petCount} sets`, "Pets can't be let loose at the roadside; keep them leashed before opening a door."]] : []),
    ...(c.rx ? [["meds", "A 3-day supply of each daily medicine", `${c.rx} ${c.rx === 1 ? "person" : "people"}`, "Rotate it with the home supply so it doesn't expire, and keep insulin out of the heat."]] : []),
  ]]] : []),
];

const carCount = (c) => CAR_KIT(c).reduce((n, [, rows]) => n + rows.length, 0);
const car = ITEMS.find((it) => it.id === "v-kit");
car.src.push("gc-car");
car.qty = (c) => (c.vehicles === 1 ? `1 kit (${carCount(c)} supplies)` : `${c.vehicles} kits (${carCount(c)} supplies each)`);
car.basis = (c) => `per vehicle, for all ${c.n} of you`;
DETAILS["v-kit"].kit = CAR_KIT;
const carUse = DETAILS["v-kit"].use;
DETAILS["v-kit"].use = (c) => val(carUse, c) + " Pack it in a sturdy bin or duffel strapped down in the trunk, with the seatbelt cutter, first aid and a blanket inside the cabin. Check it at every season change. Tick each supply off below as you add it.";
