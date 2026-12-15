export const nerves = {
  cn1: {
    name: "Nose", nerve: "I · Olfactory nerve", latin: "Nervus olfactorius",
    simple: "How does the smell of a strawberry reach your brain?",
    steps: [
      ["Catch a scent", "Tiny molecules in the air wake up cells high inside your nose.", "Olfactory sensory neurons have tiny projections called cilia. When an odor molecule binds to a receptor on a cilium, it starts an electrical response."],
      ["Find the first stop", "Thin fibers from these cells pass through tiny holes to reach the olfactory bulb.", "The axons pass through the cribriform plate of the ethmoid bone. Neurons with the same receptor converge in specific glomeruli, where they connect with mitral and tufted cells."],
      ["Recognize the smell", "Your brain can match this smell to one you remember.", "The olfactory tract carries signals to areas including the piriform cortex and amygdala. Signals can reach the primary olfactory cortex without first passing through the thalamus. The thalamus helps distinguish odors at later stages."]
    ],
    question: "Where do olfactory sensory neurons make their first connections?",
    options: ["Thalamus", "Olfactory bulb", "Cerebellum"],
    why: "Their first synapses are in the glomeruli of the olfactory bulb."
  },
  cn2: {
    name: "Eye", nerve: "II · Optic nerve", latin: "Nervus opticus",
    simple: "Both eyes see a ball to your right. Which side of your brain gets the signal?",
    steps: [
      ["Start in the eye", "A thin layer at the back of your eye catches light. It is called the retina.", "Light changes the membrane voltage of rods and cones. Retinal ganglion cells collect signals from bipolar cells. The axons of the ganglion cells form the optic nerve."],
      ["Watch the crossing", "Some fibers from each eye cross to the other side.", "At the optic chiasm, fibers from the nasal half of each retina cross. Fibers from the temporal half stay on the same side. Signals from the right visual field of both eyes now travel in the left optic tract."],
      ["Go to the back", "The signals make a stop on the way to the sight area at the back of your head.", "The optic radiations run from the lateral geniculate nucleus of the thalamus to the primary visual cortex around the calcarine sulcus in the occipital lobe."]
    ],
    question: "Which area of the cortex first receives signals from the right visual field?",
    options: ["Right frontal lobe", "Right visual cortex", "Left visual cortex"],
    why: "After the optic chiasm, signals about the right visual field from both eyes travel together on the left."
  },
  cn3: {
    name: "Eyelid and pupil", nerve: "III · Oculomotor nerve", latin: "Nervus oculomotorius",
    simple: "Which nerve helps open your eyelid and make your pupil smaller in bright light?",
    steps: [
      ["Start in the brainstem", "Different groups of cells help move your eye and control how much light gets in.", "Two groups in the midbrain send signals through cranial nerve III. The oculomotor nucleus supplies skeletal muscles. The preganglionic part of the Edinger–Westphal nucleus supplies parasympathetic fibers."],
      ["Lift the lid", "Some fibers help lift your upper eyelid and turn your eye in several directions.", "Nerve III supplies the levator palpebrae superioris, the superior, inferior and medial rectus muscles, and the inferior oblique. Nerve VI supplies the lateral rectus and nerve IV supplies the superior oblique."],
      ["Adjust the light", "Other fibers make a stop near the eye on the way to the muscle that shrinks your pupil.", "Parasympathetic fibers synapse in the ciliary ganglion. Short ciliary nerves carry the signal to the sphincter pupillae and to the ciliary muscle, which adjusts the lens for focusing."]
    ],
    question: "Which cranial nerve sends the command to narrow the pupil in bright light?",
    options: ["III", "II", "VI"],
    why: "Nerve II carries the signal about light into the brain. Parasympathetic fibers in nerve III carry the command back toward the pupil."
  },
  cn4: {
    name: "Superior oblique muscle", nerve: "IV · Trochlear nerve", latin: "Nervus trochlearis",
    simple: "Which muscle helps you look down when your eye is turned toward your nose?",
    steps: [
      ["Leave through the back", "These fibers come out of the back of the brainstem.", "The trochlear nucleus lies in the midbrain at the level of the inferior colliculus. Its fibers cross in the superior medullary velum and exit from the dorsal surface of the brainstem."],
      ["Find the pulley", "The narrow end of the muscle bends around a tiny pulley.", "The nerve enters the orbit through the superior orbital fissure. The tendon of the superior oblique turns around the trochlea, a pulley in the upper inner corner of the orbit."],
      ["Look down", "The superior oblique is especially good at pulling the eye down when it points inward.", "The muscle rotates the top of the eye inward and helps move the eye down and outward. Its contribution to downward gaze depends on the starting position of the eye."]
    ],
    question: "What is unusual about nerve IV?",
    options: ["It starts in the retina", "It exits the back of the brainstem", "It has three branches in the face"],
    why: "Its fibers cross in the midbrain and emerge from the back of the brainstem."
  },
  cn5: {
    name: "Face and jaw", nerve: "V · Trigeminal nerve", latin: "Nervus trigeminus",
    simple: "How can the same nerve help you feel a touch on your cheek and chew your food?",
    steps: [
      ["Find three branches", "Your forehead, cheek and jaw send messages along different branches.", "The ophthalmic division (V1), maxillary division (V2) and mandibular division (V3) carry sensation from different parts of the face. Most sensory neuron cell bodies lie in the trigeminal ganglion."],
      ["Follow a sensation", "A soft touch and the warmth you feel on your cheek take different routes inside the brainstem.", "Fine touch goes mainly to the principal sensory nucleus in the pons. Pain and temperature go to the spinal trigeminal nucleus. Most second-order neurons cross and relay signals through the ventral posteromedial nucleus (VPM) of the thalamus to the sensory cortex."],
      ["Move your jaw", "The lower branch also carries commands to the muscles you use to chew.", "Fibers from the trigeminal motor nucleus in the pons travel in V3 to chewing muscles such as the masseter and temporalis. Nerve VII controls facial expression."]
    ],
    question: "Which branch carries both sensory signals and commands for chewing?",
    options: ["V1", "V2", "V3"],
    why: "V3 brings in sensation from the lower jaw and sends motor signals to the chewing muscles."
  },
  cn6: {
    name: "Lateral rectus muscle", nerve: "VI · Abducens nerve", latin: "Nervus abducens",
    simple: "When you look to the right, how do both eyes turn together?",
    steps: [
      ["Choose a direction", "Your brainstem can tell both eyes to look right at the same time.", "For a quick horizontal eye movement to the right, the right paramedian pontine reticular formation activates the right abducens nucleus."],
      ["Pull outward", "One muscle pulls your right eye toward your right ear.", "Motor axons in the right abducens nerve reach the right lateral rectus. Each abducens nerve moves the eye on its own side outward, a movement called abduction."],
      ["Bring the other eye along", "At the same time, your left eye turns toward your nose.", "Interneurons in the right abducens nucleus cross and ascend in the left medial longitudinal fasciculus. They excite the left oculomotor neurons that supply the medial rectus. This explains why the abducens nucleus coordinates both eyes while the nerve moves one eye."]
    ],
    question: "When you look right, which nerve turns the left eye inward?",
    options: ["Left III", "Left VI", "Right IV"],
    why: "The left oculomotor nerve (III) activates the left medial rectus. Connections in the brainstem coordinate the two eyes."
  },
cn7: {
    name: "Facial expression and the front of the tongue", nerve: "VII · Facial nerve", latin: "Nervus facialis",
    simple: "What do smiling and tasting sugar on the front of your tongue have in common?",
    steps: [
      ["Make a smile", "Signals reach the muscles that help you smile.", "Fibers from the facial motor nucleus in the pons loop around the abducens nucleus, forming the internal genu of the facial nerve. The main nerve trunk exits the skull through the stylomastoid foramen to reach the facial muscles."],
      ["Bring taste signals back", "The front of your tongue sends taste messages along this nerve too.", "The chorda tympani carries most taste signals from the front two thirds of the tongue. The neurons have cell bodies in the geniculate ganglion and project to the rostral solitary nucleus. Touch from the same area travels through V3."],
      ["Visit the glands", "Other branches help your eyes make tears and your mouth make saliva.", "Parasympathetic fibers travel in the greater petrosal nerve to the pterygopalatine ganglion and in the chorda tympani to the submandibular ganglion."]
    ],
    question: "Which nerves carry taste and touch from the front of the tongue?",
    options: ["VII carries both", "Mostly VII for taste, V3 for touch", "XII carries both"],
    why: "Different receptors in the same patch of tissue can send messages along different nerves."
  },
  cn8: {
    name: "Inner ear", nerve: "VIII · Vestibulocochlear nerve", latin: "Nervus vestibulocochlearis",
    simple: "Which parts of your ear help you hear your voice and feel your head turn?",
    steps: [
      ["Pick up sound", "Sound moves tiny hairlike tips inside your ear.", "Inner hair cells in the cochlea convert vibrations into electrical signals. Fibers from the spiral ganglion reach the cochlear nuclei. Pathways on both sides continue through the inferior colliculus and medial geniculate nucleus to the auditory cortex in the temporal lobe."],
      ["Sense movement", "Other sensors in your inner ear tell your brain when you turn or tilt your head.", "The semicircular canals detect angular acceleration. The utricle and saccule sense linear acceleration and gravity. Fibers from the vestibular ganglion reach the vestibular nuclei and the cerebellum."],
      ["Keep your view steady", "When your head turns, your eyes can move the other way to keep a picture still.", "The vestibulo-ocular reflex links the vestibular nuclei to the nuclei that control eye movements. Separate bundles of fibers in nerve VIII carry hearing and balance signals."]
    ],
    question: "Which part senses that your head is starting to turn?",
    options: ["Cochlea", "Lens of the eye", "Semicircular canals"],
    why: "When the speed of a turn changes, fluid shifts relative to the canals and bends the tips of sensory hair cells."
  },
  cn9: {
    name: "Back of the tongue and throat", nerve: "IX · Glossopharyngeal nerve", latin: "Nervus glossopharyngeus",
    simple: "As you taste a bite of food, how does your throat get ready to swallow?",
    steps: [
      ["Carry taste", "Taste buds at the back of your tongue help you taste food too.", "Taste fibers from the back third of the tongue travel in nerve IX. Their cell bodies lie in its inferior ganglion. They reach the taste region of the solitary nucleus in the medulla. Signals then pass through the thalamus to the taste cortex in the insula."],
      ["Lift the throat", "One muscle pulls your throat upward as food passes through.", "Motor fibers from the nucleus ambiguus activate the stylopharyngeus. Nerve IX also carries sensation from the pharynx. Nerve X activates many pharyngeal muscles. Both nerves help you swallow."],
      ["Report pressure", "Another branch senses how much a blood vessel in your neck stretches.", "Stretch receptors in the carotid sinus send signals through nerve IX to the solitary nucleus. This circuit is part of the baroreflex, which helps adjust heart rate and blood pressure."]
    ],
    question: "Which nerve carries taste from the back third of the tongue?",
    options: ["IX · Glossopharyngeal", "XII · Hypoglossal", "II · Optic"],
    why: "Nerve IX carries taste from this area. The main job of nerve XII is to move the tongue."
  },
  cn10: {
    name: "Voice box and internal organs", nerve: "X · Vagus nerve", latin: "Nervus vagus",
    simple: "Which nerve reaches both the muscles that make your voice and your stomach?",
    steps: [
      ["Travel down the neck", "The vagus nerve leaves the brainstem and gives off many branches on its way down.", "The vagus leaves the skull through the jugular foramen. Many of its sensory neurons have cell bodies in the inferior vagal ganglion and carry signals from internal organs to the solitary nucleus."],
      ["Control your voice", "One branch travels down, loops around and heads back up to your vocal folds.", "The right recurrent laryngeal nerve loops under the right subclavian artery. The left loops under the aortic arch. They supply the intrinsic laryngeal muscles except the cricothyroid, which receives the external branch of the superior laryngeal nerve."],
      ["Listen to the stomach", "Your stomach tells your brainstem when it fills up. The brainstem can send a message back.", "Parasympathetic fibers from the dorsal motor nucleus of the vagus synapse in ganglia near organs or in their walls. The fibers that control laryngeal muscles arise in the nucleus ambiguus."]
    ],
    question: "What does the left recurrent laryngeal nerve loop under?",
    options: ["Eyeball", "Aortic arch", "Diaphragm"],
    why: "The left branch passes under the aortic arch in the chest before heading back up to the voice box."
  },
  cn11: {
    name: "Head and shoulder", nerve: "XI · Accessory nerve", latin: "Nervus accessorius",
    simple: "Which two muscles help you turn your head and shrug your shoulders?",
    steps: [
      ["Start by going up", "The fibers that reach your shoulder start in the spinal cord inside your neck.", "Rootlets from the spinal accessory nucleus in the upper cervical cord enter the skull through the foramen magnum. They unite and leave through the jugular foramen."],
      ["Turn your head", "A long muscle on the front right side of your neck helps turn your face to the left.", "When one sternocleidomastoid contracts, it tilts the head toward that side and turns the face to the opposite side. Its attachment points explain these two directions of pull."],
      ["Lift your shoulder", "Another branch reaches a wide muscle across your upper back.", "Nerve XI crosses the posterior triangle of the neck to reach the trapezius. The upper fibers lift the shoulder blade. Cervical nerves help carry signals about the position of these muscles."]
    ],
    question: "Which way does your face turn when only the right sternocleidomastoid contracts?",
    options: ["To the right", "To the left", "Straight up"],
    why: "The muscle attaches behind your right ear. When it pulls on its own, your face turns left."
  },
  cn12: {
    name: "Tongue muscles", nerve: "XII · Hypoglossal nerve", latin: "Nervus hypoglossus",
    simple: "How does your tongue change shape as you say a word?",
    steps: [
      ["Plan the movement", "Your brain puts the tiny movements of your tongue in order for speech.", "Corticobulbar fibers descend from the motor cortex to the hypoglossal nucleus in the medulla. The opposite hemisphere has the stronger influence on the genioglossus muscle."],
      ["Reach the tongue", "One nerve on each side carries commands to the tongue muscles.", "The rootlets of nerve XII emerge between the pyramid and the olive of the medulla. The motor fibers pass through the hypoglossal canal to the tongue muscles on the same side."],
      ["Change shape", "Some muscles push the tongue forward. Others make it narrow and long.", "The genioglossus helps move the tongue forward. The intrinsic muscles change its shape. The palatoglossus receives its motor supply from nerve X. Nerves VII and IX carry most taste signals."]
    ],
    question: "Which nerve controls the muscles inside the tongue that change its shape?",
    options: ["VII · Facial", "IX · Glossopharyngeal", "XII · Hypoglossal"],
    why: "Nerve XII activates the intrinsic muscles. Different fibers carry taste signals and movement commands."
  },
cord: {
    name: "Spinal cord", nerve: "31 pairs of spinal nerves", latin: "Medulla spinalis · Nervi spinales",
    simple: "How do you feel your foot touch the ground? How do you move your leg?",
    steps: [
      ["Count the pairs", "Nerves leave the spinal cord in pairs, one on the right and one on the left.", "There are 8 cervical, 12 thoracic, 5 lumbar, 5 sacral and 1 coccygeal pairs. In adults, the spinal cord usually ends at the level of the L1 or L2 vertebra. The lower nerve roots continue down the spinal canal."],
      ["Find the way in", "Messages from your skin and muscles enter through the root at the back.", "Sensory neuron cell bodies lie in the dorsal root ganglion. Signals for fine touch and conscious awareness of body position ascend in the dorsal columns on the same side. The pathway crosses in the medulla."],
      ["Find the way out", "Commands to your muscles leave through the root at the front.", "Most corticospinal fibers for voluntary movement cross at the pyramidal decussation in the medulla. Motor neurons in the ventral horn of the spinal cord send axons to muscles. The ventral and dorsal roots join to form a mixed spinal nerve."],
      ["Take a shortcut", "Your spinal cord can start some movements before your brain gets the news.", "In a stretch reflex, a group Ia fiber from a muscle spindle can connect directly to an alpha motor neuron of that same muscle. Pain and temperature signals usually cross the spinal cord within a few segments of entry before ascending."]
    ],
    question: "Which root carries sensations from the leg into the spinal cord?",
    options: ["Dorsal (back) root", "Ventral (front) root", "Optic nerve"],
    why: "Sensory signals enter through the dorsal root. Motor signals leave through the ventral root. After the roots join, one spinal nerve carries signals in both directions."
  },
  cervical: {
    name: "Neck and nape", nerve: "Cervical plexus · C1–C4", latin: "Plexus cervicalis",
    simple: "How do you feel a touch behind your ear or a shirt collar against your skin?",
    steps: [
      ["Build a network", "Small branches of nerves in the upper neck join together.", "The anterior rami of spinal nerves C1 through C4 form the cervical plexus. A plexus is a network where axons from different spinal levels regroup into new nerves."],
      ["Hear from the skin", "One branch reaches the ear. Others reach the front of the neck and the shoulder.", "The great auricular nerve (C2–C3) supplies skin around the ear. The supraclavicular nerves (C3–C4) supply skin near the collarbone. Posterior rami carry much of the sensation from the back of the neck."],
      ["Help with swallowing", "Small neck muscles move a bone under your tongue as you swallow.", "The ansa cervicalis is a loop of fibers from C1 through C3. Some C1 fibers travel briefly with nerve XII. Branches of the loop supply most of the muscles below the hyoid bone."]
    ],
    question: "What do we call a network where fibers from different spinal levels join?",
    options: ["Retina", "Plexus", "Cochlea"],
    why: "In the cervical plexus, fibers in the front branches of the upper cervical nerves regroup."
  },
  phrenic: {
    name: "Diaphragm", nerve: "Phrenic nerve · C3–C5", latin: "Nervus phrenicus",
    simple: "How does a nerve that starts in your neck help you breathe in?",
    steps: [
      ["Set the rhythm", "Your brainstem sends signals at regular intervals to help you breathe.", "Respiratory networks in the medulla activate phrenic motor neurons in the ventral horns at C3 through C5. C4 usually contributes the most fibers."],
      ["Travel into the chest", "The two phrenic nerves run down opposite sides of your heart.", "Each phrenic nerve descends on the front of the anterior scalene muscle. It passes in front of the lung root along the pericardium, the sac around the heart. The vagus passes behind the lung root."],
      ["Draw air in", "Your diaphragm tightens and moves down. This makes more room in your chest, and air flows into your lungs.", "Each phrenic nerve mainly activates its own half of the diaphragm. It also carries sensation from the membranes covering the central diaphragm and from the fibrous pericardium."]
    ],
    question: "What happens when the diaphragm contracts as you breathe in?",
    options: ["It moves up", "The pupil gets larger", "It moves down"],
    why: "As the dome of the diaphragm moves down, the space inside the chest increases."
  },
  axillary: {
    name: "Shoulder", nerve: "Axillary nerve · C5–C6", latin: "Nervus axillaris",
    simple: "What happens at your shoulders when you spread your arms like wings?",
    steps: [
      ["Find the arm network", "Fibers from your neck form a network near your collarbone.", "The anterior rami of C5 through T1 form the brachial plexus. C5 and C6 fibers reach the axillary nerve through the upper trunk and the posterior cord."],
      ["Go around the shoulder", "The nerve wraps around the upper arm bone just below its rounded head.", "The axillary nerve passes through the quadrangular space near the surgical neck of the humerus. It also supplies the teres minor, which helps rotate the arm outward."],
      ["Raise your arm", "The rounded muscle on your shoulder lifts your arm out to the side. The same nerve carries feeling from the skin over it.", "The middle fibers of the deltoid contribute strongly to abduction, especially after the first 15 degrees or so. The supraspinatus helps from the start of the movement."]
    ],
    question: "Which movement do the middle fibers of the deltoid help with?",
    options: ["Bending the elbow", "Raising the arm out to the side", "Bending the wrist"],
    why: "These fibers of the deltoid pull the upper arm bone up and out to the side."
  },
  musculocutaneous: {
    name: "Elbow and forearm", nerve: "Musculocutaneous nerve · C5–C7", latin: "Nervus musculocutaneus",
    simple: "How does your elbow bend as you bring a cup to your mouth?",
    steps: [
      ["Travel down the arm", "The nerve runs down from the shoulder between muscles at the front of your arm.", "The musculocutaneous nerve arises from the lateral cord of the brachial plexus with fibers from C5 through C7. It usually pierces the coracobrachialis and passes between the biceps brachii and brachialis."],
      ["Lift the cup", "Muscles at the front of your arm shorten and bring your hand closer to your shoulder.", "The brachialis bends the elbow. The biceps also bends the elbow and rotates the forearm so the palm faces up. This rotation is called supination."],
      ["Feel the skin", "Past the elbow, the nerve carries touch from the outer side of your forearm.", "The nerve continues as the lateral cutaneous nerve of the forearm. This superficial branch carries sensation from the skin on the thumb side of the forearm."]
    ],
    question: "Besides bending your elbow, what does the biceps help you do?",
    options: ["Turn your palm up", "Straighten your fingers", "Shrug your shoulder"],
    why: "The biceps attaches to the radius, one of your forearm bones, and can rotate it."
  },
  radial: {
    name: "Back of the hand and wrist", nerve: "Radial nerve · C5–T1", latin: "Nervus radialis",
    simple: "Which nerve helps straighten your fingers when you let go of a ball?",
    steps: [
      ["Follow the back of the arm", "The nerve wraps behind your upper arm bone and reaches the outer side of the elbow.", "The radial nerve leaves the posterior cord and supplies the triceps. It runs in the radial groove of the humerus, comes around to the front and divides into two main branches near the elbow."],
      ["Straighten your fingers", "The deep branch helps lift your hand back and straighten your fingers.", "After passing through the supinator, the deep branch continues as the posterior interosseous nerve. It supplies most of the muscles that straighten the fingers at the knuckles."],
      ["Feel the back of your hand", "The branch near the surface brings messages from the skin between your thumb and index finger.", "The first dorsal web space is a typical sensory area of the superficial radial branch. Sensation from the nail bed of the index finger usually travels through the median nerve."]
    ],
    question: "Which branch carries sensation from the back of the hand between the thumb and index finger?",
    options: ["Deep radial branch", "Phrenic nerve", "Superficial radial branch"],
    why: "The superficial branch collects information from the skin. The deep branch mainly supplies muscles."
  },
  median: {
    name: "Thumb and palm", nerve: "Median nerve · C6–T1", latin: "Nervus medianus",
    simple: "How do you hold a tiny bead between two fingers?",
    steps: [
      ["Join two cords", "Fibers from two parts of the arm's nerve network meet to form one nerve.", "Roots from the lateral and medial cords form the median nerve. C5 can also contribute. Branches in the forearm help bend the fingers and turn the palm down."],
      ["Cross the wrist", "The nerve reaches the palm through a narrow passage in your wrist.", "Nine flexor tendons share the carpal tunnel with the median nerve. The palmar cutaneous branch leaves the nerve before the tunnel and passes over the flexor retinaculum."],
      ["Grip the bead", "Your thumb turns to meet your index finger. Your fingertips can feel the bead start to slip.", "The recurrent branch supplies thenar muscles that help bring the thumb across the palm, a movement called opposition. The median nerve usually supplies sensation to the palm side of the thumb, index and middle fingers and the thumb side of the ring finger."]
    ],
    question: "Which nerve passes through the carpal tunnel?",
    options: ["Ulnar", "Median", "Axillary"],
    why: "The median nerve passes through the carpal tunnel. The ulnar nerve follows a different passage at the wrist."
  },
ulnar: {
    name: "Little finger", nerve: "Ulnar nerve · C8–T1", latin: "Nervus ulnaris",
    simple: "How do you spread your fingers like a fan?",
    steps: [
      ["Pass the elbow", "The nerve runs behind the bony bump on the inside of your elbow.", "The ulnar nerve leaves the medial cord of the brachial plexus and passes behind the medial epicondyle into the cubital tunnel. In the forearm it supplies the flexor carpi ulnaris, a muscle that bends the wrist."],
      ["Branch at the wrist", "Touch from your little finger and part of the next finger travels this way.", "The nerve passes through Guyon's canal at the wrist. The superficial branch carries sensation from the palm side of the little finger and the adjacent half of the ring finger."],
      ["Change the gaps", "Tiny muscles in your hand move your fingers apart and bring them together.", "The deep motor branch supplies the interosseous muscles. The dorsal interossei move the fingers away from the line of the middle finger. The palmar interossei bring them toward this line."]
    ],
    question: "Which muscles spread the fingers apart?",
    options: ["Dorsal interossei", "Palmar interossei", "Biceps"],
    why: "The muscles between the bones on the back of the hand help fan your fingers out."
  },
  intercostal: {
    name: "Chest wall", nerve: "Intercostal nerves · T1–T11", latin: "Nervi intercostales",
    simple: "How do your ribs move when you breathe in?",
    steps: [
      ["Leave the spine", "Branches of spinal nerves run between your ribs.", "The anterior rami of T1 through T11 give rise to the intercostal nerves. Most T1 fibers join the brachial plexus. The anterior ramus of T12 runs under the twelfth rib and is called the subcostal nerve."],
      ["Follow a rib", "Blood vessels and a nerve travel together in each space between the ribs.", "In the costal groove, the vein lies at the top, the artery in the middle and the nerve below. The lower intercostal nerves continue into the abdominal wall."],
      ["Expand the chest", "The outer muscles between your ribs help lift them.", "The external intercostal muscles help increase chest volume during inhalation. Lateral and anterior skin branches of the intercostal nerves carry sensation from overlapping bands of skin around the trunk back to the spinal cord."]
    ],
    question: "Why is the front branch of T12 called the subcostal nerve?",
    options: ["It travels to the arm", "It travels to the tongue", "It runs below the last rib"],
    why: "There is no rib below T12 to form another space between ribs."
  },
  femoral: {
    name: "Front of the thigh and knee", nerve: "Femoral nerve · L2–L4", latin: "Nervus femoralis",
    simple: "Which muscles straighten your knee when you kick a ball?",
    steps: [
      ["Start in the lower back", "Some fibers from your lower back join together and run down the front of your thigh.", "In the lumbar plexus, the posterior divisions of the anterior rami of L2 through L4 form the femoral nerve. It passes beneath the inguinal ligament on the outer side of the femoral artery."],
      ["Straighten the knee", "A muscle with four parts on the front of your thigh swings your lower leg forward.", "The quadriceps tendon pulls on the kneecap. The patellar ligament transmits this force to the tibia. Both the sensory and motor sides of the knee-jerk reflex use the femoral nerve, especially fibers from L4."],
      ["Feel the inner side", "One branch runs along the inside of your knee and down to your ankle.", "The saphenous nerve is a long sensory branch of the femoral nerve. It carries sensation from the skin along the inner lower leg and part of the inner edge of the foot."]
    ],
    question: "Which muscle group does most of the work of straightening the knee?",
    options: ["Hamstrings", "Quadriceps", "Calf muscles"],
    why: "The quadriceps pulls across the front of the knee joint to straighten it."
  },
  obturator: {
    name: "Inner thigh", nerve: "Obturator nerve · L2–L4", latin: "Nervus obturatorius",
    simple: "How can you hold a ball between your knees?",
    steps: [
      ["Follow the split", "Some fibers from the lower back travel to the front of the thigh. Others run to the inner side.", "The anterior divisions of the anterior rami of L2 through L4 form the obturator nerve. The femoral nerve shares these spinal levels. The way the fibers separate in the lumbar plexus directs the two nerves to different muscles."],
      ["Pass through the pelvis", "The nerve passes through a short tunnel in the pelvis.", "After passing through the obturator canal, the anterior and posterior branches usually run on either side of the adductor brevis. The area of skin supplied on the inner thigh varies between people."],
      ["Hold the ball", "Muscles on the inside of your thighs pull your legs together.", "The adductor longus and gracilis help with this movement. The adductor part of the adductor magnus receives fibers from the obturator nerve. The hamstring part receives fibers from the tibial division of the sciatic nerve."]
    ],
    question: "What is the movement that brings the thighs together called?",
    options: ["Adduction", "Abduction", "Supination"],
    why: "Adduction moves a limb toward the middle of the body."
  },
  sciatic: {
    name: "Back of the thigh", nerve: "Sciatic nerve · L4–S3", latin: "Nervus ischiadicus",
    simple: "How does a nerve near your hip reach different parts of your foot?",
    steps: [
      ["Meet two bundles", "Fibers from your lower back and pelvis join to make a thick nerve.", "The sciatic nerve forms from L4 through S3 in the sacral plexus. It usually leaves the pelvis below the piriformis muscle. The tibial and common fibular divisions may travel together inside one sheath."],
      ["Bend the knee", "The muscles at the back of your thigh pull your heel backward.", "The tibial division supplies most of the hamstrings. The common fibular division supplies the short head of the biceps femoris. A separate nerve carries sensation from the skin on the back of the thigh."],
      ["Split near the knee", "One route continues toward the sole of the foot. The other goes toward the top.", "The level where the two divisions separate varies. The tibial nerve runs down the back of the lower leg. The common fibular nerve runs toward the head of the fibula on the outer side of the knee."]
    ],
    question: "What are the two main divisions of the sciatic nerve?",
    options: ["Median and ulnar", "Femoral and obturator", "Tibial and common fibular"],
    why: "The two bundles can start inside the same sheath and follow separate paths farther down the leg."
  },
  tibial: {
    name: "Calf and sole of the foot", nerve: "Tibial nerve · L4–S3", latin: "Nervus tibialis",
    simple: "How do you push against the ground when you walk?",
    steps: [
      ["Reach the calf", "The nerve passes behind your knee and sends branches to your calf muscles.", "The tibial division of the sciatic nerve descends through the popliteal fossa behind the knee into the back of the lower leg. It supplies the gastrocnemius and soleus muscles."],
      ["Raise the heel", "The calf muscles pull on your heel bone and point your foot down.", "The Achilles tendon transfers the force of these muscles to the calcaneus, the heel bone. This movement, called plantar flexion, and the ankle-jerk reflex both depend heavily on the S1 spinal level."],
      ["Feel the ground", "Sensors in the sole of your foot tell you how your foot presses on the ground.", "The tibial nerve runs through the tarsal tunnel behind the inner ankle bone and divides into the medial and lateral plantar nerves. These branches supply muscles in the sole and carry sensation from its skin."]
    ],
    question: "What carries the pull of the calf muscles to the heel?",
    options: ["Kneecap", "Achilles tendon", "Carpal tunnel"],
    why: "The Achilles tendon connects the powerful calf muscles to the heel bone."
  },
  fibular: {
    name: "Top of the foot", nerve: "Common fibular nerve · L4–S2", latin: "Nervus fibularis communis",
    simple: "How do your toes clear the ground as you take a step?",
    steps: [
      ["Go around the outer side", "The nerve splits into two branches near the thin bone on the outside of your knee.", "The common fibular nerve runs close to the skin as it wraps around the neck of the fibula. You may also see it called the common peroneal nerve."],
      ["Lift the foot", "The deep branch activates muscles that pull the front of your foot up toward your shin.", "The tibialis anterior in the front compartment of the lower leg bends the foot upward at the ankle, a movement called dorsiflexion. The deep fibular branch also carries sensation from a small patch of skin between the first two toes."],
      ["Turn the sole outward", "The superficial branch helps turn the sole of your foot away from the other foot.", "The fibularis longus and brevis muscles turn the sole outward, a movement called eversion. The superficial fibular nerve also carries sensation from most of the skin on top of the foot."]
    ],
    question: "Which branch usually carries sensation from the gap between the first two toes on top of the foot?",
    options: ["Deep fibular", "Superficial fibular", "Medial plantar"],
    why: "The superficial branch supplies most of the top of the foot. The deep branch supplies the first web space."
  },
heart: {
    name: "Heart", nerve: "Cardiac plexus · X and upper thoracic fibers", latin: "Plexus cardiacus",
    simple: "Your heart beats faster when you run. How does it slow down when you rest?",
    steps: [
      ["Start the beat", "Your heart has special cells that make a steady beat all on their own.", "The sinoatrial node in the right atrium generates electrical impulses spontaneously. Autonomic nerves adjust how fast it fires."],
      ["Speed up", "When you move, signals help your heart beat faster and squeeze harder.", "Sympathetic pathways from the upper thoracic spinal cord, mainly T1 through T5, relay in cervical and thoracic ganglia. Norepinephrine activates beta-1 receptors in the heart."],
      ["Adjust the speed", "Blood vessels report how much they stretch. Your brainstem can tell your heart to slow down.", "Nerve IX carries signals from the carotid sinus and nerve X from the aortic arch to the solitary nucleus. Cardiac branches of the vagus relay in local ganglia. Acetylcholine then activates M2 receptors, slowing the sinoatrial node."]
    ],
    question: "Which structure normally starts the heartbeat?",
    options: ["Vagus nerve", "Sinoatrial node", "Spinal cord"],
    why: "The node makes its own electrical impulses. Nerves adjust the rate to suit what your body needs."
  },
  lungs: {
    name: "Lungs", nerve: "Pulmonary plexus · Vagal and sympathetic fibers", latin: "Plexus pulmonalis",
    simple: "How does your brain know that your lungs expand when you breathe in?",
    steps: [
      ["Sense the stretch", "Small sensors in the walls of your airways feel them stretch.", "The vagus carries signals from slowly adapting stretch receptors to the solitary nucleus in the medulla. This feedback helps time your breathing, especially during deep breaths."],
      ["Adjust the airways", "Signals from the brain affect the muscles and glands in your airways.", "Parasympathetic fibers of the vagus pass through the pulmonary plexus and relay in ganglia near the airways. Acetylcholine activates M3 receptors, causing smooth muscle to contract and glands to release more fluid."],
      ["Compare the muscles", "Your chest also has to expand to draw air in.", "The phrenic nerve activates the diaphragm. In the airways, adrenaline in the blood helps relax bronchial smooth muscle by activating beta-2 receptors."]
    ],
    question: "Which nerve carries information about lung stretch to the brainstem?",
    options: ["Phrenic", "Median", "Vagus"],
    why: "Sensory fibers from stretch receptors in the airways travel up through the vagus nerve."
  },
  stomach: {
    name: "Stomach", nerve: "Vagus nerve and gastric plexuses", latin: "Nervus vagus · Plexus gastrici",
    simple: "How does your stomach make room for food during a meal?",
    steps: [
      ["Notice the stretch", "As food arrives, sensors in the stomach wall report how much it stretches.", "Stretch-sensitive fibers in the vagus have cell bodies in the nodose ganglion. Their central branches end in the solitary nucleus of the medulla."],
      ["Send a reply", "The brainstem sends a message back to your stomach.", "The solitary nucleus connects to the dorsal motor nucleus of the vagus. The signal travels in the vagus both to and from the brainstem. This circuit is called a vagovagal reflex."],
      ["Make room", "The top part of your stomach can relax to make room for more food.", "Motor fibers in the vagus activate local neurons in the stomach wall. Inhibitory neurons release nitric oxide, which relaxes smooth muscle. The stomach can then expand with little change in pressure."]
    ],
    question: "Why is this called a vagovagal reflex?",
    options: ["The vagus carries signals both ways", "It stays inside the stomach", "There are two stomachs"],
    why: "The vagus carries sensory messages up to the brainstem and the response back down to the stomach wall."
  },
  intestine: {
    name: "Intestines", nerve: "Enteric plexuses · Vagus and S2–S4", latin: "Plexus myentericus · Plexus submucosus",
    simple: "How does food move through your intestines?",
    steps: [
      ["Look inside the wall", "The wall of your intestine has nerve cells of its own.", "The myenteric plexus lies between two layers of muscle and controls movement. The submucosal plexus helps regulate secretions and local blood flow."],
      ["Make a wave", "Muscles behind the food squeeze while the muscles ahead of it relax.", "Local sensory neurons and interneurons organize the peristaltic reflex. Excitatory motor neurons act on the side toward the mouth. Inhibitory motor neurons act on the side toward the anus."],
      ["Follow the connections", "The gut can start some waves on its own. Nerves from farther away also affect the waves.", "The vagus supplies parasympathetic fibers to the small intestine and the first part of the large intestine. Pelvic splanchnic nerves from S2 through S4 reach the distal colon. Sympathetic pathways also regulate movement and secretion."]
    ],
    question: "Which network lies between the muscle layers and helps control gut movement?",
    options: ["Cardiac plexus", "Myenteric plexus", "Brachial plexus"],
    why: "The myenteric plexus coordinates when the nearby smooth muscles squeeze and relax."
  },
  bladder: {
    name: "Bladder", nerve: "Pelvic and hypogastric nerves", latin: "Nervi splanchnici pelvici · Nervi hypogastrici",
    simple: "How can you tell when your bladder is filling up?",
    steps: [
      ["Report fullness", "As the bladder fills, sensors in its walls send messages to the spinal cord.", "Stretch signals travel in pelvic nerves to S2 through S4 and then ascend to the periaqueductal gray in the midbrain. The insula and other forebrain networks help you sense fullness."],
      ["Store urine", "The bladder stays relaxed while muscles at the exit keep it closed.", "Sympathetic fibers from the thoracolumbar cord travel in the hypogastric nerves. They relax the bladder muscle, called the detrusor, through beta-3 receptors. Alpha-1 activity at the outlet and pudendal nerve activity at the external sphincter help keep urine in."],
      ["Empty the bladder", "When it is time to go, the bladder squeezes and the muscles at the exit relax.", "The pontine micturition center increases sacral parasympathetic output and reduces sympathetic and pudendal activity. Signals through the pelvic nerves cause the detrusor to contract through M3 receptors."]
    ],
    question: "What happens together when you empty your bladder?",
    options: ["The bladder relaxes and the outlet closes", "Both close", "The bladder contracts and the outlet relaxes"],
    why: "The pons coordinates the timing of the bladder muscle and the muscles at the outlet."
  },
  pudendal: {
    name: "Pelvic floor and perineum", nerve: "Pudendal nerve · S2–S4", latin: "Nervus pudendus",
    simple: "Which muscle at the bladder outlet can you control on purpose?",
    steps: [
      ["Leave the pelvis", "A branch from the sacral nerves runs down to the area beneath the pelvis.", "The pudendal nerve forms from the anterior rami of S2 through S4. It exits through the greater sciatic foramen, bends around the ischial spine and enters the perineum through the lesser sciatic foramen."],
      ["Carry sensation", "This nerve helps you feel touch on part of the area you sit on.", "The pudendal nerve runs through the pudendal canal. Its branches include the inferior rectal and perineal nerves and sensory branches to the external genitalia. Skin sensations enter the spinal cord through the dorsal roots."],
      ["Control the outlet", "Ring-shaped muscles help you hold in urine and stool until you are ready to go.", "Motor neurons in Onuf's nucleus in the sacral cord supply the striated muscles of the external urethral and external anal sphincters. Pelvic splanchnic nerves from the same spinal levels carry autonomic fibers."]
    ],
    question: "Which muscle can you control voluntarily with the help of the pudendal nerve?",
    options: ["External urethral sphincter", "Heart muscle", "Stomach smooth muscle"],
    why: "The external sphincter is a striated muscle under voluntary control. The bladder wall uses smooth muscle under autonomic control."
  }
}
