// Links indicate functional relationships. A connection can involve several relays.
function area(name,latin,color,simple,detail,links,impact,practice) {
  return {name,latin,color,simple,detail,links:links.split(' '),impact,practice}
}
export const regions = {
  frontal:area('Frontal lobe','Lobus frontalis','#ff9466',
    'This part sits behind your forehead. It helps you plan how to reach for a ball and move your arm.',
    'Networks near the front help you weigh your options. Fibers from the motor strip farther back descend to the brainstem and spinal cord. Each hemisphere controls many movements of the opposite hand.',
    'parietal striatum thalamus brainstem',
    'Depending on the site of injury, a person may feel weak on the opposite side or have trouble producing words or changing plans.',
    'Learn two moves in a row. Now swap them. Count your mistakes to see how you improve at this task.'),
  parietal:area('Parietal lobe','Lobus parietalis','#62b8ef',
    'When a ball touches your hand, this area near the top of your head helps you feel where it touched you.',
    'Just behind the central sulcus, the sensory cortex receives signals from the opposite side of the body through the thalamus. Areas farther back combine sight with a sense of where your limbs are.',
    'thalamus frontal occipital',
    'Damage on the right can make it hard to notice objects on the left. This is called spatial neglect.',
    'Close your eyes. Can you tell two large, safe objects apart by touch? Touch and memory networks work together.'),
  temporal:area('Temporal lobe','Lobus temporalis','#49cbb3',
    'This area above your ear helps you recognize sounds and understand what people say.',
    'The upper surface of the temporal lobe receives sound signals. Lower areas help identify objects you see. Structures on the inner side help form new memories.',
    'thalamus hippocampus amygdala occipital',
    'Injury toward the back of the temporal lobe on the side dominant for language can make speech hard to understand.',
    'Listen to a tune and gently tap its rhythm on a table. Try a different rhythm. Which one was easier to get right?'),
  occipital:area('Occipital lobe','Lobus occipitalis','#bd95fa',
    'This part at the back of your head uses messages from your eyes to help you see lines and colors.',
    'The primary visual cortex lies around the calcarine sulcus on the inner surface of each hemisphere. The right side maps the left visual field. The left side maps the right visual field.',
    'thalamus temporal parietal',
    'Damage in one hemisphere may cause a person to lose the same side of the visual field in both eyes.',
    'Spot the differences between two similar pictures. You use sight and attention together. Finding them faster tells you how well you do at this game.'),
  cerebellum:area('Cerebellum','Cerebellum','#f4c46c',
    'Low at the back of your brain, this part helps you close your hand at just the right time to catch a ball.',
    'The cerebellum receives sensory signals and copies of movement plans through the spinal cord and brainstem. Its deep nuclei send signals to the thalamus and brainstem to help fine-tune movement.',
    'brainstem thalamus frontal',
    'Injury to one side of the cerebellum may make the hand on that side overshoot a target or fall short.',
    'Sit down and slowly touch a spot with one finger. How close do you get each time? Aim for accuracy first.'),
  brainstem:area('Brainstem','Truncus encephali','#f48aa1',
    'The brainstem joins your brain to the spinal cord in your back. It helps you breathe even while you sleep.',
    'The midbrain, pons and medulla make up the brainstem. It contains pathways running up and down, many cranial nerve nuclei and networks that help keep you awake.',
    'cerebellum thalamus frontal',
    'Many pathways run close together here. A small injury can affect the face, the body and swallowing at the same time.',
    'Count a few breaths. Keep breathing normally. You are observing your breathing. Counting breaths has no known effect on the size of breathing centers.'),
  insula:area('Insula','Cortex insularis','#fa82bc',
    'This area hides in a deep fold on the side of your brain. It helps you notice tastes and feelings inside your body.',
    'The insula lies deep in the lateral sulcus, covered by parts of the frontal, parietal and temporal lobes. Its networks help process taste, sense signals from organs and direct attention.',
    'thalamus cingulate amygdala',
    'An injury here may alter taste or the way a person senses changes inside the body.',
    'How does feeling thirsty differ from having a dry mouth? Try putting each feeling into words.'),
  cingulate:area('Cingulate cortex','Gyrus cinguli','#88d99d',
    'This strip runs along the inside of each half of your brain. It helps you focus again when you spot a mistake.',
    'The cingulate cortex curves above the corpus callosum. Its front portion helps select actions and coordinate bodily responses. Its back portion belongs to networks for memory and navigation.',
    'frontal insula hippocampus',
    'Extensive damage to the front of this area on both sides can make it hard to start an activity without prompting.',
    'When you make a mistake, pause and say the rule again. See whether you make the same mistake on your next try.'),
  thalamus:area('Thalamus','Thalamus','#ffd16c',
    'Two small areas near the middle of your brain send messages from your eyes, ears and skin to different places.',
    'Different groups of cells, called nuclei, serve different circuits. The lateral geniculate nucleus relays sight and the medial geniculate nucleus relays sound. Smell can reach its first cortical targets without a stop in the thalamus.',
    'occipital temporal parietal cerebellum',
    'The effects depend on the nucleus involved. They can include loss of sensation, pain or changes in alertness.',
    'Listen to a sound. First notice where it comes from. Then listen for how high or low it is. How did your attention shift?'),
  hippocampus:area('Hippocampus','Hippocampus','#6ee1ca',
    'You have one deep inside each temporal lobe. They help you remember where you left your ball.',
    'The entorhinal cortex brings together information from several senses and passes it to the hippocampus. Circuits through the dentate gyrus, CA3 and CA1 help distinguish events and link them to one another.',
    'temporal amygdala cingulate',
    'Damage on both sides can make it hard to form lasting memories of new events. A person may still learn certain skills.',
    'Remember where three objects are in a room. Try again after a break. Your score measures recall on this task. It cannot tell you the size of your hippocampus.'),
  amygdala:area('Amygdala','Corpus amygdaloideum','#ff8a74',
    'When you hear a sound that matters to you, this area helps you turn your attention to it.',
    'The amygdala is a group of nuclei in front of the hippocampus. It helps you learn what sensory cues mean. Signals to the hypothalamus and brainstem help your body respond.',
    'hippocampus temporal brainstem insula',
    'Injury can change how a person recognizes emotional cues or learns which signals are important.',
    'Think of a story. What surprised you? Many parts of your brain work together when you feel an emotion.'),
  striatum:area('Basal ganglia','Nuclei basales','#a997ff',
    'These groups of cells help you choose a move and start it. They also help a move feel familiar as you practice.',
    'The striatum receives signals from the cortex. The internal pallidum and other output nuclei form loops back to the cortex through the thalamus. The model groups the caudate, putamen, pallidum and nucleus accumbens together.',
    'frontal thalamus brainstem',
    'Changes in different circuits can slow movement or cause movements a person did not intend to make.',
    'Tap a short pattern with your fingers. Repeat it a few times. Tomorrow, see how much of the pattern you remember.'),
  callosum:area('Corpus callosum','Corpus callosum','#eee1b5',
    'This thick band of fibers carries messages between the two halves of your brain.',
    'The corpus callosum contains myelinated axons that cross the midline. Different parts connect different cortical areas. The thick back end, called the splenium, helps the hemispheres share visual information.',
    'frontal parietal temporal occipital',
    'A break in these fibers can keep information learned by one hemisphere from reaching the other during certain tasks.',
    'Tap the table gently, first with one hand and then the other. Many networks help your two hands work together.')
}

