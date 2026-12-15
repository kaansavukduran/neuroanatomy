// These steps describe networks working together. The order illustrates each example and does not imply direct synapses.
export const depths = {
  "frontal": {
    "cue": "There are two pencils on the table. You were going to pick up the blue one, but now you need the red one.",
    "flow": [
      [
        "Change the goal",
        "Your eyes tell you where the pencils are. Areas behind your forehead help you keep the new goal in mind."
      ],
      [
        "Plan the reach",
        "Motor planning areas help work out which way to move your arm to reach the red pencil."
      ],
      [
        "Reach out",
        "Signals from the motor cortex travel down the spinal cord to the muscles of your arm and hand."
      ]
    ],
    "ask": "The pencils are still in the same place. What do you need to change?",
    "options": [
      "Where the pencils are on the table",
      "My plan for reaching out"
    ],
    "answer": 1,
    "why": "A new target changes the path your hand needs to take. Different parts of the frontal lobe help plan and start the movement.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/planning-of-movement/"
  },
  "parietal": {
    "cue": "A button and a round pebble of the same size are in your pocket. Find the button without looking.",
    "flow": [
      [
        "Feel with a fingertip",
        "The rim and the flat face of the button press on different parts of your fingertip."
      ],
      [
        "Map the touch",
        "The sensory cortex in the parietal lobe helps tell which finger feels the pressure and where on that finger it falls."
      ],
      [
        "Put the clues together",
        "As your finger moves, you feel the edge and two small holes. Together they help you recognize the button."
      ]
    ],
    "ask": "Both objects are round. Which clue helps more?",
    "options": [
      "Two holes in the middle",
      "A round outer edge"
    ],
    "answer": 0,
    "why": "One touch tells you about a small patch. Sensory networks combine a series of touches to give you a better sense of the whole shape.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/touch-central-processing/"
  },
  "temporal": {
    "cue": "A friend plays the same tune twice, first slowly and then quickly.",
    "flow": [
      [
        "Listen with the ear",
        "Cells in your inner ear respond to the vibrations of different notes."
      ],
      [
        "Find the pattern",
        "In the upper part of the temporal lobe, hearing areas have an orderly map of low and high pitches."
      ],
      [
        "Recognize the tune",
        "Hearing and memory networks compare the order of the sounds with the tune you heard before."
      ]
    ],
    "ask": "What helps you recognize the faster version?",
    "options": [
      "The notes come in the same order",
      "The time between notes stays the same"
    ],
    "answer": 0,
    "why": "The order of high and low notes can stay the same even when the speed changes. Hearing areas work with other parts of the brain to recognize a tune.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-central-processing/"
  },
  "occipital": {
    "cue": "A stick casts a straight, upright shadow on a wall. Imagine tipping the stick sideways.",
    "flow": [
      [
        "Start in the eye",
        "The border between light and shadow changes how cells respond in the retina at the back of your eye."
      ],
      [
        "Notice the direction",
        "Signals travel through the thalamus to the occipital lobe. Some visual neurons respond more strongly to upright edges, others to horizontal edges."
      ],
      [
        "See the change",
        "As the shadow turns, a different set of cells responds most strongly. This helps you notice the new angle."
      ]
    ],
    "ask": "Even if the shadow stays the same length, what has changed?",
    "options": [
      "The length of the stick",
      "The direction of the edge"
    ],
    "answer": 1,
    "why": "Some neurons in the primary visual cortex are especially sensitive to edges at particular angles. Detecting these angles is an early step in seeing shapes.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/vision-central-processing/"
  },
  "cerebellum": {
    "cue": "You toss a paper ball at a box. It lands just short of the box.",
    "flow": [
      [
        "Predict the result",
        "The cerebellum gets information about the plan for moving your arm. It helps predict what will happen."
      ],
      [
        "Check what happened",
        "Your eyes report where the ball landed. Sensors in your muscles report how your arm moved."
      ],
      [
        "Try again",
        "The difference between what you expected and what happened helps you adjust your arm speed and when you let go."
      ]
    ],
    "ask": "Once the ball has left your hand, how can you use what you learned?",
    "options": [
      "Speed up the ball in the air with my arm",
      "Adjust my next throw"
    ],
    "answer": 1,
    "why": "The cerebellum can also help correct a movement as it happens. Here the ball has already left your hand, so you can use that feedback on the next throw.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/cerebellum/"
  },
  "brainstem": {
    "cue": "Imagine looking at a picture of a cat as you turn your head slightly to the right. You can still see the picture clearly.",
    "flow": [
      [
        "Sense the turn",
        "Fluid-filled canals in the inner ear sense when your head starts to turn."
      ],
      [
        "Reach the brainstem",
        "The vestibular nerve carries the message to the vestibular nuclei in the brainstem. They work with the nuclei that control eye movements."
      ],
      [
        "Steady your gaze",
        "Your eyes turn left relative to your head. This keeps the picture from sliding as much across your retinas."
      ]
    ],
    "ask": "Your head turns right. Which way should your eyes turn to keep looking at the picture?",
    "options": [
      "Left",
      "Right"
    ],
    "answer": 0,
    "why": "This fast adjustment is the vestibulo-ocular reflex. It moves your eyes in the opposite direction to your head.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/vestibular-system/"
  },
  "insula": {
    "cue": "You can taste how sour a lemon is with your eyes closed. How does the message reach you?",
    "flow": [
      [
        "Start on the tongue",
        "Sour juice changes the activity of sensitive cells in the taste buds on your tongue."
      ],
      [
        "Make two stops",
        "Nerves that carry taste reach the brainstem first. Some of the information then goes to the thalamus."
      ],
      [
        "Recognize the taste",
        "Taste areas in and around the insula process the pattern. Smell also helps you recognize the lemon."
      ]
    ],
    "ask": "Which feature of the lemon does this pathway tell you about directly?",
    "options": [
      "Its yellow color",
      "Its sour taste"
    ],
    "answer": 1,
    "why": "Taste cells detect sourness. Seeing yellow takes a visual pathway that starts in the eye.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/taste/"
  },
  "cingulate": {
    "cue": "In a game, you raise your hand when you hear a clap. The rule changes. Now you need to keep your hand on your knee.",
    "flow": [
      [
        "Prepare the old response",
        "When you hear the familiar sound, you get ready to lift your hand."
      ],
      [
        "Choose between actions",
        "The new rule calls for a different action. Networks that include the front and middle parts of the cingulate cortex can become active when two responses compete."
      ],
      [
        "Shift your attention",
        "Forebrain networks help keep the new rule in mind. You can change your response at the next clap."
      ]
    ],
    "ask": "Why might you start to raise your hand even if you heard the sound correctly?",
    "options": [
      "The new rule makes the sound higher",
      "My old response may still be ready"
    ],
    "answer": 1,
    "why": "You have prepared two responses to the same sound. The cingulate cortex belongs to a network that helps adjust attention and behavior.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3044650/"
  },
  "thalamus": {
    "cue": "You see a bicycle light and hear the bell. Follow the sound of the bell.",
    "flow": [
      [
        "Go up from the ear",
        "Signals from the ear pass through the brainstem and reach the inferior colliculus in the midbrain."
      ],
      [
        "Find the relay",
        "Sound signals from the inferior colliculus reach a small group of cells in the thalamus called the medial geniculate nucleus."
      ],
      [
        "Reach the hearing area",
        "This nucleus sends the signals to the primary auditory cortex in the upper part of the temporal lobe."
      ]
    ],
    "ask": "Which part of the thalamus relays the sound of the bell?",
    "options": [
      "The lateral geniculate nucleus, a visual relay",
      "The medial geniculate nucleus"
    ],
    "answer": 1,
    "why": "These two relays have similar names. The medial geniculate nucleus carries sound and the lateral one carries visual information.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-central-processing/"
  },
  "hippocampus": {
    "cue": "Yesterday you did a puzzle with Ece in the park. Today you did the same puzzle with Ada at home.",
    "flow": [
      [
        "Collect details",
        "Different brain areas process the faces you see and the place around you."
      ],
      [
        "Link the event",
        "The hippocampus helps connect these details. You can learn who was there, where you were and what you did as one event."
      ],
      [
        "Recall the day",
        "When someone asks about the park, other details linked to that place may come to mind."
      ]
    ],
    "ask": "Which memory helps you tell the two events apart?",
    "options": [
      "A puzzle is made of pieces",
      "I played with Ece in the park"
    ],
    "answer": 1,
    "why": "A person and a place together point to a particular memory. The general fact about puzzles applies to both days.",
    "source": "https://openstax.org/books/psychology-2e/pages/8-2-parts-of-the-brain-involved-with-memory"
  },
  "amygdala": {
    "cue": "A loud pop comes from the next room. Then you see a balloon has burst.",
    "flow": [
      [
        "Notice the sound",
        "Hearing pathways carry information about the sound. The amygdala helps networks assess how much the event matters to you."
      ],
      [
        "Get ready",
        "Networks involving the hypothalamus and brainstem can make your heart beat faster."
      ],
      [
        "Use a new clue",
        "Seeing the balloon and realizing you are safe can change how you judge the event."
      ]
    ],
    "ask": "What did you learn when you saw where the sound came from?",
    "options": [
      "How loud the sound was",
      "What the sound meant"
    ],
    "answer": 1,
    "why": "The pop is over. What changes is its meaning. The amygdala works with memory and forebrain networks to make this judgment.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/neural-control-of-stress/"
  },
  "striatum": {
    "cue": "You are choosing between two toys. You put the car down and decide to move the train.",
    "flow": [
      [
        "Consider the choices",
        "The cortex sends information about possible movements to the striatum, one of the main entry points to the basal ganglia."
      ],
      [
        "Adjust the circuit",
        "Signals from the basal ganglia hold back some cells in the thalamus. This inhibition can ease for the movement you choose."
      ],
      [
        "Start moving",
        "Communication between the thalamus and motor cortex changes. Pathways from the motor cortex help activate your hand muscles."
      ]
    ],
    "ask": "What can help the chosen movement happen?",
    "options": [
      "The striatum directly contracting a hand muscle",
      "Less inhibition of the thalamus"
    ],
    "answer": 1,
    "why": "Basal ganglia circuits influence which movement you choose. Motor neurons in the spinal cord carry the final command to your hand muscles.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/basal-ganglia/"
  },
  "callosum": {
    "cue": "You hold a sheet of paper with one hand while drawing with the other.",
    "flow": [
      [
        "Use both hands",
        "The left half of the brain plays a major role in fine movements of the right hand. The right half helps guide the left hand."
      ],
      [
        "Cross the middle",
        "The corpus callosum is a large bundle of nerve fibers linking areas of the cortex in the two hemispheres."
      ],
      [
        "Work together",
        "Sharing information helps one hand shift the paper while the other adjusts the pencil."
      ]
    ],
    "ask": "What do the fibers in the corpus callosum connect?",
    "options": [
      "Two fingers of one hand",
      "The two brain hemispheres"
    ],
    "answer": 1,
    "why": "Many networks coordinate the different movements of your hands. The corpus callosum carries information between the two sides of the brain.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/internal-brain-anatomy/"
  },
  "caudalmiddlefrontal": {
    "cue": "A picture shows many fish that look alike. Find the yellow fish and look at its eye.",
    "flow": [
      [
        "Spot possible targets",
        "Visual areas tell you about the colors and positions of the fish. Attention networks in the parietal lobe help pick out important places."
      ],
      [
        "Choose a target",
        "Eye movement areas near the back of the middle frontal gyrus help choose where to look next."
      ],
      [
        "Shift your gaze",
        "Networks in the brainstem coordinate your eye muscles. The yellow fish is now at the center of your view."
      ]
    ],
    "ask": "If you want to find the blue fish next, what should change first?",
    "options": [
      "How my eyes detect light",
      "Where I aim my next glance"
    ],
    "answer": 1,
    "why": "You picked a new spot in the same picture. A quick eye movement from one target to another is called a saccade.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3977704/"
  },
  "lateralorbitofrontal": {
    "cue": "Pressing the blue button always made your toy train whistle. This time you hear nothing.",
    "flow": [
      [
        "Expect a result",
        "You learned that pressing the button makes a sound. As you reach for it, you expect a whistle."
      ],
      [
        "Notice what is missing",
        "The fun sound you expected never comes. A region above the outer part of the eye socket can help detect this change."
      ],
      [
        "Update your guess",
        "If the train stays quiet after more tries, you change what you expect the button to do."
      ]
    ],
    "ask": "Why might the same silence go unnoticed another time?",
    "options": [
      "Silence always creates the same expectation",
      "I might not be expecting a sound then"
    ],
    "answer": 1,
    "why": "The clue is the gap between what you expected and what happened. It can influence what you choose next.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7749795/"
  },
  "medialorbitofrontal": {
    "cue": "Imagine eating a slice of melon. The first bite tastes great. Will you want another slice when you are full?",
    "flow": [
      [
        "Recognize the taste",
        "Signals from your tongue reach the insula and nearby areas. You notice the melon is sweet."
      ],
      [
        "Judge its value now",
        "Frontal areas above the inner part of the eye socket help you judge how appealing that taste feels right now."
      ],
      [
        "Decide",
        "Once you are full, the melon may still taste sweet even if you have had enough."
      ]
    ],
    "ask": "If the amount of sugar stayed the same, what might have gone down?",
    "options": [
      "My desire for another slice",
      "The sugar in the melon"
    ],
    "answer": 0,
    "why": "Recognizing a taste and wanting more of it involve different processes. Hunger and fullness can change how much you value the food.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7749795/"
  },
  "paracentral": {
    "cue": "Imagine wearing a sock. You lift your big toe and feel the fabric stretch over it.",
    "flow": [
      [
        "Move your toe",
        "The inner surfaces of the two hemispheres contain areas for the legs and feet. The front of the paracentral lobule helps control movement."
      ],
      [
        "Sense the pressure",
        "Sensors in your foot report the change in pressure. The message travels through the spinal cord and thalamus to the sensory cortex."
      ],
      [
        "Locate the touch",
        "Part of the sensory map of the foot lies at the back of the paracentral lobule. It helps you tell where the sock touches your toe."
      ]
    ],
    "ask": "Which part is more closely involved in feeling the fabric touch your toe?",
    "options": [
      "The motor area at the front",
      "The sensory area at the back"
    ],
    "answer": 1,
    "why": "Movement commands and touch signals use different pathways. The cortical areas for these two jobs in the foot sit close together.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/planning-of-movement/"
  },
  "parsopercularis": {
    "cue": "Say “tap” slowly. Now use the same sounds to say “pat.”",
    "flow": [
      [
        "Pick the sounds",
        "Hearing and language networks help choose which sounds to use. Both words have the same three sounds."
      ],
      [
        "Plan the order",
        "Networks that arrange speech sounds in order include the back part of the inferior frontal gyrus, especially on the left."
      ],
      [
        "Move your mouth",
        "Motor areas and neurons in the brainstem help your lips, tongue and jaw move at the right time."
      ]
    ],
    "ask": "What changed in the plan for saying the second word?",
    "options": [
      "The number of sounds",
      "The order of the sounds"
    ],
    "answer": 1,
    "why": "The “t” and “p” sounds traded places. Planning the order of sounds goes hand in hand with moving the muscles that make them.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8041045/"
  },
  "parsorbitalis": {
    "cue": "“There is a house at the foot of the mountain.” Can a mountain have toes?",
    "flow": [
      [
        "Find the first meaning",
        "The word “foot” may first make you think of a body part. The temporal lobe helps you use what you know about words."
      ],
      [
        "Use a clue",
        "The word “mountain” points you toward another meaning. The lower front part of the left inferior frontal gyrus can help you find a less familiar meaning."
      ],
      [
        "Picture the sentence",
        "Now you can picture a house near the bottom of a mountain. The other words helped you decide what “foot” meant."
      ]
    ],
    "ask": "What does “foot” mean in “the foot of the hill”?",
    "options": [
      "The lower part of the hill",
      "The part of the hill with toes"
    ],
    "answer": 0,
    "why": "Words about a place helped you change your first interpretation. Frontal and temporal areas work together in this search.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4927261/"
  },
  "parstriangularis": {
    "cue": "You are describing a sponge. Someone asks what it does instead of what color it is.",
    "flow": [
      [
        "Recall facts",
        "You know the sponge is yellow, feels soft and soaks up water. Several facts may come to mind at once."
      ],
      [
        "Choose what matters",
        "The triangular part of the inferior frontal gyrus, especially on the left, helps language networks choose the information that fits the question."
      ],
      [
        "Give an answer",
        "This time you pick words that explain how you use the sponge."
      ]
    ],
    "ask": "Which answer tells us what a sponge does?",
    "options": [
      "It soaks up spilled water",
      "It is yellow"
    ],
    "answer": 0,
    "why": "Both facts can be true. The triangular part and its connections help bring the fact that answers this question to mind.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3077429/"
  },
  "precentral": {
    "cue": "Imagine pressing a piano key with your right index finger.",
    "flow": [
      [
        "Start in the motor cortex",
        "Many motor neurons work together in the hand area of the left precentral gyrus. This fold lies just in front of the central sulcus."
      ],
      [
        "Cross to the other side",
        "Most of the descending fibers cross near the lower end of the brainstem. Signals for your hand reach the spinal cord."
      ],
      [
        "Press the key",
        "Motor neurons in the spinal cord send fibers to the muscles. Your finger bends and the key goes down."
      ]
    ],
    "ask": "If you pressed the same key with your left hand, which hemisphere's motor cortex would play the larger role?",
    "options": [
      "Right hemisphere",
      "Left hemisphere"
    ],
    "answer": 0,
    "why": "The motor cortex on the opposite side plays a major role in fine hand movements. Both hemispheres can contribute.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/execution-of-movement/"
  },
  "rostralmiddlefrontal": {
    "cue": "Picture a star, then a heart. Keep those two shapes in mind even when other pictures appear.",
    "flow": [
      [
        "Choose the shapes",
        "Visual areas process the shapes. Knowing which two to remember helps you decide where to pay attention."
      ],
      [
        "Hold them in mind",
        "Frontal networks that include the middle frontal gyrus help keep useful visual information active for a short time."
      ],
      [
        "Notice a new picture",
        "A flower appears. You can notice it and still name the first two pictures in the right order."
      ]
    ],
    "ask": "Which pair were you asked to remember?",
    "options": [
      "Star and heart",
      "Heart and flower"
    ],
    "answer": 0,
    "why": "The flower came later. Attention and working memory helped you hold on to what you needed for the task.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3083493/"
  },
  "superiorfrontal": {
    "cue": "Imagine tapping the table twice and opening your hand without waiting for a signal.",
    "flow": [
      [
        "Decide when to start",
        "No sound tells you when to begin. You choose the moment yourself."
      ],
      [
        "Plan the sequence",
        "The supplementary motor area on the inner surface of the superior frontal gyrus helps prepare movements that you choose to start yourself."
      ],
      [
        "Follow the order",
        "The motor cortex and circuits in the spinal cord help activate your hand muscles in the right order."
      ]
    ],
    "ask": "If you did the same thing when a bell rang, what would change?",
    "options": [
      "Where the starting signal comes from",
      "The number of taps on the table"
    ],
    "answer": 0,
    "why": "The sequence can stay the same. The way planning networks contribute can change depending on whether you start on your own or in response to a sound.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4246659/"
  },
  "frontalpole": {
    "cue": "You are coloring a picture. Remember to show it to your sibling when you put the last pencil away.",
    "flow": [
      [
        "Make a plan",
        "While you do one task, you keep another task in mind for later."
      ],
      [
        "Shift attention",
        "The very front of the frontal lobe helps networks balance your attention between what you are doing now and what you plan to do later."
      ],
      [
        "Spot the cue",
        "Putting the last pencil away reminds you of the other task. Now you can show your picture."
      ]
    ],
    "ask": "Which event tells you that it is time for the next task?",
    "options": [
      "Putting away the last pencil",
      "Picking up the first pencil to start coloring"
    ],
    "answer": 0,
    "why": "Remembering to do something at the right time is called prospective memory. Here, finishing one task was the cue to start another.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3388891/"
  },
  "inferiorparietal": {
    "cue": "A story says, “Mina closed her umbrella. The sun came out from behind the clouds.”",
    "flow": [
      [
        "Find two clues",
        "Language networks help you recognize the words “umbrella” and “sun.” Neither sentence mentions rain."
      ],
      [
        "Link what you know",
        "The angular gyrus lies near the lower back part of the parietal lobe. It helps networks connect word meanings with what you already know."
      ],
      [
        "Make a guess",
        "Thinking about when people use umbrellas helps you guess that the weather may have changed."
      ]
    ],
    "ask": "Which idea can you work out even though the story never says it?",
    "options": [
      "The rain may have stopped",
      "Mina closed her umbrella"
    ],
    "answer": 0,
    "why": "You heard that Mina closed her umbrella. You put two clues together to guess that the rain might have stopped. Other explanations are possible.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9813249/"
  },
  "postcentral": {
    "cue": "Imagine the rounded end of a pencil lightly touching your right index finger, then the right side of your lip.",
    "flow": [
      [
        "Start in two places",
        "Touch signals from your hand enter the spinal cord. Signals from your face reach the brainstem through the trigeminal nerve."
      ],
      [
        "Follow separate paths",
        "Fibers in these two fine-touch pathways cross in the brainstem. The signals reach different groups of cells in the thalamus."
      ],
      [
        "Read the sensory map",
        "In the left postcentral gyrus, different areas represent your finger and your lip. This helps you tell where the pencil touched you."
      ]
    ],
    "ask": "How can you feel the same pencil tip in two different places?",
    "options": [
      "Both areas always respond the same way",
      "Separate parts of the sensory map respond"
    ],
    "answer": 1,
    "why": "Even when the pressure feels similar, the active sensory pathway and cortical area give clues about where you were touched.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/touch-central-processing/"
  },
  "precuneus": {
    "cue": "Remember sitting down to eat yesterday. What was to the right of your plate? Who sat across from you?",
    "flow": [
      [
        "Start with one clue",
        "A small detail like a plate may be enough to bring back a larger memory."
      ],
      [
        "Rebuild the scene",
        "Networks around the hippocampus and the precuneus, on the inner surface of the parietal lobe, can work together as you picture a past event in detail."
      ],
      [
        "Find your viewpoint",
        "To picture what was on your right, imagine the table from yesterday's seat. Other details may come back too."
      ]
    ],
    "ask": "Which clue helps you pick out yesterday's meal?",
    "options": [
      "Who sat across from me that day",
      "The fact that a plate holds food"
    ],
    "answer": 0,
    "why": "The person and place may be specific to that meal. Remembering involves putting a scene back together. Some details may be missing.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6397002/"
  },
  "superiorparietal": {
    "cue": "You reach for a cup. Just then, your friend slides it closer to you.",
    "flow": [
      [
        "Locate two things",
        "Your eyes tell you where the cup is. Signals from your muscles and joints help you tell where your hand is."
      ],
      [
        "Judge the distance",
        "Networks that include the upper and back parts of the parietal lobe compare the position of the cup with the position of your arm."
      ],
      [
        "Adjust your reach",
        "These networks work with frontal areas that plan movements. Now your hand has a shorter distance to travel."
      ]
    ],
    "ask": "The cup is still the same size. What should you adjust first?",
    "options": [
      "How wide I open my hand to grasp it",
      "How far I reach with my arm"
    ],
    "answer": 1,
    "why": "The cup moved. How far you reach depends on its position. How far you spread your fingers to grasp it depends largely on its width.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3942635/"
  },
  "supramarginal": {
    "cue": "Say “cat, hat, door” slowly. Which two words end with the same sounds?",
    "flow": [
      [
        "Hear the words",
        "Hearing networks in the temporal lobe help you pick out the sounds in each word."
      ],
      [
        "Compare the sounds",
        "Language networks that include the left supramarginal gyrus can help you examine the pattern of sounds in words."
      ],
      [
        "Find a match",
        "A cat and a hat are different things. Yet the words “cat” and “hat” end with the same sounds."
      ]
    ],
    "ask": "Which word rhymes with “bee”?",
    "options": [
      "Tree",
      "Honey"
    ],
    "answer": 0,
    "why": "“Bee” and “tree” share the same ending sound. Honey is linked to bees by meaning. This game asks you to match sounds.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3361019/"
  },
  "bankssts": {
    "cue": "A friend is looking at you. Without turning their head, they glance at a window on their left.",
    "flow": [
      [
        "Notice a small change",
        "The shape of your friend's face hardly changes. The colored parts of the eyes shift within the eyelids."
      ],
      [
        "Follow the gaze",
        "Some areas near the back of the superior temporal sulcus respond to changing facial clues such as the direction of another person's gaze."
      ],
      [
        "Shift your attention",
        "You might look toward the window too. You still do not know what is out there or what your friend is thinking."
      ]
    ],
    "ask": "What does this brief glance tell you most directly?",
    "options": [
      "What my friend saw outside",
      "Which way my friend looked"
    ],
    "answer": 1,
    "why": "Eye movements give you a direction. You need more clues to work out what another person saw or thought.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3920770/"
  },
  "entorhinal": {
    "cue": "Look for a tiny bird in a framed picture. Check the corners first, then the middle.",
    "flow": [
      [
        "Track your gaze",
        "Your eyes move from spot to spot in the same picture. Each spot has a position relative to the edges."
      ],
      [
        "Use the frame",
        "In one study of visual search, activity in the entorhinal cortex was related to the direction of eye movements and to the edges of the image."
      ],
      [
        "Describe the location",
        "You found the bird. To help a friend, you might say, “Near the top edge, in the left corner.”"
      ]
    ],
    "ask": "Which clue helps you remember where the bird is in the picture?",
    "options": [
      "How many colors its feathers have",
      "Which corner of the frame it is near"
    ],
    "answer": 1,
    "why": "The frame gives you a shared reference for location. The study leaves open how this area works with other regions to locate an object.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5801057/"
  },
  "fusiform": {
    "cue": "You recognize the same person in two photos. In one they are smiling. In the other they look serious.",
    "flow": [
      [
        "Find the features",
        "Visual networks help you pick out edges, eyes, a nose and a mouth. A smile changes the shape of the mouth."
      ],
      [
        "Notice faces",
        "Parts of the fusiform gyrus on the underside of the temporal lobe respond more strongly to faces than to many other images."
      ],
      [
        "Recognize the person",
        "These and other visual areas work with memory networks to help you recognize the person in both photos."
      ]
    ],
    "ask": "Which clue is more reliable for matching the person in the two pictures?",
    "options": [
      "The overall arrangement of facial features",
      "Whether the person is smiling"
    ],
    "answer": 0,
    "why": "A smile can change. More stable features help you recognize who someone is. Several brain areas work together on this task.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3267901/"
  },
  "inferiortemporal": {
    "cue": "You see your toy car from the front, then from the side. Now two wheels stand out.",
    "flow": [
      [
        "Compare the views",
        "A new viewing angle changes which lines and surfaces you see. Some parts disappear from view."
      ],
      [
        "Find the shape",
        "Visual networks that include the lower temporal lobe use edges and surfaces to help distinguish more complex object shapes."
      ],
      [
        "Recognize the object",
        "Clues such as where the wheels sit on the body help you match both views to a car you have seen before."
      ]
    ],
    "ask": "How can you tell a red box and a red car apart when they sit side by side?",
    "options": [
      "Look at the shape made by the wheels and body",
      "Notice that both are red"
    ],
    "answer": 0,
    "why": "Color alone cannot separate these two objects. The way their parts fit together gives you a better clue.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4833303/"
  },
  "middletemporal": {
    "cue": "A sheet of paper is about to blow away at a picnic. How might a stone help?",
    "flow": [
      [
        "Recall familiar ideas",
        "A stone might make you think of pebbles in a garden. Paper might make you think of drawing."
      ],
      [
        "Make a new connection",
        "The back of the left middle temporal gyrus and frontal areas help find links between ideas that fit your current goal."
      ],
      [
        "Pick a useful feature",
        "Here the weight of the stone matters. Put it on the paper to keep the wind from carrying the paper away."
      ]
    ],
    "ask": "If you used a book instead, which shared feature would help?",
    "options": [
      "Both are heavy enough to hold the paper down",
      "Both are the same color"
    ],
    "answer": 0,
    "why": "An object has many features. What you want to do influences which one comes to mind.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4927261/"
  },
  "parahippocampal": {
    "cue": "Two rooms have identical tables and chairs. In one room the window is opposite the door. In the other it is beside the door.",
    "flow": [
      [
        "Recognize the objects",
        "Visual areas help you pick out the table, chair and door. Any one of them could belong to either room."
      ],
      [
        "See the space",
        "Areas near the back of the parahippocampal gyrus, next to the hippocampus, respond to scenes such as rooms and landscapes."
      ],
      [
        "Recall the layout",
        "You compare the positions of the furniture, doors and windows with your memories of familiar rooms."
      ]
    ],
    "ask": "Which clue tells the two rooms apart?",
    "options": [
      "Where the window is in relation to the door",
      "Both rooms have a chair"
    ],
    "answer": 0,
    "why": "Recognizing a single object and recognizing a layout use different information. Remembering the layout helps distinguish places.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8975992/"
  },
  "superiortemporal": {
    "cue": "Imagine someone saying “top” and “cop.” The first sound changes the meaning of the word.",
    "flow": [
      [
        "Listen with the ear",
        "The pattern of air vibrations changes with the first sound. The inner ear turns those vibrations into nerve signals."
      ],
      [
        "Tell sounds apart",
        "Some groups of cells in the superior temporal gyrus respond to rapidly changing features of speech sounds."
      ],
      [
        "Recognize the word",
        "Once you pick out the first sound, other language areas help you recognize the word."
      ]
    ],
    "ask": "Which part tells “top” and “cop” apart?",
    "options": [
      "The short sound at the beginning",
      "The “op” sounds at the end"
    ],
    "answer": 0,
    "why": "Both words end the same way. The small change at the beginning is a clue your hearing networks can detect.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2967728/"
  },
  "temporalpole": {
    "cue": "You hear an elephant. Even without a picture, you can imagine its long trunk and big ears.",
    "flow": [
      [
        "Gather facts",
        "You learned how an elephant looks with your eyes and how it sounds with your ears. You may have learned the word “elephant” later."
      ],
      [
        "Form a concept",
        "Networks that include the front tip of the temporal lobe help link features learned in different ways to the same idea."
      ],
      [
        "Use another clue",
        "Now a picture of just the trunk may be enough to name the animal and imagine its sound."
      ]
    ],
    "ask": "Which is a general fact about elephants?",
    "options": [
      "Elephants have trunks",
      "I saw a picture of an elephant in the park yesterday"
    ],
    "answer": 0,
    "why": "The fact about trunks applies to many elephants. Seeing a picture yesterday is a memory tied to one time and place.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4585516/"
  },
  "transversetemporal": {
    "cue": "Imagine two flute notes, one low and one high. Both are equally loud.",
    "flow": [
      [
        "Start in the inner ear",
        "Different parts of the cochlea respond best to different rates of vibration. The number of vibrations per second is called frequency."
      ],
      [
        "Travel upward",
        "The brainstem processes sound signals. They pass through the hearing relay in the thalamus to the auditory cortex in the temporal lobe."
      ],
      [
        "Map the frequencies",
        "In hearing areas of the transverse temporal gyri, cells that respond best to similar frequencies can lie close together."
      ]
    ],
    "ask": "How can one note sound higher if they are equally loud?",
    "options": [
      "It just lasts longer",
      "It vibrates more times each second"
    ],
    "answer": 1,
    "why": "As the frequency of a simple tone rises, its pitch goes up. Duration, loudness and pitch are different properties of a sound.",
    "source": "https://openbooks.lib.msu.edu/neuroscience/chapter/auditory-central-processing/"
  },
  "cuneus": {
    "cue": "You look at a red mark on a tree trunk. Without moving your eyes from the mark, you notice a cat below it.",
    "flow": [
      [
        "See what is below",
        "Light from the cat passes through the lens. The cat is below your gaze, so its image falls on the upper half of your retina."
      ],
      [
        "Follow the upper route",
        "Visual signals pass through the thalamus. Fibers carrying information from the lower visual field travel toward the back of the brain through the parietal lobe."
      ],
      [
        "Find the cuneus",
        "The upper bank of the calcarine sulcus lies along the cuneus on the inner surface of the occipital lobe. Its visual map represents the area below your gaze."
      ]
    ],
    "ask": "When the cat is below your gaze, which bank of the calcarine sulcus maps its position?",
    "options": [
      "Upper bank",
      "Lower bank"
    ],
    "answer": 0,
    "why": "The lower part of the scene falls on the upper retina. The corresponding area in the brain lies along the upper bank of the calcarine sulcus.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7089649/"
  },
  "lateraloccipital": {
    "cue": "A fence hides most of a bicycle wheel. All you can see through the gaps are short curved lines.",
    "flow": [
      [
        "Pick out small pieces",
        "Early visual areas give you information about the direction of each short edge you can see."
      ],
      [
        "Find the whole shape",
        "Areas on the outer surface of the occipital lobe help judge whether separate edges could belong to one shape."
      ],
      [
        "Share information",
        "Early and later visual areas exchange signals. You may see the hidden parts of the wheel as if they completed a circle."
      ]
    ],
    "ask": "What suggests that the curves belong to one wheel?",
    "options": [
      "They line up along the same circle",
      "The number of boards in the fence"
    ],
    "answer": 0,
    "why": "When the positions and directions of edges fit together, your brain can fill in a missing shape. Sometimes its guess is wrong.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8559483/"
  },
  "lingual": {
    "cue": "You are looking at the front door of a house. A bird takes off from the chimney above it.",
    "flow": [
      [
        "Look above",
        "Light from above the point you are looking at falls on the lower half of your retina."
      ],
      [
        "Follow the bend",
        "After leaving the thalamus, some fibers carrying these signals curve forward into the temporal lobe. The bend is called Meyer's loop."
      ],
      [
        "Find the lower bank",
        "The signals reach the lower bank of the calcarine sulcus on the inner surface of the occipital lobe. The lingual gyrus lies along this bank."
      ]
    ],
    "ask": "While you looked at the door, which half of the retina received the image of the chimney?",
    "options": [
      "Upper half",
      "Lower half"
    ],
    "answer": 1,
    "why": "Details above your gaze fall on the lower retina. The lower bank of the calcarine sulcus at the back of the brain processes this part of the visual field.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7089649/"
  },
  "pericalcarine": {
    "cue": "Look at a picture in the middle of a page. Why do you often turn your eyes to see a tiny picture in the corner clearly?",
    "flow": [
      [
        "Find the center",
        "The point you look at falls on a tiny part of the retina where vision is sharpest. This is the fovea."
      ],
      [
        "Compare the map",
        "The primary visual cortex around the calcarine sulcus gives more space to the center of your view than to an equally wide area near the edge."
      ],
      [
        "Move the center",
        "When you turn your eyes toward the corner, the little picture moves to the center of your view. Now you can see finer details."
      ]
    ],
    "ask": "What changed when you turned your eyes toward the picture in the corner?",
    "options": [
      "The size of the picture on the page",
      "Where the picture fell in my field of view"
    ],
    "answer": 1,
    "why": "The picture stayed the same size. Looking straight at it lets you use the parts of the visual system that devote more space to fine detail.",
    "source": "https://www.cns.nyu.edu/~david/courses/perception/lecturenotes/V1/lgn-V1.html"
  }
}
