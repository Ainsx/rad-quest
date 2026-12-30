// Each question: Question | Right answer | Wrong | Wrong | Wrong | Why (shown after answering)
// Written for the ARRT Radiography outline that starts March 1, 2027. Not affiliated with ARRT.
const DATA = [];
function mission(world, title, objectives, text) {
  DATA.push({ world, title, objectives, q: text.trim().split("\n").map(l => { const p = l.split("|").map(s => s.trim()); return { q: p[0], a: p[1], w: p.slice(2, 5), why: p[5] }; }) });
}

/* ---------------- PATIENT CARE ---------------- */
mission("care", "Rights and consent", ["Informed, oral and implied consent", "HIPAA and privacy", "AHA Patient Care Partnership", "DNR, living will, health care proxy", "Research participation"], `
An unconscious trauma patient needs X-rays right away. Which consent applies? | Implied consent | Informed consent | Oral consent | No consent is possible | In an emergency, the law assumes the patient would agree to needed care.
Which exam needs written informed consent? | An invasive exam such as a myelogram | A PA chest | A hand series | A supine abdomen | Invasive or risky procedures need the risks, benefits and options explained first.
A patient holds out an arm after you explain the exam and says "go ahead." This is: | Oral consent | Implied consent | Battery | A proxy decision | They agreed in words after an explanation.
Halfway through, a competent patient says stop. You should: | Stop the exam | Finish quickly | Ask the family to decide | Hold the patient still | Consent can be taken back at any time.
Which law protects a patient's health information? | HIPAA | ALARA | OSHA | NCRP | HIPAA covers privacy and security of health information.
You see a neighbor's name on the worklist. You may open the record: | Only if you need it to do your job | Whenever you are logged in | If you keep it to yourself | After your shift | Access is limited to what your job needs.
What does DNR mean? | Do not resuscitate | Do not radiograph | Do not release | Do not restrain | No CPR if the heart or breathing stops. Other care, including imaging, continues.
A document stating the care someone wants if they can't speak for themselves: | Living will | Incident report | Exam order | Consent for research | A living will is one kind of advance directive.
Who makes decisions for a patient who can't, if chosen in advance? | The health care proxy | The nearest visitor | The radiographer | The front desk | Also called a durable power of attorney for health care.
The AHA Patient Care Partnership describes: | What patients can expect during a hospital stay | Radiation dose limits | How to code exams | Staff pay rules | It replaced the older Patient's Bill of Rights.
A patient asked to join a research study: | May refuse without losing care | Must join if eligible | Can only refuse in writing | Loses the right to privacy | Research is always voluntary.
`);
mission("care", "Law and ethics", ["Checking identity, order and coding", "Battery, negligence, malpractice, beneficence", "Respondeat superior, res ipsa loquitur", "Restraints versus positioning aids", "Changing electronic image data", "Documentation and ARRT Standards of Ethics"], `
How should you identify a patient? | Two identifiers, such as name and birth date | Room number | Ask "Are you Mr. Smith?" | The name on the door | Room numbers and yes/no answers cause wrong-patient errors.
The order says left wrist, but the patient's right wrist is hurt. First: | Stop and clarify the order | X-ray the left | X-ray both | X-ray the right and tell no one | Always compare the order with the clinical history before exposing.
Touching a patient without permission is: | Battery | Assault | Libel | Slander | Assault is the threat. Battery is the contact.
Making a patient fear they will be harmed is: | Assault | Battery | Negligence | Beneficence | No touch is needed for assault.
Failing to give the care a reasonable person would give is: | Negligence | Autonomy | Battery | Slander | When a professional does it, it's called malpractice.
"Let the master answer" (the employer is responsible) is: | Respondeat superior | Res ipsa loquitur | Beneficence | Informed consent | The employer can be liable for what employees do on the job.
"The thing speaks for itself" is: | Res ipsa loquitur | Respondeat superior | Nonmaleficence | Libel | Example: a surgical tool left inside a patient.
Beneficence means: | Doing good for the patient | Telling the truth | Avoiding harm | Treating people equally | Avoiding harm is nonmaleficence.
Which is a positioning aid, not a restraint? | A sponge used to prevent motion | Wrist straps to stop a patient leaving | A locked vest | Tied ankles | Restraints limit freedom and generally need an order.
Cropping away anatomy after the exposure is a problem because: | It can hide information the radiologist needs | It raises the dose | It changes the SID | It erases the PACS | Collimate before exposure. Don't mask off exposed anatomy.
Changing an image's exposure indicator or algorithm to hide a mistake is: | Unethical and may be a legal issue | Normal postprocessing | Required by HIPAA | A form of ALARA | The record must stay honest.
You exposed the wrong body part. You should: | Report and document it | Delete the image quietly | Wait to be asked | Relabel it | Medical events must be documented.
The two parts of the ARRT Standards of Ethics are: | Code of Ethics and Rules of Ethics | Laws and Bylaws | HIPAA and OSHA | Policies and Fees | The Code is a guide to aim for. The Rules are mandatory.
`);
mission("care", "Talking with patients", ["Verbal and nonverbal communication", "Language, culture, impairment, age, emotions", "Explaining terms and exams", "Scheduling and instructions", "Questions about other modalities"], `
Eye contact and touch are examples of: | Nonverbal communication | Verbal communication | Written communication | Documentation | Body language often says more than words.
A patient speaks little English. The best helper is: | A trained medical interpreter | Their young child | Another patient | Louder speech | Family may leave things out or get medical words wrong.
For a patient with hearing loss: | Face them and speak clearly | Shout from the control room | Turn off the lights | Talk only to the family | Many people read lips and expressions.
Best way to check that a patient understood: | Ask them to repeat it in their own words | Ask "OK?" | Give it in writing only | Repeat it faster | This is called teach-back.
How should you talk to a frightened 4-year-old? | Simple words, at eye level | Medical terms | Only to the parent | By warning of pain first | Getting down to their level builds trust.
"How much radiation will I get?" A good reply: | Explain it's kept as low as possible for the needed images | "Don't worry about it" | "None" | "Ask someone else" | Answer honestly and simply within your role.
Which exam should be scheduled first if a patient needs both? | Iodinated urinary study before a barium study | Barium study first | Order never matters | Upper GI before everything | Leftover barium can hide other anatomy.
After a barium study, patients should: | Drink extra fluids | Avoid all fluids | Stay in bed two days | Fast for 24 hours | Barium can dry out and cause constipation or blockage.
Why schedule fasting diabetic patients early? | To avoid low blood sugar | To lower the dose | They need more contrast | To shorten the exam | Long fasting is risky for them.
Which modality uses no ionizing radiation? | MRI | CT | Mammography | Fluoroscopy | Ultrasound doesn't use it either.
A patient asks what their X-ray shows. You should: | Say the radiologist will read it and their provider will explain | Tell them your diagnosis | Say it looks normal | Refuse to speak | Diagnosing is outside a radiographer's scope.
`);
mission("care", "Moving and monitoring", ["Body mechanics and transfers", "Transfer boards, lifts, gait belts", "IV pumps, oxygen, tubes, catheters", "Vital signs and symptoms", "Fall prevention, comfort, modesty"], `
When lifting, you should: | Bend your knees and keep the load close | Bend at the waist | Keep your feet together | Twist as you lift | Use leg muscles, a wide base and no twisting.
Moving a patient from wheelchair to table, first: | Lock the wheels | Lift the patient | Remove their shoes | Raise the table | Unlocked wheels are a top cause of falls.
A patient has a weak left side. Position the wheelchair so they move toward: | The strong side | The weak side | Either side | The foot of the table | They can push and stand with the strong leg.
Which device helps you steady someone who can walk a little? | Gait belt | Hoyer lift | Backboard | Tourniquet | A Hoyer lift is for patients who can't bear weight.
Sliding a patient from stretcher to table is easiest with: | A transfer board | A gait belt | One person pulling the arms | A pillow | It cuts friction and protects your back.
Where should a urinary drainage bag be kept? | Below the bladder | On the patient's chest | Above the bladder | Clamped at all times | This stops urine flowing back and causing infection.
How high should an IV bag hang? | About 18 to 20 inches above the vein | Level with the vein | Below the vein | As high as possible | Too low lets blood back up. Too high speeds the flow.
Normal adult resting pulse: | 60 to 100 per minute | 30 to 50 per minute | 100 to 140 per minute | 12 to 20 per minute | Above 100 is tachycardia. Below 60 is bradycardia.
Normal adult breathing rate: | 12 to 20 per minute | 4 to 8 per minute | 25 to 40 per minute | 60 to 100 per minute | Children breathe faster.
Which blood pressure is normal for an adult? | 116/74 | 150/95 | 85/40 | 180/110 | Normal is under 120 over under 80.
Bluish lips or skin, from low oxygen, is called: | Cyanosis | Jaundice | Edema | Erythema | Report it right away.
A tracheostomy patient starts gurgling and struggling to breathe. They likely need: | Suctioning by trained staff | A drink of water | To lie flat | Contrast | The airway may be blocked by secretions.
Best way to protect modesty: | Uncover only the area being examined | Leave the door open | Keep all clothes on for every exam | Skip the gown | It also keeps the patient warm.
A patient on oxygen has a nasal cannula. You should: | Leave it on unless told otherwise | Remove it for every exam | Turn it to maximum | Clamp the tubing | Changing oxygen needs an order.
Which patient is at the highest fall risk? | An older adult who is dizzy and just sedated | A healthy teen | A seated adult | A sleeping infant in arms | Never leave at-risk patients alone on the table.
`);
mission("care", "Emergencies", ["Latex and other non-contrast allergies", "Cardiac or respiratory arrest, CPR, AED", "Trauma and injury", "Seizures and diabetic reactions", "Reporting critical findings"], `
A patient isn't responding and isn't breathing. After calling for help: | Start chest compressions | Take their blood pressure | Finish the image | Give water | Early CPR and an AED save lives.
Adult CPR compression rate: | 100 to 120 per minute | 60 to 80 per minute | 40 to 60 per minute | 140 to 160 per minute | Push at least 2 inches deep.
Adult CPR ratio of compressions to breaths: | 30 to 2 | 15 to 1 | 5 to 1 | 10 to 2 | Keep pauses short.
Before the AED gives a shock: | Make sure no one is touching the patient | Hold the patient still | Remove the pads | Give oxygen by mask over the chest | Anyone touching could be shocked.
During a seizure you should: | Protect the patient from injury | Put something in the mouth | Hold them down | Give a drink | Clear the area, turn them on their side when you can, and time it.
A diabetic patient is shaky, sweaty and confused but awake. Likely: | Low blood sugar | High blood sugar | A latex allergy | A stroke in every case | Hypoglycemia comes on quickly. Give sugar if they can swallow safely.
Very thirsty, fruity breath and deep breathing suggest: | High blood sugar | Low blood sugar | Fainting | Shock from bleeding | Hyperglycemia develops more slowly.
Low blood pressure with a fast, weak pulse suggests: | Shock | Good fitness | Normal sleep | Hypertension | Keep them flat and warm, and get help.
Hives and wheezing after contact with gloves suggest: | Latex allergy | Motion sickness | Low blood sugar | Hyperventilation | Use latex-free supplies and get help fast.
A patient feels faint while standing for a chest X-ray. First: | Help them sit or lie down | Finish the exposure | Leave to get a nurse | Tell them to breathe fast | Prevent the fall first.
For suspected spine injury: | Don't move the neck until cleared | Remove the collar for the image | Sit them up | Turn the head to the side | Take the cross-table lateral first.
Your image shows a likely tension pneumothorax. You should: | Tell the radiologist or provider at once | Wait for the routine report | Tell the family | Repeat the image | Critical findings must be communicated immediately.
FAST stroke signs are face droop, arm weakness and: | Speech trouble | Skin rash | Swollen feet | Sneezing | T is time: call for help right away.
`);
mission("care", "Stopping infection", ["Chain of infection", "Direct and indirect transmission", "Disinfection and sterilization", "Medical and surgical asepsis", "Hand hygiene and standard precautions"], `
The first link in the chain of infection is: | A pathogen | A susceptible host | A portal of entry | A fomite | Pathogen, reservoir, exit, transmission, entry, host.
Where germs live and multiply is the: | Reservoir | Vector | Portal of exit | Host defense | People, water and equipment can all be reservoirs.
A contaminated cassette or table that spreads germs is a: | Fomite | Vector | Host | Pathogen | A fomite is an object. This is vehicle-borne spread.
A mosquito that carries malaria is a: | Biological vector | Mechanical vector | Fomite | Droplet | The germ grows inside a biological vector. A fly carrying germs on its feet is mechanical.
The best way to stop infection spreading: | Hand hygiene | Gloves alone | Masks alone | Antibiotics | Clean hands before and after every patient, even with gloves.
Wash with soap and water for at least: | 20 seconds | 5 seconds | 2 minutes | 10 minutes | Use soap and water whenever hands look dirty.
Destroying ALL microorganisms, including spores: | Sterilization | Disinfection | Cleaning | Medical asepsis | Disinfection kills most germs but not all spores.
Steam under pressure is used by: | An autoclave | A gas mask | A UV lamp | A dryer | It's a common way to sterilize heat-safe tools.
Reducing the number of germs is: | Medical asepsis | Surgical asepsis | Sterilization | Isolation | Surgical asepsis removes all of them.
On a sterile field, which area counts as NOT sterile? | The outer 1-inch border | The center | The items just opened onto it | Sterile gloves | Anything below the waist or out of sight isn't sterile either.
Standard Precautions apply to: | All patients | Only patients with HIV | Only surgical patients | Only isolation rooms | Treat all blood and body fluids as infectious.
Used needles go: | Straight into a sharps container, not recapped | Back in the cap, then trash | In the linen bag | In the sink | Recapping causes needlestick injuries.
Safe injection practice: | One needle, one syringe, one patient | Reuse a syringe with a new needle | Share a vial in all cases | Keep needles in a pocket | Reuse spreads bloodborne disease.
Wet or bloody linen should be: | Bagged at the bedside and not shaken | Shaken out first | Carried against your uniform | Put on the floor | Shaking spreads germs into the air.
`);
mission("care", "Isolation and hazards", ["Contact, droplet and airborne precautions", "Protective (reverse) isolation", "Healthcare-associated infections", "Chemicals, chemotherapy, disinfectants", "Safety data sheets"], `
Which needs airborne precautions? | Tuberculosis | Influenza | MRSA | A urinary infection | Also measles and chickenpox. Wear a fitted N95.
An airborne isolation room should have: | Negative pressure | Positive pressure | An open door | No air flow | Air is pulled in, so germs don't escape.
Influenza and pertussis need: | Droplet precautions | Airborne precautions | Contact precautions only | Reverse isolation | A surgical mask is used within close range.
MRSA and C. diff need: | Contact precautions | Airborne precautions | Droplet precautions | No precautions | Gown and gloves.
After caring for a C. diff patient, clean your hands with: | Soap and water | Alcohol gel only | Nothing if gloves were worn | Dry paper towels | Alcohol doesn't kill the spores.
Neutropenic (reverse) isolation protects: | The patient from others | Staff from the patient | Visitors from staff | Equipment | These patients have weak immune systems, such as during chemotherapy.
An infection caught in the hospital is: | Healthcare-associated (nosocomial) | Congenital | Vector-borne | Genetic | Urinary catheters are a common source.
In what order do you put on PPE? | Gown, mask, eyewear, gloves | Gloves, gown, mask, eyewear | Eyewear, gloves, mask, gown | Mask, gloves, eyewear, gown | Gloves go on last, over the cuffs.
Which PPE usually comes off first? | Gloves | Mask | Eyewear | N95 | They're the dirtiest. The mask or respirator comes off last.
For a mobile chest on an isolation patient, the receptor should be: | Covered with a clean protective bag | Left bare | Wiped only next week | Placed on the floor | Clean the machine afterward too.
Where do you find how to handle a chemical spill? | Safety data sheet (SDS) | HIPAA form | Exam order | Technique chart | The SDS lists hazards, first aid and cleanup.
A chemotherapy drug spills. You should: | Follow the hazardous spill procedure with proper PPE | Wipe it with bare hands | Rinse it down a sink | Ignore it if small | These drugs are toxic even through skin.
Disinfectants should be: | Kept in labeled containers and used as directed | Mixed together for strength | Stored in drink bottles | Used on open skin | Mixing chemicals can release toxic gas.
`);
mission("care", "Contrast and medicines", ["History, premedication, contraindications", "Routes, supplies, venipuncture, dose", "Iodinated, barium, ionic and non-ionic", "BUN, creatinine, eGFR", "Extravasation and reactions"], `
Suspected bowel perforation. Which contrast? | Water-soluble iodinated | Barium sulfate | Air only | Thick barium | Barium leaking into the abdomen can cause peritonitis.
Which iodinated contrast causes fewer reactions? | Non-ionic | Ionic | High osmolality | All are equal | Non-ionic doesn't split into charged particles, so osmolality is lower.
Barium and iodine show up white because they have: | High atomic numbers | Low density | Low atomic numbers | Magnetic charge | They're positive (radiopaque) contrast. Air is negative contrast.
Which lab values check kidney function before iodinated contrast? | Creatinine, BUN and eGFR | Platelets and INR | Glucose and A1C | Sodium and calcium | Poor kidney function makes contrast riskier.
Which eGFR is the most worrying before contrast? | 25 | 95 | 80 | 70 | Below 30 means severely reduced kidney function.
A typical normal adult creatinine: | 0.6 to 1.2 mg/dL | 3 to 5 mg/dL | 7 to 20 mg/dL | 60 to 100 mg/dL | 7 to 20 mg/dL is about right for BUN.
Which medicine may be paused after IV contrast in patients with poor kidney function? | Metformin | Aspirin | Vitamin C | Antacids | If the kidneys fail, metformin can build up. It's often held 48 hours.
A child weighs 20 kg. The order is 2 mL/kg. Total dose: | 40 mL | 10 mL | 22 mL | 400 mL | 20 x 2 = 40. To change pounds to kg, divide by 2.2.
Medication reconciliation means: | Checking the patient's current medicines | Paying for medicines | Mixing two medicines | Throwing out old medicines | It helps catch interactions and allergies.
A common vein site for contrast injection: | Antecubital vein | Jugular vein | Femoral artery | Temporal artery | It's in the front of the elbow.
Which needle is the widest? | 18 gauge | 20 gauge | 22 gauge | 25 gauge | Bigger number, smaller needle.
Contrast leaks into tissue around the vein. This is: | Extravasation | Phlebitis | Anaphylaxis | Syncope | Stop the injection, remove or check the IV, and follow policy.
A red, warm, sore vein is: | Phlebitis | Infiltration | Shock | Hives | It means the vein is inflamed.
Warmth, metallic taste and brief nausea during injection are: | Mild, common effects | Severe reactions | Signs of arrest | Signs of extravasation | Reassure and keep watching the patient.
Throat swelling and a big drop in blood pressure are: | A severe reaction | A mild reaction | Normal warmth | Phlebitis | Call the emergency team at once.
First-line drug for anaphylaxis: | Epinephrine | Metformin | Glucose | Heparin | Know where the emergency cart is before you inject.
Why might a patient get steroids before contrast? | They had an earlier contrast reaction | To speed up the kidneys | To numb the arm | To brighten the image | This is premedication.
For an adult barium enema, the tip goes in no more than about: | 4 inches | 1 inch | 8 inches | 12 inches | Deeper can injure the rectum.
After a reaction, the radiographer must: | Document what happened and what was done | Tell only the family | Delete the images | Wait for a complaint | Include contrast type, amount, time and response.
Giving medicine by IV, mouth or injection describes the: | Route | Dose | Gauge | Reaction | The rights include right patient, drug, dose, route and time.
`);