function path(title,icon,rows) {
  return {title,icon,steps:rows.map(([label,text,region])=>({label,text,region}))}
}
export const routes = [
  path('Vision','Eye',[
    ['Retina','Rods and cones turn light into electrical changes. Other retinal cells pass the signal to ganglion cells.','retina'],
    ['Optic nerve','Ganglion cell fibers leave the eye. At the optic chiasm, fibers from the half of each retina nearest the nose cross to the other side.','optic'],
    ['Thalamus','The optic tract reaches the lateral geniculate nucleus. Fibers leaving this nucleus form the optic radiation.','lgn'],
    ['Visual cortex','The primary visual cortex (V1) on the inner surface of the occipital lobe maps the opposite half of the visual field.','pericalcarine'],
    ['Recognizing objects','One pathway leads to the lower temporal lobe and helps identify what you see. Another runs in parallel toward the parietal lobe.','temporal']
  ]),
  path('Hearing','Ear',[
    ['Ear','The eardrum and three tiny bones carry vibrations to the cochlea. Inner hair cells release a chemical messenger onto nerve endings.'],
    ['Brainstem','Cranial nerve VIII carries signals to the cochlear nuclei. Pathways on both sides reach the inferior colliculus. Some pass through the superior olivary complex.','brainstem'],
    ['Thalamus','The medial geniculate nucleus sends signals to the auditory cortex.','thalamus'],
    ['Auditory cortex','In the temporal lobe, different sound frequencies map to different places. The cortex combines information from both ears.','temporal']
  ]),
  path('Fine touch','Hand',[
    ['Fingertip','Pressure activates receptors in the skin. The cell body of the sensory neuron sits in a dorsal root ganglion.'],
    ['Spinal cord','Fine touch signals from your hand travel up the same side of the spinal cord in a bundle called the cuneate fasciculus.'],
    ['Medulla','The signal passes to a second neuron in the cuneate nucleus. Its axon crosses the midline and joins the medial lemniscus.','brainstem'],
    ['Thalamus','The ventral posterolateral (VPL) nucleus relays signals from the body to the sensory cortex.','thalamus'],
    ['Sensory cortex','The front of the parietal lobe helps locate touches on the opposite side of the body.','parietal']
  ]),
  path('Pain and temperature','Thermometer',[
    ['Skin','Free nerve endings can respond to intense heat and other signals of potential tissue damage.'],
    ['Spinal cord','The signal passes to another neuron in the dorsal horn. Its axon usually crosses through the anterior white commissure within a few spinal segments.'],
    ['Ascending pathway','The anterolateral system carries signals up through the brainstem. Some branches reach networks involved in alertness.','brainstem'],
    ['Thalamus','Different nuclei tell cortical networks where the stimulus came from and how much it matters.','thalamus'],
    ['Feeling pain','The insula, cingulate cortex and sensory cortex all contribute to pain. The experience depends on several interacting networks.','insula']
  ]),
  path('Move your hand','Move',[
    ['Choose a target','Parietal areas help work out where your hand is in relation to your target.','parietal'],
    ['Plan a move','Premotor areas and the motor cortex help generate signals that travel down toward the spinal cord.','frontal'],
    ['Crossing over','Corticospinal fibers pass through the internal capsule, midbrain and pons. Most cross to the opposite side in the lower medulla.','brainstem'],
    ['Spinal cord','The fibers reach motor neurons in the anterior horn of the cervical spinal cord, either directly or through interneurons.'],
    ['Hand muscle','Motor nerve endings release acetylcholine. It activates nicotinic receptors on muscle fibers, starting the steps that make the muscle contract.']
  ]),
  path('Balance','Scale',[
    ['Inner ear','The semicircular canals sense turning. The otolith organs sense acceleration in a straight line and how your head tilts relative to gravity.'],
    ['Vestibular nuclei','The vestibular branch of cranial nerve VIII carries balance signals to the brainstem. Some fibers go straight to the cerebellum.','brainstem'],
    ['Cerebellum','The cerebellum compares these signals with sight and body position. It helps adjust your response through the vestibular nuclei.','cerebellum'],
    ['Eyes and body','Brainstem circuits send commands to eye muscles and, through the spinal cord, to muscles that help you stay upright.','brainstem']
  ]),
  path('Smell','Wind',[
    ['Nose','Odor molecules activate receptors on sensory neurons high in the nose.'],
    ['Olfactory bulb','The first connections form in tiny clusters called glomeruli. Axons of mitral and tufted cells then join the olfactory tract.'],
    ['Piriform cortex','Smell signals can reach their first cortical targets without going through the thalamus. Part of the piriform cortex lies in the temporal lobe.','temporal'],
    ['Making associations','Connections between smell circuits and the amygdala help scents take on emotional meaning.','amygdala']
  ]),
  path('Taste','Utensils',[
    ['Taste bud','Taste cells respond to dissolved substances. Sensory fibers in cranial nerves VII, IX and X carry the signals.'],
    ['Brainstem','These fibers pass their signals to neurons in the upper part of the nucleus of the solitary tract.','brainstem'],
    ['Thalamus','The small-cell division of the ventral posteromedial (VPM) nucleus relays taste signals to the cortex.','thalamus'],
    ['Taste cortex','The front of the insula and the frontal operculum help you taste. Smell also shapes the flavor of food.','insula']
  ])
]

