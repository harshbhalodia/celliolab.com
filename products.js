// Product catalogue. Prices in CAD, before taxes and shipping. Illustrative only.
// Colour indexes refer to the swatches below and the matching reel-N.webp files.
const colours = [
  ['Ember Orange','#ff620e'],['Lagoon Teal','#008786'],['Lilac','#d7abe8'],
  ['Cobalt Blue','#214ab4'],['Carbon Black','#242427'],['Porcelain White','#fafafa']
];
const products = [
 {id:'pla',name:'Cellio PLA Core',family:'PLA',tag:'Everyday',price:19.99,colours:[0,1,3,4,5,2],
  use:'Classroom models, display pieces and first prototypes.',
  check:'Check spool clearance and the filament diameter your printer accepts. For a low-gloss finish, compare PLA Matte.'},
 {id:'petg',name:'Cellio PETG Tough',family:'PETG',tag:'Functional',price:22.99,colours:[1,0,3,4,5],
  use:'Workshop organisers, brackets and functional prototypes.',
  check:'Confirm that your build surface and printer profile support PETG. Test a small part for fit before a long run.'},
 {id:'matte',name:'Cellio PLA Matte',family:'PLA',tag:'Low gloss',price:23.99,colours:[2,4,5,0,1,3],
  use:'Presentation models, miniature architecture and decorative pieces with a soft, low-gloss surface.',
  check:'Ask for a colour sample if you need to match an existing print. Surface appearance depends on the print profile.'},
 {id:'tpu',name:'Cellio TPU 95A',family:'TPU',tag:'Flexible',price:32.99,colours:[3,4,5],
  use:'Flexible grips, bumpers and protective sleeves.',
  check:'Check that the extruder and feed path support flexible filament. Include your feeder model in the quote.'},
 {id:'cf',name:'Cellio PA6-CF',family:'Nylon',tag:'Engineering',price:59.99,colours:[4],
  use:'Stiff jigs, fixture prototypes and tooling trials. Carbon-fibre reinforced nylon.',
  check:'Check for an abrasion-resistant nozzle, drying requirements and a suitable nylon profile. Request a grade data sheet before specifying a part.'},
 {id:'bundle',name:'Cellio PLA Colour Pack',family:'Bundles',tag:'Mix your own',price:89.99,spec:'5 × 1 kg · 1.75 mm',unit:'pack',
  use:'Choose five PLA Core spools in any combination. Repeat the pack for larger classroom or print-farm requests.',
  check:'Each pack has five spools. Add another pack separately to request a different colour mix.'},
 {id:'plate',name:'Textured PEI Build Plate',family:'Parts',tag:'Build surface',price:29.99,spec:'Spring steel · Textured PEI',options:['256 × 256 mm','300 × 300 mm','320 × 320 mm'],
  use:'A removable textured print surface for compatible magnetic beds.',
  check:'Match the size, alignment tabs and bed type. Supply the exact printer model before ordering.'},
 {id:'hotend',name:'Precision Hotend Kit',family:'Parts',tag:'Replacement',price:39.99,spec:'Three nozzle sizes',options:['0.4 mm','0.6 mm','0.8 mm'],
  use:'Replacement hotend for maintenance or a change in nozzle size.',
  check:'Nozzle diameter alone does not determine compatibility. Include printer make, model and revision.'},
 {id:'dryer',name:'Cellio Dual Spool Dryer',family:'Equipment',tag:'Filament care',price:119.99,spec:'Dual spool · 2 bays',options:['Canada','United States','India'],
  use:'Filament conditioning for two spools. Select your destination for a power and plug compatibility check.',
  check:'Request voltage, certification, spool dimensions and supported drying range for your region.'}
];

const divisions={accessories:'Accessories',robotics:'Mini robots & drones',machines:'Machines & equipment',education:'Education & experiments'};
const existing={pla:['education'],petg:['accessories','machines'],matte:['accessories','education'],tpu:['accessories','robotics'],cf:['robotics','machines'],
  bundle:['education'],plate:['accessories'],hotend:['accessories'],dryer:['machines']};
products.forEach(p=>p.div=existing[p.id]);

// Sourced on request, so no price. To add one: [id, name, type, divisions, description]
[
 ['mcu','ESP32 & controller boards','Boards',['robotics','education','machines'],'Ready-made controllers for connected and programmable builds.'],
 ['driver','Motor & servo driver boards','Boards',['robotics','machines','education'],'Drive DC motors, steppers and servos from your controller.'],
 ['display','Display modules','Boards',['accessories','education','robotics'],'Small screens for status, readings and robot expressions.'],
 ['servo','Servo motors','Motors',['robotics','machines','education'],'Micro and metal-gear servos for joints, grippers and steering.'],
 ['dcmotor','DC & stepper motors','Motors',['robotics','machines'],'Geared DC motors for wheels and steppers for precise motion.'],
 ['dronemotor','Drone motors & speed controllers','Motors',['robotics'],'Propulsion parts matched to your frame and power pack.'],
 ['distance','Distance & motion sensors','Sensors',['robotics','machines','education'],'Obstacle, range and orientation sensing.'],
 ['climate','Climate & soil sensors','Sensors',['education','machines','accessories'],'Temperature, humidity, pressure and soil moisture.'],
 ['camera','Camera modules','Sensors',['robotics','machines'],'Cameras for vision and AI experiments.'],
 ['cables','Cables & connectors','Cables',['accessories','robotics','machines','education'],'USB, jumper and power leads for your boards and modules.'],
 ['power','Power supplies & battery packs','Accessories',['accessories','robotics','machines'],'Power matched to your voltage and current needs.'],
 ['hardware','Wheels, bearings & fasteners','Accessories',['robotics','machines'],'Mechanical parts for moving assemblies.'],
 ['starter','Electronics experiment kit','Kits',['education'],'A parts set built around the concepts you want students to learn.'],
 ['bench','Mini machine & automation builds','Equipment',['machines'],'Compact fixtures and machines designed around one job.']
].forEach(([id,name,family,div,use])=>products.push({id,name,family,div,use,tag:'On request',img:'part.svg',spec:'Sourced to your specification',
  check:'Tell us the model, voltage, size and connector you need. We confirm compatibility, price and lead time in your quote.'}));
