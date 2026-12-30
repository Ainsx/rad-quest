/* ---------------- IMAGE PRODUCTION ---------------- */
mission("image", "Exposure and contrast", ["mAs, kVp, SID, filtration and beam size", "Grids and conversion factors", "Anode heel effect", "Patient size and disease", "Receptor, image and subject contrast"], `
What mainly controls receptor exposure? | mAs | OID | Focal spot size | Motion | Double the mAs, double the exposure.
Raising kVp makes subject contrast: | Lower | Higher | Unchanged | Perfect | More photons get through everything, so differences shrink.
The 15% rule: raising kVp 15% is like: | Doubling the mAs | Halving the mAs | Doubling the SID | Adding a grid | To keep exposure the same, cut the mAs in half.
You use 80 kVp at 20 mAs and go to 92 kVp. To keep the same exposure use: | 10 mAs | 20 mAs | 40 mAs | 5 mAs | 92 is 15% more than 80, so halve the mAs.
SID goes from 100 cm to 200 cm. To keep exposure the same, mAs must be: | Four times larger | Twice as large | Half | The same | Direct square law: mAs changes with distance squared.
The main job of a grid: | Absorb scatter before it reaches the receptor | Lower patient dose | Magnify the image | Filter the primary beam | Cleaner image, better contrast.
Grid conversion factor for an 8:1 grid: | 4 | 2 | 3 | 6 | No grid 1, 5:1 is 2, 6:1 is 3, 8:1 is 4, 12:1 is 5, 16:1 is 6.
10 mAs without a grid. With an 8:1 grid you need: | 40 mAs | 20 mAs | 80 mAs | 5 mAs | 10 x 4 = 40.
Changing from an 8:1 grid at 20 mAs to a 12:1 grid needs: | 25 mAs | 16 mAs | 40 mAs | 100 mAs | 20 x 5/4 = 25.
A smaller field (more collimation) makes image contrast: | Higher | Lower | The same | Zero | Less scatter is made. Receptor exposure also drops a little.
In the anode heel effect, the beam is stronger on the: | Cathode side | Anode side | Center only | Grid side | Put the thicker body part under the cathode.
The heel effect is most noticeable with: | Short SID and a large field | Long SID and a small field | High mAs | A small focal spot only | It also grows with a smaller anode angle.
Adding tube filtration makes: | Receptor exposure and contrast go down | Contrast go up | Motion blur go up | Distortion go up | Weak photons are removed and the beam gets harder.
Which condition needs MORE exposure? | Ascites | Emphysema | Osteoporosis | Pneumothorax | Fluid is additive: it absorbs more.
Which condition needs LESS exposure? | Emphysema | Pleural effusion | Paget disease | Pneumonia | Extra air is destructive: it's easier to penetrate.
Subject contrast comes from: | Differences in how tissues absorb X-rays | The monitor setting | The marker | The table | Thickness, density and atomic number decide it.
`);
mission("image", "Sharpness and shape", ["OID, SID and focal spot", "Motion", "Size and shape distortion", "Tube, part and receptor angle", "Air gap"], `
Which gives the sharpest image? | Small focal spot, long SID, short OID | Large focal spot, short SID, long OID | Small focal spot, long OID | Large focal spot, long OID | Remember: small, long, short.
The biggest enemy of sharpness: | Motion | High kVp | Collimation | Filtration | Use short times and clear breathing instructions.
Raising OID: | Magnifies the part and blurs edges | Shrinks the part | Lowers distortion | Sharpens detail | Keep the part close to the receptor.
If OID can't be reduced, you can: | Raise the SID | Lower the SID | Use the large focal spot | Raise the mAs only | That's why a lateral C-spine uses 72 inches.
A larger OID can raise image contrast because: | Scatter misses the receptor (air gap) | It hardens the beam | It adds photons | It shrinks the field | An air gap works a bit like a grid.
Magnification factor equals: | SID divided by SOD | SOD divided by SID | OID divided by SID | kVp divided by mAs | SOD is SID minus OID.
SID is 180 cm and OID is 30 cm. The magnification factor is: | 1.2 | 1.5 | 0.8 | 6 | 180 / (180 - 30) = 1.2.
An image measures 12 cm and the magnification factor is 1.2. True size: | 10 cm | 14.4 cm | 12 cm | 8 cm | 12 / 1.2 = 10.
Size distortion is always: | Magnification | Foreshortening | Elongation | Rotation | Shape distortion is foreshortening or elongation.
Making a part look longer than it is: | Elongation | Foreshortening | Minification | Mottle | It usually comes from angling the tube or receptor.
A part tilted so it isn't parallel to the receptor often looks: | Foreshortened | Sharper | Brighter | Unchanged | It looks shorter than it really is.
A large focal spot is used when: | You need higher mA and must handle more heat | You need finest detail | The part is a finger | There's no grid | It gives up some sharpness.
Focal spot size affects: | Spatial resolution only | Contrast | Receptor exposure | Distortion | Smaller spot, less edge blur.
`);
mission("image", "Technique and AEC", ["Preprogrammed techniques", "Fixed and variable kVp charts", "Casts, disease, age, BMI, contrast, OID", "AEC detectors, alignment and adjustment"], `
Buttons on the console with preset factors for each body part are: | Anatomically programmed technique | AEC back-up | A variable kVp chart | DICOM | You can still adjust them for your patient.
A FIXED kVp chart changes what for part thickness? | mAs | kVp | SID | Focal spot | It gives steady contrast and usually lower dose.
In a VARIABLE kVp chart, kVp changes about: | 2 kVp per cm of thickness | 10 kVp per cm | 15 kVp per cm | 2 mAs per kg | mAs stays the same.
A fresh, wet plaster cast needs: | More exposure | Less exposure | No change | No grid ever | Fiberglass usually needs little or no change.
An older patient with osteoporosis usually needs: | Less exposure | More exposure | Double the mAs | A larger field | The bones absorb less.
Barium studies commonly use: | High kVp | Very low kVp | No grid | The largest OID | About 100 to 125 kVp penetrates the barium for single contrast.
Iodine contrast studies work best near: | 70 to 80 kVp | 40 to 50 kVp | 110 to 125 kVp | 140 kVp | That energy makes the most of iodine's absorption.
The job of AEC is to: | End the exposure when enough radiation is detected | Choose the SID | Position the patient | Set the focal spot | Positioning over the detectors is still up to you.
With AEC, you raise kVp. What happens? | Exposure time gets shorter and receptor exposure stays the same | Receptor exposure doubles | Nothing changes | Time gets longer | Contrast still drops.
For a PA chest, select: | The two outer detectors | The center detector only | No detectors | The lower detector | They sit under the lungs. The center one is under the spine.
A detector sits partly outside the body. The image will be: | Underexposed | Overexposed | Magnified | Unchanged | Raw beam hits it and stops the exposure too soon.
A metal hip implant covers the detector. The image will be: | Overexposed | Underexposed | Sharper | Unchanged | It waits too long for enough radiation. Use manual technique.
Setting AEC adjustment to +1: | Raises receptor exposure | Lowers receptor exposure | Changes kVp only | Changes SID | Each step is about 25%. Don't use it to fix bad positioning.
A field that's too large under AEC can: | End the exposure early because of scatter | Lengthen the exposure | Lower scatter | Break the grid | Collimate.
Small children usually need: | Short time and lower technique | Adult technique | A 16:1 grid | Longer time | Many use no grid.
A patient with a high BMI needs: | More penetration and a grid | Less kVp | No collimation | A shorter SID in all cases | Collimate tightly to control scatter.
`);
mission("image", "Digital images", ["Pixels, detector elements, fill factor", "Matrix and Nyquist frequency", "MTF, DQE and bit depth", "Dynamic range, noise and SNR", "Focused and virtual grids"], `
Pixel pitch is: | The distance from the center of one pixel to the next | The number of gray shades | The screen height | The tube angle | Smaller pitch, better spatial resolution.
Same field, larger matrix. Pixels are: | Smaller, so the image is sharper | Larger | The same | Fewer | Pixel size = field of view divided by matrix.
Field of view is 350 mm, matrix 3500. Pixel size is: | 0.1 mm | 1 mm | 10 mm | 0.01 mm | 350 / 3500 = 0.1.
The Nyquist frequency is: | 1 divided by twice the pixel pitch | Twice the pixel pitch | kVp times mAs | The bit depth | It's the finest detail a detector can record.
Pixel pitch is 0.1 mm. The highest resolution is: | 5 lp/mm | 10 lp/mm | 2 lp/mm | 1 lp/mm | 1 / (2 x 0.1) = 5.
Bit depth controls: | The number of gray shades | The number of pixels | The field size | The exposure time | More shades, better contrast resolution.
A 12-bit image has how many gray shades? | 4,096 | 12 | 256 | 1,024 | 2 to the 12th power. A 10-bit image has 1,024.
Fill factor is: | The part of each detector element that senses radiation | The size of the room | The grid ratio | The heat in the tube | A higher fill factor captures more signal.
MTF describes how well a system: | Transfers contrast at each level of detail | Stores files | Cools the tube | Limits dose | An MTF of 1 is perfect.
DQE describes: | How efficiently a detector uses incoming X-rays | Monitor brightness | Tube loading | Matrix size | Higher DQE allows a lower dose.
Dynamic range is: | The range of exposures a detector can record | The speed of the tube | The size of the detector | The angle of the anode | Digital systems have a wide one.
Grainy, speckled image. The cause is: | Quantum noise from too few photons | Too much mAs | Too long an SID only | A small focal spot | Raise the mAs.
Raising mAs makes the signal-to-noise ratio: | Higher | Lower | Zero | Unchanged | More photons, smoother image.
A focused grid must be used: | At its marked SID range, centered and level | At any distance | Upside down | Only without a Bucky | Otherwise you get grid cutoff.
A virtual grid: | Uses software to reduce the look of scatter | Is a thicker lead grid | Moves during exposure | Needs six times the mAs | No physical grid, so less dose is needed.
CCD and CMOS detectors turn: | Light into electrical signal | Heat into X-rays | Sound into light | Electrons into mass | They're used with a scintillator.
`);
mission("image", "Judging the image", ["Patient and exam identification", "Markers and legal rules", "Exposure and deviation index", "Noise, saturation and contrast", "Resolution, distortion and artifacts"], `
A deviation index (DI) of 0 means: | Exposure was right on target | No exposure at all | Double exposure | The detector is broken | Positive is too much. Negative is too little.
A DI of +3 means about: | Twice the target exposure | Half the target | 3% too much | Perfect exposure | -3 means about half.
Which is part of the legal record on every image? | Patient ID, date, facility and side marker | Room temperature | Tube serial number | The tech's phone number | A missing ID can make an image useless in court.
The right or left marker should be: | A lead marker placed in the field before exposure | Added later with software if you remember | Written on paper | Left off small parts | Digital markers added later aren't a safe replacement.
Where should a marker go? | In the field, but not over anatomy of interest | Over the joint | Outside the light field | On the table | It must be visible and right side up.
All black areas with no detail after a huge overexposure is: | Saturation | Mottle | Moire | Elongation | The detector reached its limit. Processing can't bring it back.
A ghost of the previous image is caused by: | Incomplete erasure or image lag | Low kVp | A long SID | A missing marker | It's a digital artifact.
A focused grid used upside down shows: | Loss of exposure on both sides | Loss in the center | An overall dark image | No change | Only the middle gets through.
An off-level grid causes: | Loss of exposure across the whole image | Darker edges only | Magnification | Motion blur | So does an angled tube going across the lead strips.
Wavy lines from grid lines matching the detector's sampling: | Moire pattern | Mottle | Ghosting | Heel effect | Use a moving or higher-frequency grid.
A necklace showing on a chest X-ray is: | An artifact | A pathology | A marker | A ghost | Check for jewelry and gown snaps first.
Before sending images, first check: | Right patient, right exam, right side | The next patient's name | The tube heat | The weather | Then check positioning, exposure and artifacts.
The image is low in contrast with a gray, foggy look. Likely cause: | Too much scatter | Too small a field | Too short an OID | Too high a DQE | Collimate and use a grid.
`);
mission("image", "Generator and tube", ["Transformers, rectifiers, phase and frequency", "Tube loading and heat units", "Console and manual controls", "Cathode, target, induction motor, filters", "Fixed and mobile units"], `
A step-up transformer: | Raises voltage and lowers current | Lowers voltage | Turns AC into DC | Spins the anode | Transformers need AC to work.
A rectifier: | Changes AC to DC | Changes DC to AC | Raises voltage | Heats the filament | Electrons must flow only from cathode to anode.
The filament circuit uses a: | Step-down transformer | Step-up transformer | Rectifier only | Capacitor only | Low voltage, high current heats the filament.
kVp is selected at the: | Autotransformer | Rotor | Focusing cup | Filter | It works by self-induction.
Which generator has the least voltage ripple? | High frequency | Single phase | Three-phase, 6-pulse | Half-wave | Less than about 1%, so X-ray output is steadier.
Single-phase voltage ripple is: | 100% | 13% | 4% | 1% | Voltage drops to zero between pulses.
What are heat units based on? | kVp x mA x time (and generator type) | SID x OID | Matrix x pitch | Grid ratio | Tube rating charts show what's safe.
Why warm up the tube? | To avoid cracking a cold anode | To save power | To charge the grid | To erase the plate | Sudden heat can crack the target.
Which is part of the CATHODE? | Filament and focusing cup | Target and rotor | Collimator | Bucky | The cathode is the negative side.
Why is tungsten used for the target? | High atomic number and high melting point | It's cheap and soft | It's magnetic | It glows green | It also moves heat away well.
The anode is spun by: | An induction motor (stator and rotor) | A belt | The filament | Air flow | The stator is outside the glass envelope.
Why rotate the anode? | To spread heat over a larger area | To focus X-rays | To lower kVp | To cut scatter | This allows higher exposures.
The line focus principle makes the effective focal spot: | Smaller than the actual one | Larger than the actual one | Round | Hotter | The angled target gives detail and heat capacity together.
Inherent plus added filtration is: | Total filtration | Beam restriction | Tube rating | Leakage | The tube glass and oil are inherent.
Pressing the rotor (prep) button: | Spins the anode and heats the filament | Makes X-rays at once | Opens the door | Erases the image | Don't hold it longer than needed.
A battery-powered mobile unit must be: | Kept charged and safely braked | Left running all night | Used without an apron | Used only in the OR | Check the path before you drive it.
`);
mission("image", "Detectors and fluoro units", ["AEC parts and timers", "Direct and indirect detectors", "Beam restrictors", "Image intensifier and flat panel", "Viewing, recording and magnification", "Stationary grids and Bucky"], `
A DIRECT conversion detector uses: | Amorphous selenium | Cesium iodide and silicon | Film | A mirror | It turns X-rays straight into electric charge, with no light spread.
In an INDIRECT detector, X-rays first become: | Light | Heat | Sound | Gamma rays | A scintillator makes light, then amorphous silicon makes charge.
Most AEC systems use: | Ionization chambers | Geiger counters | Batteries | Cameras | They sit between the patient and the receptor.
The AEC back-up timer: | Stops an exposure that runs too long | Starts the exposure | Sets kVp | Counts images | It protects the patient and the tube.
Minimum response time is: | The shortest exposure the AEC can make | The warm-up time | The fluoro limit | The time to process an image | Very small parts may end up overexposed.
The best beam restrictor is: | A variable collimator | An aperture diaphragm | A cone | A grid | Its light shows the field, and its shape adjusts.
Positive beam limitation (PBL): | Matches the field to the receptor size automatically | Limits the kVp | Moves the table | Blocks leakage | You can still collimate smaller.
An image intensifier's INPUT phosphor changes: | X-rays into light | Light into electrons | Electrons into X-rays | Light into sound | It's cesium iodide. The photocathode then makes electrons.
Compared with an image intensifier, a flat panel has: | Less distortion and a wider dynamic range | More distortion | A round field | No need for collimation | It's also smaller and lighter.
Magnification mode on an image intensifier: | Improves resolution but raises dose | Lowers dose | Shows a wider area | Turns off the beam | It uses a smaller part of the input screen.
Dim, distorted edges on an intensifier image are called: | Vignetting and pincushion distortion | Mottle | Moire | Saturation | Flat panels avoid this.
Fluoro images today are usually viewed and recorded: | On digital monitors and stored files | On green glass only | On paper | By hand drawing | Cine loops and last image hold are digital.
The Bucky assembly: | Moves the grid to blur its lines | Cools the tube | Measures dose | Sharpens the focal spot | A stationary grid may show fine lines.
Lead strips 2 mm high, 0.25 mm apart. The grid ratio is: | 8:1 | 5:1 | 12:1 | 16:1 | Height divided by the space between: 2 / 0.25 = 8.
A tilting fluoro table is useful because: | Gravity moves the contrast | It lowers kVp | It cools the tube | It removes the grid | Always use the footboard and check it.
Computed radiography (CR) plates store the image in: | Photostimulable phosphor | Selenium | Tungsten | Gadolinium contrast | A laser reads them, and then they're erased.
`);
mission("image", "Processing and display", ["ADC, quantization, histogram", "Rescaling, flat fielding, dead pixels", "Edge enhancement, smoothing, equalization", "VOI, LUT, window level and width", "Masking and stitching", "Monitors"], `
The ADC: | Turns an electrical signal into digital numbers | Turns AC into DC | Prints the image | Sets the kVp | Analog-to-digital converter.
Giving each pixel a set gray number is: | Quantization | Collimation | Rectification | Erasure | Bit depth decides how many numbers are possible.
Flat fielding corrects: | Uneven response across the detector | Patient motion | Wrong markers | Tube angle | It evens out things like the heel effect and detector differences.
A dead pixel is fixed by: | Using the average of its neighbors | Raising the dose | Turning the detector over | A longer SID | This is called interpolation.
A histogram is: | A graph of pixel values in the image | A list of patients | A dose record | A type of grid | The system compares it with the expected shape for that exam.
Picking the wrong exam on the console can cause: | Wrong processing and a poor-looking image | A higher SID | More scatter | Less leakage | This is a histogram analysis error.
Automatic rescaling: | Gives steady brightness even if exposure was off | Fixes motion | Lowers dose already given | Removes noise fully | That's why overexposure can go unnoticed.
Edge enhancement: | Makes borders look sharper | Blurs the image | Adds real detail | Lowers dose | Too much can add noise or a halo.
Smoothing: | Reduces noise but loses some detail | Adds noise | Raises detail | Changes the field size | It averages neighboring pixels.
Equalization: | Evens out very bright and very dark areas | Straightens the patient | Resizes the image | Adds markers | It helps show lung and spine in one image.
The look-up table (LUT) controls: | How pixel values become displayed gray shades | Patient scheduling | Tube current | Network speed | It gives the image its expected contrast.
VOI means: | The part of the data (values of interest) used for the image | Voltage on the input | Volume of iodine | View of the interior | It leaves out background and raw beam.
Window LEVEL changes: | Brightness | Contrast | Resolution | Dose | Remember: level is brightness.
A WIDER window width gives: | Lower contrast, more grays | Higher contrast | More noise only | A larger image | Narrow width gives high contrast.
A region of interest (ROI) is used to: | Measure values in a chosen area | Send an email | Heat the tube | Position the patient | It gives an average pixel value.
Electronic masking (shuttering) should: | Never replace collimation | Replace collimation | Hide mistakes | Cover anatomy | Mask only the area outside the exposed field.
Image stitching is used for: | Full spine or full leg images | Fingers | Dental X-rays | Chest only | Several images become one long image.
For reading images, room light should be: | Low | Bright | Flashing | Direct on the screen | Glare hides subtle differences.
Looking at an LCD monitor from the side: | Changes how brightness and contrast look | Improves contrast | Lowers dose | Has no effect ever | View it straight on.
A monitor with smaller pixel pitch has: | Better spatial resolution | Worse resolution | Less brightness only | Fewer gray shades | Brightness is measured as luminance.
`);
mission("image", "Networks and quality control", ["HIS, RIS, EMR, EHR", "PACS/MIMPS, DICOM, security", "Teleradiology and downtime", "Light field and central ray tests", "Detector, monitor and apron checks", "Reporting malfunctions"], `
PACS is used to: | Store, send and view images | Bill patients | Set kVp | Record badge dose | Picture archiving and communication system. MIMPS is the newer term.
DICOM is: | The standard format for medical images | A type of grid | A dose unit | A detector material | It lets different brands of equipment work together.
Radiology scheduling and reports are handled by the: | RIS | HIS only | DICOM | LUT | HIS covers the whole hospital.
EMR and EHR are: | Electronic patient records | X-ray tubes | Dose meters | Monitor tests | An EHR is made to be shared across facilities.
Teleradiology means: | Images are read from another location | Patients position themselves | X-rays by phone camera | Moving a mobile unit | It's often used for night coverage.
The network goes down. You should: | Follow the downtime procedure, such as paper records | Cancel all emergencies | Share one login | Email images to yourself | Enter the data once the system is back.
Good image security: | Your own login, and log off when you leave | One shared password | Password on the monitor | Images on a personal phone | Your login is your signature.
The light field and X-ray field must match within: | 2% of the SID | 10% of the SID | 20% of the SID | 5 cm at any SID | At 100 cm, that's 2 cm.
The central ray alignment test checks that the beam is: | Perpendicular to the receptor | At 45 degrees | Moving | Filtered | Poor alignment causes distortion and grid cutoff.
How are lead aprons checked for cracks? | With fluoroscopy or radiography, at least yearly | By folding them | By weight | By washing | Look and feel for damage too. Check gloves the same way.
A plate or detector uniformity test looks for: | Even response across the surface | Patient motion | Wrong names | Room light | Uneven spots can look like disease.
Detector calibration should be done: | As the manufacturer directs | Only when it breaks | Never | By the patient | It keeps images and exposure numbers accurate.
A line-pair test pattern checks: | Spatial resolution | Dose | Room temperature | Filtration | You look for the smallest lines you can still separate.
The grayscale standard display function makes sure: | Images look the same on different monitors | Monitors use less power | Colors are brighter | Files are smaller | It's a DICOM standard.
Monitor brightness is measured with a: | Photometer | Dosimeter | Thermometer | Penetrometer | Luminance is measured in candela per square meter.
You smell burning from the X-ray unit. You should: | Stop using it, tag it and report it | Finish the shift | Open the housing | Lower the kVp and continue | Never use equipment you think is unsafe.
CR plates that haven't been used for a day or two should be: | Erased before use | Washed in water | Thrown away | Frozen | Background radiation adds fog.
`);