export const journey = [
  ['From eye to brain','Picture a red ball. Light bounces off the ball and into your eye. How does your brain know what you see?',null],
  ['Light comes in','Light passes through a clear window at the front of your eye. This window is called the cornea.','cornea'],
  ['A clear picture','A little lens inside your eye helps focus a picture of the ball on the back of your eye.','lens'],
  ['Light becomes a message','A thin layer called the retina lines the back of your eye. Tiny cells there sense the light. Now a message can travel.','retina'],
  ['Leaving the eye','An optic nerve runs from the back of each eye. Tiny fibers inside it carry messages from the retina.','optic'],
  ['The paths meet','The two paths meet in the middle. Some fibers cross to the other side. Others stay on the same side.','chiasm'],
  ['A stop in the brain','The message reaches a part of the brain called the thalamus. A small group of cells there passes the message on.','lgn'],
  ['To the back','Fibers spread out like a fan. They carry the message to the back of your brain.','radiation'],
  ['Find the edges','Point to the back of your head. The part of your brain here helps you see the edges of the ball.','pericalcarine'],
  ['Your turn','Which lobe did the message from your eyes reach? Tap it on the model.','occipital'],
  ['It’s a ball!','You found it! The occipital lobe helps you see. It works with other areas to help you recognize the ball and find it.','occipital']
].map(([title,text,region])=>({title,text,region}))