/* ---------------- SAFETY ---------------- */
mission("safety", "Making X-rays", ["Free electrons and thermionic emission", "Accelerating, focusing and stopping electrons", "Bremsstrahlung and characteristic radiation"], `
Heating the filament to boil off electrons is: | Thermionic emission | Rectification | Bremsstrahlung | Ionization | The electrons form a space charge around the filament.
What pulls electrons across the tube at high speed? | kVp | mA | SID | The grid | Higher kVp gives the electrons more energy.
What keeps the electron beam narrow? | The focusing cup | The collimator | The rotor | The added filter | It has a negative charge, so it pushes the electrons together.
X-rays are made when fast electrons: | Suddenly slow or stop in the target | Leave the filament | Pass through the collimator | Hit the receptor | Slowing down changes motion energy into X-rays and heat.
About how much electron energy becomes heat? | 99% | 50% | 10% | 1% | Only about 1% becomes X-rays.
Most X-rays in a diagnostic beam are: | Bremsstrahlung | Characteristic | Coherent | Gamma | Brems means "braking radiation".
Bremsstrahlung happens when an electron: | Is slowed and bent near a nucleus | Knocks out a K-shell electron | Is absorbed by the filament | Passes through glass | The closer to the nucleus, the more energy the photon has.
Characteristic X-rays form when: | An outer electron fills an inner-shell hole | An electron passes a nucleus | Light hits the anode | The rotor spins | The energy is "characteristic" of the target element.
K-characteristic X-rays from tungsten need at least about: | 70 kVp | 30 kVp | 50 kVp | 120 kVp | Tungsten's K-shell binding energy is 69.5 keV.
Doubling the mAs does what to the number of electrons? | Doubles it | Halves it | Nothing | Makes it four times larger | mAs controls quantity in direct proportion.
`);
mission("safety", "The beam meets matter", ["Frequency, wavelength, quality, quantity", "Primary and remnant beam", "Inverse square law", "Properties of X-rays", "Photoelectric, Compton, coherent", "Attenuation by tissue"], `
When X-ray frequency goes up, wavelength: | Goes down | Goes up | Stays the same | Becomes zero | Short wavelength means more energy and penetration.
Beam quality means: | Penetrating power | Number of photons | Beam size | Heat | kVp and filtration control it. It's measured by half-value layer.
Beam quantity is mainly controlled by: | mAs | OID | Focal spot size | Grid ratio | kVp affects quantity too, but mAs is the main control.
The beam leaving the patient is the: | Remnant (exit) beam | Primary beam | Leakage | Off-focus beam | It carries the image information, plus scatter.
Distance from the tube doubles. Intensity becomes: | One fourth | One half | Double | Four times | Inverse square law: intensity changes with 1 over distance squared.
The dose is 4 mGy at 100 cm. At 200 cm it is: | 1 mGy | 2 mGy | 8 mGy | 16 mGy | 4 x (100/200) squared = 1.
Which is true of X-rays? | They travel in straight lines and can ionize matter | They have a negative charge | Lenses focus them | They have mass | They're neutral, weightless and travel at the speed of light.
A photon is completely absorbed by an inner-shell electron: | Photoelectric effect | Compton scatter | Coherent scatter | Bremsstrahlung | It gives good contrast, but adds the most to patient dose.
Which interaction makes most of the scatter and staff exposure? | Compton | Photoelectric | Coherent | Characteristic | The photon hits an outer electron and changes direction with less energy.
Coherent (classical) scatter: | Changes direction without ionizing | Ejects an electron | Happens mostly at high kVp | Creates bone contrast | It happens at very low energies.
As kVp goes up, photoelectric absorption: | Drops | Rises | Stays the same | Doubles | That's why high kVp lowers contrast.
Which tissue attenuates the most? | Bone | Fat | Muscle | Lung | It has a higher atomic number and density.
A thicker body part: | Attenuates more of the beam | Attenuates less | Has no effect | Makes less scatter | It also makes more scatter.
Which photoelectric change is largest? | Raising atomic number (it goes up with Z cubed) | Raising SID | Raising mAs | Raising OID | This is why bone, barium and iodine stand out.
`);
mission("safety", "Units and sensitive cells", ["Gy, Sv, C/kg, air kerma, effective dose", "LET, RBE and dose-response", "Which tissues are most sensitive", "LD50 and cell recovery", "Oxygen effect"], `
Absorbed dose is measured in: | Gray (Gy) | Sievert (Sv) | Coulomb per kilogram | Becquerel | 1 Gy is 1 joule absorbed per kilogram.
Which unit is used for worker dose limits? | Sievert (Sv) | Gray (Gy) | Coulomb per kilogram | Heat unit | Dose equivalent considers the type of radiation.
Exposure (ionization in air) is measured in: | C/kg | Gy | Sv | keV | Coulombs of charge per kilogram of air.
Air kerma is measured in: | Gray (Gy) | Sievert (Sv) | C/kg | Lux | Kerma is energy released in matter. Fluoro units display it.
Effective dose takes into account: | Which tissues were exposed | Only the skin | Room size | Tube heat | It uses tissue weighting factors and is measured in Sv.
LET describes: | How much energy radiation deposits along its path | Tube cooling | How long you're exposed | Light output | Alpha particles have high LET. X-rays have low LET.
As LET goes up, biological damage (RBE): | Goes up | Goes down | Stays the same | Stops | Dense ionization breaks both DNA strands more easily.
Cells are most sensitive when they are: | Immature and dividing fast | Mature and not dividing | Large | Old | This is the law of Bergonie and Tribondeau.
The most radiosensitive blood cell: | Lymphocyte | Red blood cell | Platelet | None are sensitive | Lymphocyte counts fall soon after exposure.
Which tissue is the LEAST sensitive? | Nerve | Bone marrow | Gonads | Intestinal lining | Nerve and muscle cells rarely divide.
With more oxygen, tissue is: | More sensitive | Less sensitive | Not affected | Immune | This is the oxygen effect. It's strongest with low-LET radiation.
LD50/60 is the dose that: | Kills 50% of people within 60 days | Causes cancer in 50 years | Is safe for 60 people | Doubles the mutation rate | It describes whole-body exposure without treatment.
The linear, no-threshold model says: | Any dose carries some risk | Low doses are harmless | Risk starts at 1 Gy | Risk falls with dose | It's the basis for radiation protection.
`);
mission("safety", "Effects on the body", ["Cell, tissue and fetal effects", "Cancer risk", "Early and late, acute and chronic", "Stochastic and deterministic", "Acute radiation syndromes"], `
An effect with a threshold that gets worse with dose is: | Deterministic (tissue reaction) | Stochastic | Genetic | Random | Examples: skin burns, cataracts and hair loss.
An effect that is random, with no threshold, is: | Stochastic | Deterministic | Acute | A tissue reaction | Examples: cancer and genetic effects. Dose raises the chance, not the severity.
Radiation-induced cancer is a: | Late stochastic effect | Early tissue reaction | Threshold effect | Same-day effect | It can take years to appear.
Skin reddening after a long fluoro procedure is: | Erythema | Epilation | Cyanosis | Cataract | It's an early tissue reaction.
The critical target in a cell is: | DNA | Water | The membrane | Salt | Damage to DNA matters most.
Most X-ray damage happens indirectly when radiation: | Splits water into free radicals | Heats the cell | Freezes DNA | Hits the skin only | The free radicals then attack DNA.
A fetus is most at risk of birth defects during: | Weeks 2 to 8 (organs forming) | The last month | The week of birth | No time is riskier | The first trimester is the most sensitive overall.
In the first two weeks after conception, the main risk is: | Loss of the embryo (all or nothing) | Cataracts | Leukemia at birth | Hair loss | It either survives normally or it doesn't.
The eye is protected mainly to prevent: | Cataracts | Color blindness | Dry eyes | Infection | The lens is sensitive.
Which acute syndrome appears at the LOWEST dose? | Hemopoietic | Gastrointestinal | Central nervous system | All the same | It destroys bone marrow function.
Which acute syndrome kills fastest? | Central nervous system | Hemopoietic | Gastrointestinal | Skin | It needs a very large dose, and death comes in hours to days.
The stage where a patient seems better before getting sick again: | Latent | Prodromal | Manifest illness | Recovery | Order: prodromal, latent, manifest illness, then recovery or death.
Which organs are especially sensitive in children? | Thyroid, breast and bone marrow | Muscle and nerve | Tendons | Teeth | Growing cells divide quickly.
The same total dose does less harm when it is: | Spread out over a long time | Given all at once | Given to children | Given with oxygen | Cells have time to repair.
`);
mission("safety", "Lowering patient dose", ["kVp, mAs and AEC", "Collimation", "Positioning, children, body size, pregnancy", "Filtration rules", "Dose records and DAP", "Detectors and grids", "Image Wisely and Image Gently"], `
Which technique gives the lowest patient dose? | High kVp, low mAs | Low kVp, high mAs | High kVp, high mAs | Long exposure time | mAs drives dose directly. Stay within what the exam's contrast needs.
Collimating to the part: | Lowers dose and scatter | Raises dose | Has no effect | Blurs the image | It's one of the simplest ways to protect the patient.
The best way to avoid extra dose from repeats: | Clear instructions and careful positioning | Higher mAs | A larger field | Faster typing | Every repeat doubles that view's dose.
Filtration mainly removes: | Low-energy photons that only add skin dose | High-energy photons | Scatter from the patient | Electrons | This "hardens" the beam.
Added filtration makes the average beam energy: | Higher | Lower | Zero | Random | Weak photons are gone, so the average goes up.
Minimum total filtration above 70 kVp: | 2.5 mm aluminum equivalent | 0.5 mm aluminum equivalent | 0.5 mm lead | 10 mm aluminum | It includes inherent plus added filtration.
Before imaging the pelvis of someone who could be pregnant: | Ask about possible pregnancy | Say nothing | Cancel the exam yourself | Double the kVp | If yes, talk with the radiologist or provider first.
Why use PA instead of AP for scoliosis in teens? | Less dose to the breasts and thyroid | Less OID to the sternum | Shorter exposure | Better rib detail | The spine absorbs some of the beam first.
Using a grid: | Raises patient dose | Lowers patient dose | Removes all scatter dose | Changes nothing | More mAs is needed. Skip it on small parts and small children.
A detector with higher DQE: | Needs less dose for the same quality | Needs more dose | Has worse contrast | Can't be used with AEC | DQE is how efficiently it turns X-rays into image signal.
A digital image looks fine even though it's overexposed. The danger is: | Dose creep | Underexposure | Distortion | Grid cutoff | Watch the exposure indicator, not just the picture.
DAP measures: | Dose multiplied by the area exposed | Dose per second | Tube heat | Distance | A smaller field lowers DAP.
Image Gently focuses on: | Children | Adults | Pets | Staff | Image Wisely is for adults.
The best way to stop motion in a small child: | Short exposure time and gentle immobilization | Longer exposure | Repeated tries | Raising SID only | Staff shouldn't routinely hold patients.
A larger patient needs more exposure mainly because: | The tissue is thicker | The bones are softer | The SID is longer | The grid is thinner | Measure the part. Don't guess.
Why write down exposure factors or dose? | To track dose and allow follow-up | To bill the patient more | To replace the image | It's only for research | Dose records are part of safe practice.
`);
mission("safety", "Fluoroscopy safety", ["Pulsed fluoro and fluoro time", "Receptor and patient position, beam angles", "ABC/AERC and magnification", "Last image hold", "Source-to-skin distance", "Dose displays, limits and switches"], `
Pulsed fluoro lowers dose because: | The beam is on only part of the time | It uses no filter | The tube is farther away | It uses more mA all the time | Fewer pulses per second means less dose.
During C-arm use, the image receptor should be: | As close to the patient as possible | As far as possible | Off to the side | Next to the tube | It lowers dose and makes the image sharper.
For less staff exposure, the C-arm tube should be: | Under the patient | Over the patient | Beside your head | Any position | Most scatter comes from where the beam enters, so it heads to the floor.
Magnification mode usually: | Raises patient dose | Lowers patient dose | Has no effect | Turns off AERC | Use it only when needed.
Last image hold helps because: | You can study the image without more radiation | It speeds up the tube | It records sound | It raises contrast | Take your foot off the pedal.
Minimum source-to-skin distance for a FIXED fluoro unit: | 38 cm (15 in) | 10 cm (4 in) | 100 cm (40 in) | 180 cm (72 in) | For a mobile C-arm it's 30 cm (12 in).
The fluoro timer gives a signal after: | 5 minutes | 1 minute | 30 minutes | 1 hour | It reminds the team how long the beam has been on.
Maximum normal fluoro exposure rate: | 88 mGy per minute | 8 Gy per minute | 500 mGy per minute | 1 mGy per hour | That equals 10 R/min. High-level control allows up to 176 mGy per minute.
ABC or AERC automatically: | Adjusts exposure to keep image brightness steady | Moves the table | Saves images | Limits the time | A thicker part makes it raise the technique.
Changing the beam angle during a long procedure: | Spreads out the skin dose | Doubles the dose | Always blurs the image | Is not allowed | It avoids burning one spot.
Which display helps you watch for skin injury risk? | Cumulative air kerma | Heat units | Matrix size | Bit depth | It adds up dose at a reference point.
The fluoro switch must be: | A dead-man switch | Locked on | On a timer only | Voice controlled | The beam stops as soon as you let go.
The grid can be removed for: | Small children | Large adults | Every exam | Barium studies in adults | Less scatter is made, so you can lower the dose.
What should be written down after fluoro? | Fluoro time and dose shown | Room color | Staff names only | Nothing | Follow your facility's policy.
`);
mission("safety", "Protecting yourself", ["Primary, scatter and leakage", "Time, distance, shielding", "Aprons, barriers and lead equivalents", "Mobile and fluoro protection"], `
ALARA stands for: | As low as reasonably achievable | Always lead and radiation aware | All levels are really acceptable | As long as radiation allows | It guides protection of staff.
The three basic protections are: | Time, distance, shielding | kVp, mA, time | Gown, gloves, mask | Alpha, beta, gamma | Distance is usually the most effective.
The main source of exposure to staff is: | Scatter from the patient | Leakage from the tube | Sunlight | The monitor | The patient is the scattering object.
Radiation that escapes the tube housing is: | Leakage | Scatter | Remnant | Primary | The limit is 0.88 mGy per hour at 1 meter.
Leakage plus scatter are together called: | Secondary radiation | Primary radiation | Remnant radiation | Background | Primary comes straight from the tube.
You step from 1 m to 2 m from the patient. Your exposure falls to about: | One fourth | One half | Three fourths | Zero | Inverse square law again.
During a mobile exposure, stand at least: | 6 feet (2 m) away | 1 foot away | 3 feet away | Next to the patient's head | The exposure cord must reach that far. Wear an apron too.
The best angle to stand for the least scatter: | 90 degrees to the beam at the patient | In the beam | Right behind the tube | Any angle | Scatter is lowest at a right angle.
Recommended lead equivalent for a fluoro apron: | 0.5 mm | 0.05 mm | 5 mm | 2.5 mm | 0.25 mm is the bare minimum for scatter. Gloves are at least 0.25 mm.
The Bucky slot cover on a fluoro table protects the operator's: | Pelvic area | Eyes | Feet | Hands | It and the drape are at least 0.25 mm lead equivalent.
A PRIMARY barrier is one that: | The useful beam can hit | Only scatter hits | Holds the monitor | Is made of cloth | It's about 1/16 inch of lead, 7 feet high. Secondary barriers are thinner.
If a patient must be held, the best choice is: | A non-pregnant adult relative with an apron | The radiographer each time | A pregnant nurse | A child | Try immobilization devices first. Keep holders out of the beam.
Remote-controlled fluoro protects staff by: | Letting them work from behind a barrier | Lowering the kVp to zero | Removing scatter | Shortening the SID | Distance and shielding at once.
Lead aprons should be stored: | Hung up or flat, never folded | Folded in a drawer | On the floor | Under heavy boxes | Folding cracks the lead.
`);
mission("safety", "Badges and limits", ["TLD, OSL and DIS dosimeters", "Where to wear a badge", "Worker, public and fetal limits", "Dosimetry records", "Radioactive material"], `
Yearly whole-body limit for radiation workers: | 50 mSv | 5 mSv | 1 mSv | 500 mSv | This is effective dose.
Lifetime limit for a worker, in mSv: | 10 x age | 50 x age | 1 x age | 100 x age | A 30-year-old's limit is 300 mSv.
Yearly limit for the public (frequent exposure): | 1 mSv | 50 mSv | 10 mSv | 20 mSv | Members of the public don't choose the exposure.
Monthly limit for the embryo or fetus of a declared pregnant worker: | 0.5 mSv | 5 mSv | 10 mSv | 50 mSv | She declares the pregnancy in writing, by choice.
Yearly limit for skin, hands and feet: | 500 mSv | 50 mSv | 5 mSv | 1 mSv | These tissues handle more dose.
Where should a badge be worn with an apron on? | At the collar, outside the apron | At the waist, inside the apron | In a pocket | On the ankle | It estimates dose to the head and neck.
A pregnant radiographer gets a second badge worn: | At the waist, under the apron | On the collar | On the wrist | On the back | It estimates the dose to the baby.
Which dosimeter uses lithium fluoride and is read with heat? | TLD | OSL | DIS | Ion chamber | Thermoluminescent: heat makes it glow.
Which dosimeter uses aluminum oxide and is read with laser light? | OSL | TLD | DIS | Geiger counter | It can be read again if needed.
Which dosimeter gives an instant digital reading? | DIS | TLD | OSL | Film | DIS means direct ion storage.
Personnel dosimeters should NOT be worn: | When you're the patient having an X-ray | During fluoro | During mobile exams | In the control room | They measure work exposure only.
Your badge report is higher than usual. First: | Tell the radiation safety officer | Throw it away | Share a coworker's badge | Stop wearing it | They look for the cause and fix it.
A radioactive spill or source should be handled: | By trained staff, with labels, shielding and distance | With bare hands | Like normal trash | By the nearest visitor | Notify the radiation safety officer.
Exposure records must be: | Kept and available to the worker | Deleted each year | Secret from the worker | Kept only if high | When you change jobs, your history goes with you.
`);