/* ---------------- PROCEDURES ---------------- */
mission("proc", "Skull and facial bones", ["Skull: Towne, Caldwell, PA, lateral, SMV, trauma views", "Facial bones: lateral, Waters, Caldwell, modified Waters", "Landmarks and anatomy"], `
AP axial (Towne) skull with OML perpendicular. The CR angle is: | 30 degrees caudad | 15 degrees cephalad | 30 degrees cephalad | 0 degrees | Use 37 degrees caudad if the IOML is perpendicular.
The Towne best shows the: | Occipital bone | Frontal sinuses | Nasal bones | Mandible body | The dorsum sellae should appear inside the foramen magnum.
PA axial (Caldwell) skull uses: | 15 degrees caudad | 37 degrees caudad | 25 degrees cephalad | 0 degrees | Petrous ridges fall in the lower third of the orbits.
In a PA skull with no angle, the petrous ridges: | Fill the orbits | Sit below the maxilla | Are not seen | Sit above the skull | It shows the frontal bone well.
Lateral skull: the CR enters: | 2 inches above the EAM | At the EAM | At the nasion | At the mastoid tip | The midsagittal plane is parallel and the interpupillary line is perpendicular.
For a submentovertex (SMV), which line is parallel to the receptor? | IOML | OML | Interpupillary line | Glabelloalveolar line | It shows the base of the skull. Never do it with a possible neck injury.
Trauma cross-table lateral skull can show: | Fluid in the sphenoid sinus | A nasal fracture best | The occipital bone from the front | The TMJ open | The horizontal beam shows air-fluid levels, a sign of basal fracture.
Why take a trauma AP skull instead of a PA? | The patient can't be turned face down | It gives less eye dose | It has less magnification | It shows the sella best | AP puts more dose to the eyes and magnifies the front of the skull.
Waters (parietoacanthial): the OML forms what angle with the receptor? | 37 degrees | 15 degrees | 55 degrees | 90 degrees | The mentomeatal line is perpendicular.
On a correct Waters, petrous ridges are: | Just below the maxillary sinuses | In the orbits | At the top of the skull | Over the maxillary sinuses | If they're over the sinuses, lift the chin more.
Best single view for general facial bones: | Waters | Towne | SMV | PA with no angle | It opens up the orbits, zygomas and maxillae.
Modified Waters best shows a: | Blowout fracture of the orbital floor | Broken occipital bone | Sphenoid fluid level | Mandible ramus | The OML is 55 degrees to the receptor.
Lateral facial bones: the CR enters at the: | Zygoma | EAM | Mental point | Mastoid | It's halfway between the outer canthus and the EAM.
How many cranial bones are there? | 8 | 14 | 22 | 6 | There are 14 facial bones.
The OML joins the outer canthus and the: | EAM | Acanthion | Mastoid tip | Gonion | The IOML is about 7 degrees different from it.
The sella turcica sits in which bone? | Sphenoid | Ethmoid | Occipital | Temporal | It holds the pituitary gland.
`);
mission("proc", "Sinuses, jaw, nose and orbits", ["Mandible: axiolateral oblique, PA, Towne, PA axial", "TMJ: modified Law, modified Towne", "Nasal bones", "Orbits", "Paranasal sinuses"], `
Sinus images are taken upright with a horizontal beam to show: | Air-fluid levels | Fractures only | The teeth | Bone age | Angling the beam can hide the fluid line.
Which view best shows the maxillary sinuses? | Waters | Caldwell | Towne | Lateral only | "Waters for the maxillary water."
Which view best shows the frontal and anterior ethmoid sinuses? | PA axial (Caldwell) | Waters | Towne | Modified Law | For sinuses, use a horizontal beam and tilt the head or receptor instead.
Which view shows all four sinus groups? | Lateral | Waters | Caldwell | Towne | Frontal, ethmoid, maxillary and sphenoid.
Axiolateral oblique mandible uses a CR angle of about: | 25 degrees cephalad | 25 degrees caudad | 0 degrees | 45 degrees caudad | It moves the other side of the jaw out of the way.
To show the BODY of the mandible, rotate the head toward the receptor: | 30 degrees | 0 degrees | 45 degrees | 90 degrees | 0 degrees for the ramus, 45 for the chin (mentum).
The AP axial (Towne) for the mandible best shows the: | Condyles | Mental point | Body | Teeth | The angle clears them from the skull base.
A PA mandible best shows the: | Rami and body from the front | Condyles in the fossa | Hyoid | Hard palate | A PA axial with a cephalad angle shows the condyles better.
TMJ images are usually taken with the mouth: | Closed, then open | Open only | Closed only | Biting on lead | It shows how the condyle moves.
The modified Law for TMJ uses the head rotated 15 degrees and the CR: | 15 degrees caudad | 15 degrees cephalad | 45 degrees caudad | Perpendicular | It's an axiolateral oblique view.
The modified Towne for TMJ uses about: | 35 degrees caudad to the OML | 15 degrees cephalad | 0 degrees | 60 degrees caudad | Both joints appear on one image.
Lateral nasal bones: the CR enters: | 1/2 inch below the nasion | At the EAM | At the chin | At the glabella | Take both sides, with a small field and low technique.
The Waters view of the nose shows: | Side-to-side shift of the nasal septum | The front-back fracture shift | The sphenoid | The jaw | The lateral view shows front-to-back shift.
Before an MRI, orbits are X-rayed to look for: | Metal fragments | Cataracts | Tears | Sinus infection | Metal could move in the magnet and damage the eye.
Which view shows the orbital floors best? | Modified Waters | Towne | PA with no angle | SMV | The petrous ridges are kept out of the orbits.
Which sinuses are inside the cheeks? | Maxillary | Frontal | Ethmoid | Sphenoid | They're the largest.
How many bones make up each orbit? | 7 | 3 | 5 | 10 | The floor is thin, so blowout fractures happen there.
`);
mission("proc", "Neck and upper back", ["Cervical: AP axial, open mouth, lateral, obliques, swimmers, flexion/extension, Fuchs", "Thoracic: AP, breathing and expiration laterals", "Thoracolumbar and scoliosis series"], `
AP axial cervical spine angle: | 15 to 20 degrees cephalad | 15 to 20 degrees caudad | 0 degrees | 30 degrees caudad | Centered at C4, it opens the disk spaces.
The AP open mouth shows: | C1 and C2, including the dens | C7 to T1 | The hyoid | T1 to T4 | Upper teeth and skull base should line up.
Why use 72 inches SID for a lateral C-spine? | To make up for the large OID | To lower contrast | To raise dose | To blur the jaw | The shoulder keeps the neck away from the receptor.
A lateral C-spine must show: | C1 through C7, with the top of T1 | C1 through C5 | Only C2 | C7 to T12 | If C7 is hidden, take a swimmer's view.
The swimmer's view shows: | C7 to T1 area | The dens | The sacrum | The ribs | One arm is up and the other is down.
In trauma, which C-spine image comes first? | Cross-table lateral | Obliques | Flexion | Open mouth | Don't move the patient or the collar.
AP axial obliques (RPO/LPO) of the C-spine show the foramina: | Farthest from the receptor | Closest to the receptor | On both sides | Not at all | Angle 15 to 20 degrees cephalad.
PA axial obliques (RAO/LAO) of the C-spine show the foramina: | Closest to the receptor | Farthest from the receptor | On both sides | Not at all | Angle 15 to 20 degrees caudad. Less thyroid dose.
How far is the body rotated for C-spine obliques? | 45 degrees | 15 degrees | 70 degrees | 90 degrees | Foramina open at 45 degrees.
Flexion and extension laterals check: | Movement and stability | Bone age | Lung fields | Rib fractures | Never do these before the spine is cleared.
The Fuchs method shows the: | Dens inside the foramen magnum | Mandible | C7 | Sacrum | Use it if the open mouth doesn't show the top of the dens. Not for trauma.
AP thoracic spine: the CR is at: | T7 | T1 | T12 | L4 | About 3 to 4 inches below the jugular notch.
For an AP thoracic spine, place the cathode end over the: | Lower (thicker) thoracic spine | Neck | Head | It makes no difference | This uses the heel effect.
The breathing technique on a lateral T-spine: | Blurs the ribs and lung markings | Sharpens the lungs | Lowers the spine | Shows the sternum | Use a long exposure time with low mA.
If breathing technique isn't used, the lateral T-spine is taken on: | Expiration | Deep inspiration | Swallowing | Coughing | Less air makes the density more even.
Thoracic intervertebral foramina are best seen on: | The lateral | The AP | A 45-degree oblique | The open mouth | The facet joints need a 70-degree oblique.
Scoliosis images are usually taken: | PA and upright | AP and supine | Lateral only | Sitting only | PA lowers breast and thyroid dose.
A lateral scoliosis image shows: | Kyphosis and lordosis | Rib fractures | Bone age | Disk contrast | It should include the top of the iliac crests.
An AP or PA thoracolumbar image is centered around: | T12 to L1 | C4 | L5 | T4 | This junction is a common fracture site.
The jugular notch is at the level of: | T2 to T3 | C4 | T7 | T10 | The inferior angle of the scapula is at T7.
C7 is also called the: | Vertebra prominens | Atlas | Axis | Coccyx | C1 is the atlas and C2 is the axis.
`);
mission("proc", "Lower back", ["Lumbar: AP, PA, lateral, L5-S1 spot, obliques, AP axial, flexion/extension", "Sacrum, coccyx and SI joints", "Myelography, lumbar puncture, epidural injections"], `
AP lumbar spine is centered at the: | Iliac crest (L4) | ASIS | Xiphoid | Greater trochanter | Bend the knees to flatten the curve.
Why might a PA lumbar be chosen? | The disk spaces line up with the beam better | It lowers SID | It shows ribs best | It needs contrast | It also lowers gonad dose.
Lumbar intervertebral foramina are seen on the: | Lateral | AP | 45-degree oblique | AP axial | The obliques show the facet joints.
An RPO lumbar shows the facet joints on the: | Right (down) side | Left (up) side | Both sides | Neither side | Posterior obliques show the side closest to the receptor.
An RAO lumbar shows the facet joints on the: | Left (up) side | Right (down) side | Both sides | Neither side | Anterior obliques show the side farthest away.
In the "Scottie dog", the neck is the: | Pars interarticularis | Pedicle | Lamina | Transverse process | A collar on the dog means a fracture: spondylolysis.
In the "Scottie dog", the eye is the: | Pedicle | Superior articular process | Spinous process | Body | The ear is the superior articular process. The nose is the transverse process.
One vertebra slipping forward on another is: | Spondylolisthesis | Spondylolysis | Scoliosis | Kyphosis | It shows best on the lateral.
The L5-S1 lateral spot often needs a small caudad angle if: | The spine isn't level with the table | The patient is standing | Barium is used | The patient is a child | About 5 to 8 degrees when the waist isn't supported.
AP axial L5-S1 uses: | 30 to 35 degrees cephalad | 10 degrees caudad | 0 degrees | 45 degrees caudad | 30 for men and 35 for women.
Lumbar flexion and extension views are often used: | To check movement after a fusion | For kidney stones | For the first trauma image | For bone age | They're taken in the lateral position.
AP axial sacrum angle: | 15 degrees cephalad | 10 degrees caudad | 30 degrees caudad | 0 degrees | The sacrum tilts back, so aim up.
AP axial coccyx angle: | 10 degrees caudad | 15 degrees cephalad | 35 degrees cephalad | 0 degrees | Sacrum up, coccyx down.
Before sacrum or coccyx images the patient should: | Empty the bladder | Drink barium | Hold a deep breath in | Lift the arms | Gas and stool can hide the bone too.
SI joint obliques are rotated: | 25 to 30 degrees | 45 degrees | 60 degrees | 90 degrees | Posterior obliques show the side that's up.
Anterior obliques (RAO/LAO) of the SI joints show the joint: | Closest to the receptor | Farthest from it | On both sides | In the lumbar spine | It's the opposite of posterior obliques.
AP axial SI joints: | 30 to 35 degrees cephalad | 15 degrees caudad | 0 degrees | 45 degrees caudad | Same direction as the AP axial L5-S1.
In myelography, contrast goes into the: | Subarachnoid space | Epidural space | Disk | Vein | Non-ionic, water-soluble iodinated contrast is used.
A lumbar puncture is usually done at: | L3 to L4 | T12 to L1 | C7 to T1 | S1 to S2 | It's below the end of the spinal cord, at about L1 to L2.
During a myelogram the chin is kept up when the table tilts head-down to: | Keep contrast out of the head | Open the mouth | Lower the dose | Relax the legs | Afterward, the head is kept raised.
Epidural steroid injections use fluoro to: | Guide the needle to the right space | Treat with radiation | Show the kidneys | Measure bone age | The medicine goes just outside the dura.
`);
mission("proc", "Pelvis and hip", ["AP hip and pelvis, weight bearing", "Danelius-Miller and Clements-Nakayama", "Frog-leg views", "Inlet, outlet and Judet"], `
AP pelvis: rotate the legs: | 15 to 20 degrees inward | 15 to 20 degrees outward | 45 degrees outward | Not at all, ever | This puts the femoral necks parallel to the receptor.
Suspected hip fracture. You should: | Not rotate the leg | Force the leg inward | Do a frog-leg | Stand the patient | Moving it can make the injury worse.
A classic sign of hip fracture is a leg that is: | Shortened and turned outward | Longer and turned inward | Numb only | Swollen at the knee | Look before you position.
On a well-positioned AP pelvis, the lesser trochanters are: | Hidden or barely seen | Fully in profile | Larger than the greater ones | Above the hip joints | Correct inward rotation hides them.
AP pelvis: the CR enters: | Midway between the ASIS and the pubic symphysis | At the iliac crest | At the symphysis | At the coccyx | The top of the crests should be on the image.
The Danelius-Miller is a: | Cross-table lateral hip | Frog-leg hip | Pelvic inlet | Judet view | The good leg is lifted out of the way.
In Danelius-Miller, the receptor is parallel to the: | Femoral neck | Femoral shaft | Table end | Spine | The CR is perpendicular to the neck.
Use Clements-Nakayama when: | Both hips are injured and neither leg can be lifted | The patient is a child | Barium is needed | Weight bearing is needed | The CR is angled 15 degrees posteriorly.
The unilateral frog-leg is for: | Non-trauma hip pain | A fresh hip fracture | Pelvic ring fractures | Leg length | It's a lateral of the femoral head and neck.
In a bilateral frog-leg, the thighs are abducted about: | 40 to 45 degrees | 10 degrees | 90 degrees | 0 degrees | It's used for hip dysplasia in children.
The pelvic INLET view uses a CR of: | 40 degrees caudad | 40 degrees cephalad | 15 degrees cephalad | 0 degrees | It shows front-to-back shift of the pelvic ring.
The pelvic OUTLET view is angled: | Cephalad | Caudad | Not at all | Sideways | 20 to 35 degrees for men and 30 to 45 for women. It shows the pubis and ischium.
Judet views show the: | Acetabulum | Sacrum | Femoral shaft | Iliac crest only | They're 45-degree posterior obliques.
In a Judet view with the injured side DOWN you see the: | Anterior rim and posterior column | Posterior rim and anterior column | Femoral neck only | Sacrum | Injured side up shows the posterior rim and anterior column.
A weight-bearing AP pelvis helps show: | Joint space and hip alignment under load | Kidney stones | Free air | The bladder neck | Both feet carry equal weight.
Which pelvis is wider, with a pubic angle over 90 degrees? | Female | Male | Both the same | Child only | It's shaped for childbirth.
The three hip bones are the ilium, ischium and: | Pubis | Sacrum | Coccyx | Femur | They join at the acetabulum.
`);
mission("proc", "Chest and airway", ["Chest: PA, AP, lateral, lordotic, supine, decubitus", "Soft tissue neck", "Airway foreign body", "Line placement with a C-arm"], `
Why use 72 inches SID for a chest? | Less heart magnification | More magnification | Lower contrast only | To fit the table | PA also puts the heart close to the receptor.
PA chest is centered at: | T7 | T1 | T12 | L2 | At the inferior angle of the scapula.
Good inspiration on a PA chest shows at least: | 10 posterior ribs | 6 posterior ribs | 12 posterior ribs | 5 anterior ribs only | Take the exposure on the second full breath.
Rolling the shoulders forward: | Moves the scapulae off the lungs | Lowers the diaphragm | Opens the sternum | Shows the ribs | Chin up keeps it off the apices.
How do you check for rotation on a PA chest? | SC joints are the same distance from the spine | The heart is centered | Ribs are parallel | The diaphragm is flat | Unequal distance means rotation.
Why is a LEFT lateral chest preferred? | The heart is closer to the receptor | The liver is hidden | The right lung is larger | It uses less kVp | Less magnification of the heart.
The AP lordotic shows the: | Lung apices without the clavicles | Diaphragm | Heart size | Sternum | It's useful when tuberculosis is suspected.
Suspected fluid in the LEFT chest. Best decubitus: | Left side down | Right side down | Face down | Head down | Fluid sinks, so put that side down.
Suspected air (pneumothorax) on the LEFT. Best decubitus: | Right side down | Left side down | Supine | Head down | Air rises, so put that side up.
How long should a patient lie in decubitus before exposure? | About 5 minutes | 5 seconds | 30 minutes | 1 hour | This gives air and fluid time to move.
A weakness of the supine AP chest: | Air-fluid levels don't show | No ribs are seen | It can't be done mobile | It needs contrast | The heart also looks bigger.
Typical kVp for an adult chest with a grid: | 110 to 125 | 50 to 60 | 70 | 25 to 30 | High kVp shows lung markings through the ribs.
Inhaled objects usually go into the: | Right main bronchus | Left main bronchus | Esophagus | Left apex | It's wider and more vertical.
To find an inhaled object that X-rays don't show, take: | Inspiration and expiration images | A Waters view | Two laterals | A barium enema | Trapped air stays on expiration.
AP and lateral upper airway are taken during: | Slow breathing in | Full expiration | Swallowing | Holding the nose | Air fills the throat and trachea.
A lateral neck showing a "thumb sign" suggests: | Epiglottitis | Croup | Pneumonia | A coin | Never leave this patient alone. Croup shows a "steeple" on the AP.
The trachea splits at the carina, at about: | T4 to T5 | C4 | T10 | L1 | An endotracheal tube tip should be above it.
How many lobes does the RIGHT lung have? | 3 | 2 | 4 | 5 | The left has 2 to make room for the heart.
The tip of a PICC should be in the: | Lower superior vena cava | Aorta | Right lung | Jugular vein in the neck | C-arm or a chest X-ray confirms it.
`);
mission("proc", "Ribs, sternum and clavicle", ["Ribs above and below the diaphragm, obliques", "Sternum lateral and RAO", "Sternoclavicular joints", "Clavicle"], `
Ribs ABOVE the diaphragm are taken on: | Inspiration | Expiration | Swallowing | Shallow coughs | Upright if possible, so the diaphragm drops.
Ribs BELOW the diaphragm are taken on: | Expiration | Inspiration | Breathing technique only | Swallowing | Lying down, so the diaphragm rises.
Pain in the front ribs. Best straight view: | PA | AP | Lateral | Lordotic | Put the injured ribs closest to the receptor.
Pain in the back ribs. Best straight view: | AP | PA | Lateral | Towne | Again, injury close to the receptor.
Injury along the RIGHT side (axillary) of the back ribs. Best oblique: | RPO | LPO | Lateral | AP axial | For posterior obliques, turn the injured side toward the receptor.
Injury to the RIGHT front ribs. Best anterior oblique: | LAO | RAO | RPO | Prone lateral | For anterior obliques, turn the injured side away.
How many pairs of TRUE ribs are there? | 7 | 5 | 10 | 12 | They attach straight to the sternum. Ribs 11 and 12 float.
Which oblique is used for the sternum? | RAO | LAO | LPO | RPO | It puts the sternum over the even shadow of the heart.
How much rotation for the RAO sternum? | 15 to 20 degrees | 45 degrees | 60 degrees | 5 degrees | Thin patients need a little more.
Which technique blurs the ribs over the sternum? | Shallow breathing with a long exposure | Deep inspiration | High mA, short time | A 10-inch SID | Use low mA.
For a lateral sternum, the patient should: | Pull the shoulders and arms back | Roll the shoulders forward | Raise both arms | Bend forward | A 72-inch SID cuts down magnification.
The three parts of the sternum are the manubrium, body and: | Xiphoid process | Acromion | Coracoid | Glenoid | The sternal angle is at T4 to T5.
A PA of the SC joints is centered at: | T2 to T3 | T7 | C4 | T10 | That's about the level of the jugular notch.
An RAO of the SC joints best shows the: | Right joint (closest to the receptor) | Left joint | Both equally | Neither | Rotate only 10 to 15 degrees. LAO shows the left.
AP axial clavicle angle: | 15 to 30 degrees cephalad | 15 to 30 degrees caudad | 0 degrees | 45 degrees caudad | It lifts the clavicle above the ribs. For PA axial, angle caudad.
Why might a PA clavicle be better than an AP? | The clavicle is closer to the receptor | It shows the scapula | It's always painless | It uses contrast | Less OID, sharper detail.
The clavicle joins the sternum and the: | Acromion of the scapula | Coracoid process | Humerus | First rib only | It's one of the most often broken bones.
After a rib injury, a chest X-ray is often added to look for: | Pneumothorax | Kidney stones | Bone age | Sinusitis | A broken rib can puncture a lung.
`);
mission("proc", "Abdomen and upper GI", ["Abdomen: supine, upright, decubitus", "Esophagram and swallowing study", "Upper GI and small bowel", "Swallowed foreign bodies"], `
AP supine abdomen is centered at the: | Iliac crest | Xiphoid | ASIS | Symphysis | The image must include the pubic symphysis.
Abdomen images are exposed on: | Expiration | Inspiration | Breathing | Swallowing | The diaphragm moves up, giving the organs room.
An upright abdomen must include the: | Diaphragm | Knees | Clavicles | Coccyx only | Free air collects there. Center about 2 inches above the crest.
The patient can't stand. Best view for free air: | Left lateral decubitus | Right lateral decubitus | Supine | Prone | Air rises over the liver, where it's easy to see.
A dorsal decubitus abdomen is: | Supine with a horizontal beam | Prone with a vertical beam | On the left side | Standing | It can show an aneurysm or air-fluid levels.
An acute abdominal series usually includes supine, upright and: | A PA chest | A Waters | A hip | A skull | The chest helps show free air under the diaphragm.
Which oblique best shows the esophagus between the spine and heart? | RAO, 35 to 40 degrees | LPO, 10 degrees | RPO, 70 degrees | PA | An LAO is another option.
The left lateral, AP and PA esophagus should show the esophagus: | Filled with contrast from neck to stomach | Empty | Only at the stomach | Behind the kidneys | Expose while the patient swallows.
A swallowing dysfunction study is usually done with a: | Speech pathologist | Dentist | Physical therapist only | Podiatrist | They test foods of different thickness under lateral fluoro.
Prep for an upper GI: | Nothing by mouth, usually 8 hours | A large breakfast | An enema only | No prep | Food in the stomach can look like disease.
Upper GI RAO best shows the: | Pyloric canal and duodenal bulb | Fundus with barium | Rectum | Gallbladder | Rotate 40 to 70 degrees.
In an LPO upper GI, barium collects in the: | Fundus | Pylorus | Duodenum only | Esophagus | The fundus lies toward the back.
A right lateral upper GI shows the: | Space behind the stomach | Splenic flexure | Kidneys | Appendix | It also shows the duodenal loop.
With the patient PRONE (PA), barium fills the: | Body and pylorus | Fundus | Esophagus only | Rectum | Air moves up into the fundus.
DOUBLE contrast means using: | Barium and gas | Two doses of barium | Iodine and water | Two exposures | Gas crystals puff up the stomach and show the lining.
The stomach of a hypersthenic patient is: | High and sideways | Low and J-shaped | On the right side | Missing the fundus | In an asthenic patient it's low and J-shaped.
A small bowel series is done when barium reaches the: | Ileocecal valve | Pylorus | Rectum | Jejunum | Images are timed, often every 15 to 30 minutes.
The three parts of the small bowel, in order: | Duodenum, jejunum, ileum | Ileum, jejunum, duodenum | Jejunum, duodenum, ileum | Cecum, colon, rectum | The ileum is the longest.
A PA scout before a GI study: | Checks prep and technique before contrast | Replaces the exam | Shows the barium | Is only for children | The prone position spreads the bowel loops.
A child may have swallowed a button battery. This is: | An emergency | Fine to watch for a week | Normal | Only a problem if it hurts | It can burn through the esophagus in hours.
For a swallowed object in a child, images often cover: | Neck to pelvis | Only the feet | Only the chest | Only the skull | It could be anywhere along the GI tract.
`);
mission("proc", "Lower GI, bile ducts and tubes", ["Contrast enema views", "Surgical cholangiography", "ERCP", "Nasogastric and feeding tube placement"], `
For inserting an enema tip, the patient lies: | On the left side, right knee bent (Sims) | On the back | Face down | Standing | It relaxes the belly and follows the rectum's curve.
The enema bag should be no higher than about: | 24 inches above the table | 6 feet above the table | 5 inches above the table | Any height | Too much pressure hurts and is risky.
The left lateral in a contrast enema shows the: | Rectum and sigmoid | Cecum | Hepatic flexure | Transverse colon | A ventral decubitus lateral can be used instead.
Which positions open the RIGHT (hepatic) flexure? | RAO and LPO | LAO and RPO | AP only | Left lateral only | Memory tip: anterior obliques show the same side.
Which positions open the LEFT (splenic) flexure? | LAO and RPO | RAO and LPO | PA only | Right lateral only | The splenic flexure sits higher than the hepatic.
AP axial sigmoid angle: | 30 to 40 degrees cephalad | 30 to 40 degrees caudad | 0 degrees | 10 degrees caudad | For the PA axial, angle 30 to 40 degrees caudad.
In a right lateral decubitus enema with air, the air rises to the: | Left side of the colon parts | Right side | Rectum only | Cecum only | The "up" side fills with air and shows polyps.
Post-evacuation images show: | The lining (mucosa) after emptying | The kidneys | The stomach | Barium at its fullest | They can show small polyps.
Which exam shows diverticula and polyps best? | Double contrast enema | Supine abdomen | Esophagram | Cystogram | Air spreads the walls apart.
An enema should NOT use barium if: | Perforation is suspected | The patient is over 40 | The patient ate last week | The patient is tall | Use water-soluble contrast.
The first part of the large bowel is the: | Cecum | Sigmoid | Rectum | Ileum | The appendix hangs from it.
Surgical (operative) cholangiography looks for: | Stones left in the bile ducts | Kidney stones | Ulcers | Bowel gas | It's done during gallbladder surgery with a C-arm.
ERCP shows the: | Bile and pancreatic ducts | Kidneys | Small bowel | Veins | Contrast goes in through an endoscope in the duodenum.
Bile and pancreatic juice enter the duodenum at the: | Hepatopancreatic ampulla (ampulla of Vater) | Pylorus | Ileocecal valve | Cystic duct | The sphincter there is the sphincter of Oddi.
Before a new feeding tube is used, its position is checked with: | An X-ray | A guess | A blood test | A cup of water | A tube in the lung can be deadly.
A nasogastric tube tip belongs in the: | Stomach | Right bronchus | Esophagus | Rectum | On the image it should cross below the diaphragm on the left.
A Dobbhoff feeding tube is often advanced into the: | Duodenum or jejunum | Trachea | Colon | Bladder | It has a weighted tip. Fluoro can guide it.
For bedside tube checks, center: | To include the lower chest and upper abdomen | On the pelvis | On the neck only | On the knees | You need to see the whole path to the tip.
`);
mission("proc", "Urinary and reproductive studies", ["Cystography", "Voiding cystourethrography", "Retrograde urography", "Hysterosalpingography"], `
Cystography shows the: | Bladder | Kidneys only | Uterus | Gallbladder | Contrast fills it through a catheter, by gravity.
Why take a scout image first? | To check technique, position and stones | To use up time | To warm the tube | It's not useful | Contrast can hide stones.
AP cystogram: the CR is often angled: | 10 to 15 degrees caudad | 30 degrees cephalad | 45 degrees caudad | 25 degrees cephalad | It moves the pubis off the bladder neck.
A voiding cystourethrogram (VCUG) is done to look for: | Urine flowing back to the kidneys (reflux) | Gallstones | Ulcers | Bone age | It's common in children with repeated urinary infections.
VCUG position for a FEMALE: | AP | RPO 30 degrees | Prone | Lateral decubitus | The female urethra is short.
VCUG position for a MALE: | RPO, about 30 degrees | AP only | Prone | Upright PA | It shows the whole urethra without overlap.
In retrograde urography, contrast goes in: | Through a catheter up the ureter | By IV | By mouth | Into the spine | A urologist does it during cystoscopy.
Usual order of retrograde urography images: | Scout, pyelogram, ureterogram | Ureterogram, scout, pyelogram | Pyelogram, ureterogram, scout | Scout only | The catheter is drawn back to show the ureter.
Retrograde urography tests: | Structure, not kidney function | Kidney function | Blood flow | Hormones | The contrast isn't filtered by the kidneys.
Hysterosalpingography (HSG) shows the: | Uterus and uterine tubes | Ovaries only | Bladder | Prostate | It's often part of a fertility workup.
On an HSG, open tubes are shown by: | Contrast spilling into the abdomen | Contrast staying in the uterus | No contrast at all | Air in the bladder | This is called patency.
HSG is usually scheduled: | About 7 to 10 days after the period starts | The day before a period | During pregnancy | Any day | This avoids an early pregnancy.
Which is a reason NOT to do an HSG? | Pregnancy or active pelvic infection | Age over 25 | A past broken arm | Being tall | Always ask.
The working unit of the kidney is the: | Nephron | Ureter | Calyx | Urethra | It filters blood and makes urine.
The tube from kidney to bladder is the: | Ureter | Urethra | Uterus | Nephron | The urethra goes from the bladder to the outside.
Catheter insertion needs: | Sterile technique | Medical asepsis only | No gloves | Barium | The bladder is normally sterile.
`);
mission("proc", "Fingers, hand and wrist", ["Fingers and thumb", "Hand: PA, lateral, oblique, Norgaard", "Wrist: PA, obliques, ulnar deviation, Stecher, Gaynor-Hart", "Bone age"], `
PA hand is centered at the: | Third MCP joint | Second PIP joint | Wrist | Thumb | Fingers are flat and slightly apart.
For a single finger, the CR is at the: | PIP joint | MCP joint | DIP joint | Wrist | Include the whole finger and the end of its metacarpal.
For the thumb, which view has less OID? | AP | PA | Oblique | Lateral | The CR is at the first MCP joint.
A PA hand shows the thumb in which position? | Oblique | AP | Lateral | PA | Turn the hand for other thumb views.
How much rotation for an oblique hand or finger? | 45 degrees | 15 degrees | 70 degrees | 90 degrees | A step wedge keeps fingers parallel and joints open.
Why is a FAN lateral hand used? | It separates the fingers | It shows the elbow | It needs no positioning | It hides the fingers | For a foreign body, use the extended lateral.
The Norgaard (ball catcher's) view looks for: | Early rheumatoid arthritis | A scaphoid fracture | Bone age | Gout in the foot | Both hands are palm up, in a 45-degree oblique.
How many carpal bones are there? | 8 | 5 | 7 | 14 | The hand and wrist together have 27 bones.
Which carpal bone breaks most often? | Scaphoid | Hamate | Pisiform | Capitate | Pain in the "snuffbox" is a clue.
Which view opens up the scaphoid? | PA with ulnar deviation | PA with radial deviation | Lateral | Fan lateral | Moving the hand toward the little finger side stretches it out.
The Stecher view of the scaphoid uses a tilt of: | 20 degrees | 5 degrees | 45 degrees | 60 degrees | Raise the hand end 20 degrees, or angle the CR 20 degrees toward the elbow.
The Gaynor-Hart view shows the: | Carpal canal | Elbow joint | Thumb base only | Radial head | Bend the wrist back and angle 25 to 30 degrees toward the palm.
Which bone shows its hook on the Gaynor-Hart? | Hamate | Lunate | Trapezoid | Triquetrum | The pisiform is seen too.
On a true lateral wrist, the radius and ulna: | Overlap each other | Sit side by side | Cross like an X | Are not seen | It shows front-to-back shift of a fracture.
The lateral oblique wrist (45 degrees) shows the: | Trapezium and scaphoid | Pisiform alone | Olecranon | Hook of hamate | These are on the thumb side.
A Colles fracture is a: | Distal radius fracture shifted backward | Distal radius fracture shifted forward | Scaphoid fracture | Thumb fracture | A Smith fracture shifts forward.
Bone age is checked with a: | PA of the left hand and wrist | Lateral skull | AP knee of both legs only | PA chest | It's compared with standard images.
Largest carpal bone: | Capitate | Scaphoid | Pisiform | Lunate | The PA wrist is centered at the midcarpal area.
How many phalanges are in the thumb? | 2 | 3 | 1 | 4 | Other fingers have 3. Each hand has 14.
`);
mission("proc", "Forearm, elbow and humerus", ["Forearm AP and lateral", "Elbow: AP, lateral, obliques, partial flexion, Coyle", "Humerus: AP, lateral, neutral, transthoracic"], `
For an AP forearm, the hand is: | Palm up (supinated) | Palm down | On its side | In a fist | Palm down makes the radius cross over the ulna.
Long bone images must include: | Both joints | Only the painful spot | One joint | No joints | Injuries often reach the nearest joint.
A lateral elbow is bent: | 90 degrees | 45 degrees | 0 degrees | 120 degrees | Shoulder, elbow and wrist are at the same height.
Seeing the POSTERIOR fat pad on a lateral elbow suggests: | A hidden fracture | A normal elbow | Arthritis only | Wrong marker | Swelling in the joint pushes it out.
The LATERAL (external) oblique elbow shows the: | Radial head and neck without overlap | Coronoid process | Olecranon | Ulnar shaft | Turn the arm outward 45 degrees.
The MEDIAL (internal) oblique elbow shows the: | Coronoid process | Radial head | Capitulum alone | Greater tubercle | The palm faces down.
The patient can't straighten the elbow. For the AP, take: | Two images: forearm flat, then humerus flat | One lateral | Only a Coyle | A PA hand | This is the AP partial flexion series.
The Coyle method is for: | Trauma to the radial head or coronoid | Wrist fractures | Shoulder dislocation | Bone age | It's an axial lateral for people who can't do obliques.
Coyle for the RADIAL HEAD: elbow bent 90 degrees, CR 45 degrees: | Toward the shoulder | Away from the shoulder | Toward the feet only | Not angled | For the coronoid, bend 80 degrees and angle away from the shoulder.
AP humerus: the epicondyles are: | Parallel to the receptor | Perpendicular to the receptor | At 45 degrees | Not important | The greater tubercle is seen on the outer side.
Lateral humerus: the epicondyles are: | Perpendicular to the receptor | Parallel to the receptor | At 45 degrees | Not important | The lesser tubercle is seen toward the body.
The humerus may be broken. For the AP you should: | Leave the arm in neutral | Turn it outward | Turn it inward | Raise it overhead | Don't rotate an injured arm.
A transthoracic lateral humerus is used when: | The injured arm can't be moved | The patient can do any position | The hand hurts | Contrast is used | Raise the good arm. Shallow breathing blurs the ribs.
Which bone is on the thumb side of the forearm? | Radius | Ulna | Humerus | Scaphoid | The ulna is on the little finger side.
The "funny bone" bump of the ulna is the: | Olecranon | Coronoid | Capitulum | Radial notch | It fits into the olecranon fossa when the elbow is straight.
The capitulum joins with the: | Radial head | Ulna | Scapula | Clavicle | The trochlea joins with the ulna.
AP elbow is centered at the: | Mid elbow joint, about 3/4 inch below the epicondyles | Wrist | Mid humerus | Olecranon tip only | The arm is straight with the palm up.
`);
mission("proc", "Shoulder girdle", ["Shoulder rotation views", "Lawrence, Grashey, scapular Y, Neer", "Scapula AP and lateral", "AC joints with and without weights"], `
AP shoulder in EXTERNAL rotation shows which tubercle in profile? | Greater | Lesser | Neither | Radial | It's on the outer side of the humeral head.
AP shoulder in INTERNAL rotation shows which tubercle in profile? | Lesser | Greater | Neither | Ischial | It points toward the body.
Shoulder trauma: which AP rotation is safe? | Neutral, as is | External | Internal | Overhead | Don't rotate a possible fracture or dislocation.
The Grashey view shows: | An open glenohumeral joint | The AC joint | The clavicle | The coronoid | Rotate the body 35 to 45 degrees toward the injured side.
The scapular Y is best for: | Finding the direction of a dislocation | Bone age | The clavicle | The elbow | The humeral head should sit over the center of the Y.
On a scapular Y, an ANTERIOR dislocation puts the head: | Under the coracoid | Under the acromion | Over the center | Above the clavicle | Posterior dislocations sit under the acromion.
Most shoulder dislocations are: | Anterior | Posterior | Superior | Lateral | About 95%.
The Neer view shows the: | Supraspinatus outlet | Glenoid from the front | SC joint | Radial head | Scapular Y position with a 10 to 15 degree caudad angle.
The Lawrence is an: | Inferosuperior axial of the shoulder | AP of the clavicle | Oblique of the hand | Axial of the calcaneus | The arm is out to the side, with a horizontal beam into the armpit.
For the superior-inferior axial shoulder, the patient usually: | Sits and leans over the receptor | Lies face down | Stands with weights | Raises both arms | The CR comes down through the shoulder joint.
For an AP scapula, the arm is: | Raised out to the side 90 degrees | Across the chest | Behind the back | Straight down, turned in | This pulls the scapula away from the ribs.
On a good lateral scapula, the body is: | Free of the ribs | Over the ribs | Over the spine | Not visible | Its borders overlap each other.
AC joints are imaged: | Upright, both sides, with and without weights | Lying down, one side | Prone | Sitting with barium | Weights show a separation.
How should AC weights be used? | Strapped to the wrists | Gripped tightly in the hands | Put on the shoulders | Hung from the neck | Gripping tightens muscles and can hide the injury.
Before using weights, first check that there's no: | Fracture | Freckle | Tan | Arthritis | Take the image without weights first.
The shoulder joint is formed by the humeral head and the: | Glenoid cavity | Acetabulum | Acromion | Sternum | It's a ball-and-socket joint.
The scapular spine ends at the: | Acromion | Coracoid | Glenoid | Inferior angle | The acromion meets the clavicle at the AC joint.
`);
mission("proc", "Foot and ankle", ["Toes", "Foot and weight-bearing foot", "Calcaneus", "Ankle: AP, mortise, lateral, oblique, stress, weight bearing"], `
AP axial foot angle: | 10 degrees toward the heel | 10 degrees toward the toes | 40 degrees toward the toes | 0 degrees always | Centered at the base of the third metatarsal.
AP axial toes angle: | 15 degrees toward the heel | 40 degrees toward the heel | 15 degrees toward the toes | 25 degrees sideways | It opens the joints. A 15-degree wedge works too.
Medial oblique foot rotation: | 30 degrees | 10 degrees | 60 degrees | 90 degrees | It shows the cuboid, sinus tarsi and base of the fifth metatarsal.
For the lateral of one toe, you should: | Hold the other toes out of the way | Superimpose all toes | Use a grid | Stand the patient | Use tape or gauze.
Weight-bearing feet are done to show the: | Arches and alignment under load | Bone age | Swelling only | Toenails | Take AP axial and lateral with weight on both feet.
How many bones are in the foot? | 26 | 14 | 20 | 33 | 7 tarsals, 5 metatarsals and 14 phalanges.
Largest tarsal bone: | Calcaneus | Talus | Navicular | Cuboid | It's the heel bone.
Plantodorsal axial calcaneus angle: | 40 degrees cephalad | 10 degrees cephalad | 20 degrees caudad | 0 degrees | Foot flexed to a right angle. The dorsoplantar version is 40 degrees caudad.
Lateral calcaneus is centered: | 1 inch below the medial malleolus | At the toes | At the knee | At the third metatarsal | Include the ankle joint.
Mortise view of the ankle: | Rotate leg and foot 15 to 20 degrees inward | Rotate 45 degrees outward | No rotation | Rotate 90 degrees | All three sides of the joint space are open.
The 45-degree medial oblique ankle shows the: | Distal tibiofibular joint | Heel | Toes | Knee | It opens the space between tibia and fibula.
On a true AP ankle, which part of the joint is NOT open? | The lateral side | The medial side | The top | All are open | The fibula overlaps the talus. That's why the mortise view exists.
AP stress ankle images look for: | Torn ligaments | Bone age | Gout | Foreign bodies | The joint space widens when a ligament is torn.
Who should apply the stress for these images? | The provider or trained person, with protection | A visitor | The patient's child | No one ever | Follow your department's policy.
Weight-bearing ankle views (AP, lateral, mortise) check: | Alignment and joint space under load | Lung fields | Skin | Bone marrow | Balance weight on both feet.
The inner ankle bump is part of the: | Tibia | Fibula | Talus | Calcaneus | Medial malleolus. The lateral malleolus is the fibula.
Lateral ankle positioning: | Foot flexed to 90 degrees, malleoli lined up | Toes pointed down | Leg turned 45 degrees | Knee straight up | Include the base of the fifth metatarsal.
A Jones fracture is at the: | Base of the fifth metatarsal | Heel | Big toe | Talus | The medial oblique foot shows it well.
`);
mission("proc", "Lower leg, knee and patella", ["Tibia and fibula", "Knee: AP, lateral, obliques, weight bearing", "Tunnel views: Holmblad, Camp Coventry, Rosenberg, Beclere", "Patella: PA, lateral, Merchant, Settegast"], `
A tibia/fibula doesn't fit on the receptor. Try: | Turning the receptor diagonally | Leaving off a joint | Shortening SID to 20 inches | Bending the ankle | If it still doesn't fit, take two overlapping images.
Lateral knee is bent: | 20 to 30 degrees | 90 degrees | 0 degrees | 60 degrees | More bending tightens the muscles and hides fluid.
Lateral knee CR angle: | 5 to 7 degrees cephalad | 5 to 7 degrees caudad | 20 degrees caudad | 0 degrees | It keeps the medial condyle from covering the joint space.
AP knee on a THIN patient (under 19 cm at the ASIS): | 3 to 5 degrees caudad | 3 to 5 degrees cephalad | 15 degrees cephalad | 25 degrees caudad | 19 to 24 cm: 0 degrees. Over 24 cm: 3 to 5 cephalad.
AP knee is centered: | 1/2 inch below the patella's apex | At the top of the patella | Mid thigh | At the ankle | That's the level of the joint.
Which knee oblique shows the fibular head clear of the tibia? | Medial (internal) | Lateral (external) | AP | Tangential | Rotate 45 degrees.
The LATERAL (external) oblique knee best shows the: | Medial femoral and tibial condyles | Fibular head | Patella from above | Ankle | The fibula overlaps the tibia here.
Weight-bearing AP knees show: | Joint space loss from arthritis | Fractured patella best | Bone age | Gout only | Take both knees together.
Tunnel views show the: | Intercondylar fossa | Popliteal artery | Fibular shaft | Tibial shaft | They look for loose bodies and joint damage.
Holmblad: the patient is: | Kneeling, with the knee bent about 70 degrees | Lying face up | Sitting with legs hanging | On the side | PA axial, with the CR perpendicular.
Camp Coventry: the patient is: | Prone, with the knee bent 40 to 50 degrees | Standing | Supine with straight legs | Kneeling | The CR is angled to match, perpendicular to the lower leg.
Rosenberg: | Standing PA, knees bent 45 degrees, CR 10 degrees caudad | Prone, CR 45 degrees | Supine, CR 30 degrees caudad | Sitting lateral | It shows early joint space loss.
Beclere is a tunnel view taken: | AP axial | PA axial | Lateral | Tangential | Supine, for people who can't lie prone or kneel.
Merchant: | Supine, knees bent 45 degrees, CR 30 degrees caudad | Prone, knee bent 90 degrees | Standing PA | Kneeling | It shows both patellas and their joints in a relaxed position.
Settegast should NOT be done with: | A suspected transverse patella fracture | Arthritis | A child | A tall patient | Bending the knee 90 degrees could pull the pieces apart.
Why PA for the patella? | It's closer to the receptor | It hides the femur | It needs contrast | It bends the knee | Less OID, sharper detail.
Lateral patella is bent only: | 5 to 10 degrees | 45 degrees | 90 degrees | 120 degrees | Prevents pulling fracture pieces apart.
The patella is the body's largest: | Sesamoid bone | Long bone | Tarsal | Flat bone | It sits inside a tendon.
The weight-bearing bone of the lower leg: | Tibia | Fibula | Talus | Patella | The fibula is on the outer side.
`);
mission("proc", "Femur, surveys and tough patients", ["Femur AP and lateral", "Long bone measurement", "Bone survey", "Arthrography, injection and aspiration", "Adapting for trauma, size, age and mobility"], `
How are femur images usually taken? | Two overlapping images to include hip and knee | One image of the middle | Only the hip | Only the knee | Both joints must be shown.
For an AP femur that includes the hip (no trauma), rotate the leg: | 10 to 15 degrees inward | 45 degrees outward | 90 degrees | 30 degrees outward | The femoral neck shows at full length.
A femur fracture is suspected. For the lateral: | Use a cross-table horizontal beam | Roll the patient onto the leg | Bend the knee fully | Skip it | Move the tube and not the patient.
Long bone measurement checks for: | A difference in leg length | Bone density | Joint fluid | Gout | Hips, knees and ankles are imaged with a ruler, or stitched.
During long bone measurement the patient must: | Not move between exposures | Walk between images | Cross their legs | Bend both knees | Any movement ruins the measurement.
A bone survey for cancer looks for: | Spread to the bones (metastasis) | Bone age | Sinusitis | Leg length | It covers most of the skeleton.
A bone survey for suspected child abuse should have: | Separate, detailed images of each area | One image of the whole baby | Only the skull | Only the painful part | Fractures at different healing stages are a warning sign.
You suspect child abuse. You must: | Report it, following policy and the law | Ask the parents to confess | Ignore it | Post about it | Health care workers are mandated reporters.
Arthrography shows: | Soft tissues inside a joint | The lungs | The spinal cord | Bile ducts | Contrast is injected into the joint space.
Before a joint injection, the skin must be: | Cleaned using sterile technique | Left as is | Covered in barium | Warmed only | Joint infections are serious.
Joint aspiration means: | Drawing fluid out | Injecting contrast | Breathing in food | Taping the joint | The fluid may be sent to the lab.
How many views, at minimum, for a bone injury? | Two, at right angles | One | Two, the same way | Six | A break can be invisible from one side.
The main rule for trauma imaging: | Move the tube and receptor instead of the patient | Always sit the patient up | Remove splints yourself | Use AP only | You still need two views at 90 degrees.
The most common body build (about half of people): | Sthenic | Hypersthenic | Asthenic | Hyposthenic | Hypersthenic is the largest and asthenic the thinnest.
For a patient with obesity, find landmarks using: | Bony points such as the jugular notch and symphysis | Skin folds | The belly button | A guess | Bones don't shift the way soft tissue does.
A patient with a severely curved upper back needs a chest X-ray. Try: | Sitting or an AP, adjusted for comfort | Forcing them flat | Skipping it | A prone lateral | Adapt the position, but keep the CR and receptor aligned.
The longest and strongest bone: | Femur | Tibia | Humerus | Fibula | Its large outer bump is the greater trochanter.
When you check a finished image, "tube-part-receptor alignment" means: | All three are lined up, so nothing is cut off or distorted | The tube is cool | The part is painted | The receptor is new | Most repeats come from positioning.
A radiolucent object, such as wood in soft tissue, is best shown with: | Soft tissue technique, maybe ultrasound | Very high kVp | Barium by mouth | A bone survey | Mark the entry point on the skin.
`);