export const challenges = [
  ['occipital','Sight','Which lobe uses messages from your eyes to help you see?','Look for the purple area at the back of your head.'],
  ['temporal','Hearing','A bird is singing. Which lobe helps you hear its song?','Find the green area above your ear.'],
  ['parietal','Touch','You are holding a ball. Which lobe helps you feel where the ball touches your hand?','Find the blue area near the top of your head.'],
  ['frontal','Movement','You decide to wiggle your fingers. Which lobe helps you start that move?','Find the orange area behind your forehead.']
].map(([region,title,text,hint])=>({region,title,text,hint}))

const o=(name,latin,color,simple,detail,links)=>({name,latin,color,simple,detail,links:links.split(' ')})
export const ocular = {
  eye:o('Eye','Bulbus oculi','#91d6f7',
    'Your eye takes in light. A thin layer at the back senses it and starts a message to your brain.',
    'The retina and optic nerve belong to the central nervous system. The retina develops from a small pouch that grows out of the forebrain. Two clear structures, the cornea and lens, focus the light.',
    'cornea iris lens retina disc optic'),
  optic:o('Optic nerve','Nervus opticus · II','#ffc579',
    'Tiny fibers carry messages from the back of your eye to your brain.',
    'The axons of retinal ganglion cells meet at the optic disc. Once they leave the eye, cells called oligodendrocytes wrap the axons in myelin. Each optic nerve carries signals from one eye.',
    'disc chiasm'),
  chiasm:o('Optic chiasm','Chiasma opticum','#fa918e',
    'The paths from your eyes meet here. Some fibers cross to the other side.',
    'Fibers from the half of each retina nearest the nose cross the midline. Fibers from the half nearest the temple stay on the same side. The right hemisphere receives the left visual field, and the left receives the right.',
    'optic tract'),
  tract:o('Optic tract','Tractus opticus','#f5b085',
    'Imagine a ball on your left. Messages about it from both eyes now travel along the same path.',
    'After the chiasm, each optic tract carries signals from both eyes about the opposite half of the visual field. Most fibers end in the lateral geniculate nucleus of the thalamus. Others help control responses such as the pupil’s reaction to light.',
    'chiasm lgn brainstem'),
  lgn:o('Lateral geniculate nucleus','Corpus geniculatum laterale · LGN','#ffe07d',
    'Deep inside your brain, a small part of the thalamus receives messages from your eyes.',
    'The lateral geniculate nucleus (LGN) sits near the outer back edge of the thalamus. Signals from each eye reach separate layers of cells. The LGN also receives feedback from the visual cortex.',
    'tract thalamus radiation'),
  radiation:o('Optic radiation','Radiatio optica','#a9dcff',
    'These fibers spread out like a fan and carry messages to the back of your brain.',
    'Lower fibers loop forward through the temporal lobe and carry the upper visual field. Upper fibers pass through the parietal lobe and carry the lower visual field. Both sets reach the cortex around the calcarine sulcus.',
    'lgn pericalcarine occipital'),
  iris:o('Iris','Iris','#6ddbc2',
    'This is the colored ring in your eye. The opening in the middle can grow bigger or smaller.',
    'The opening is called the pupil. In bright light, a circular muscle in the iris makes the pupil smaller. A radial muscle makes it larger. These muscles control how much light enters the eye.',
    'cornea lens brainstem'),
  cornea:o('Cornea','Cornea','#89cdff',
    'This clear window at the front of your eye lets light in and bends it.',
    'Light travels at different speeds in air and in the cornea. The difference in their refractive indices gives the eye most of its focusing power.',
    'iris lens'),
  lens:o('Lens','Lens crystallina','#98eff1',
    'The lens focuses light like a magnifying glass. It changes shape when you look at something close.',
    'To focus up close, the ciliary muscle contracts. This loosens the fibers that pull on the lens. The lens becomes rounder and gains focusing power. This adjustment is called accommodation.',
    'iris retina'),
  retina:o('Retina','Retina · Light-sensitive layer','#ff936e',
    'This thin layer lines the back of your eye. It holds tiny cells that sense light.',
    'The retina is part of the central nervous system. Light changes the electrical state of rods and cones. Bipolar cells relay signals to ganglion cells, whose axons form the optic nerve.',
    'lens disc optic'),
  disc:o('Optic disc','Discus nervi optici','#ffd475',
    'Tiny fibers leave your eye here. This small spot has no cells that sense light.',
    'The optic disc is where ganglion cell axons come together. There are no rods or cones here, so each eye has a small, natural blind spot in its visual field.',
    'retina optic')
}
