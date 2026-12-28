// Topic lists, written in a compact form so they are easy to edit.
//
//   subject: Topic name@concept1,concept2; Next topic@concept
//
// @concept links a topic to hand-checked videos in videos.js.
// [jemh1] starts an NCERT book: the topics after it are chapters 1, 2, 3... of
// that book, and each one links to the official chapter PDF. [] ends the book.

const PRE = {
  nursery: `
early-maths: Counting 1 to 10@counting; Big and small; Basic shapes@shapes; Colours; Matching and sorting; Simple patterns
english: Letters A to Z@phonics; Letter sounds@phonics; Rhymes and songs; Picture talk; Story time@stories
world: My body@senses,body; My family@family; Animals around us@animals; Fruits and vegetables@food; Good habits@hygiene
hindi: स्वर (Vowels); कविता (Rhymes); चित्र पहचानो (Picture words)`,
  lkg: `
early-maths: Counting 1 to 50@counting; Before, after and between@counting; Shapes around us@shapes; More and less; Adding with objects@addition; Patterns
english: Phonics: letter sounds@phonics; Three-letter words@blending; Rhymes and songs; Story time@stories; Tracing and writing letters
world: My five senses@senses; Parts of a plant@plants; Animals and their homes@animals; Weather and seasons@weather; People who help us; Clean and healthy@hygiene
hindi: स्वर और व्यंजन (Letters); दो अक्षर वाले शब्द (Two-letter words); कविता (Rhymes)`,
  ukg: `
early-maths: Numbers 1 to 100@counting; Tens and ones@placevalue; Addition within 20@addition; Subtraction within 20@subtraction; 2D and 3D shapes@shapes; Telling the time: o'clock@time; Coins and notes
english: Blending sounds@blending; Sight words; Naming words@nouns; Simple sentences; Reading short stories@stories
world: My body and senses@senses,body; How plants grow@plants; Wild, farm and water animals@animals; Day, night and the Moon@moon; Air and water@watercycle; Transport; Saving our Earth@recycle
hindi: मात्राएँ (Vowel signs); सरल शब्द और वाक्य (Words and sentences); कहानियाँ (Stories)`,
};

const LOWER_ENGLISH = {
  1: 'Phonics and blending@phonics,blending; Naming words (nouns)@nouns; Action words (verbs)@verbs; Capital letters and full stops; Reading short stories@stories; Speaking about myself',
  2: 'Nouns@nouns; Verbs@verbs; Describing words (adjectives)@adjectives; Pronouns@pronouns; Punctuation@punctuation; Reading stories@stories; Writing simple sentences',
  3: 'Nouns and pronouns@nouns,pronouns; Verbs and tenses@tenses; Adjectives@adjectives; Punctuation@punctuation; Reading comprehension; Paragraph writing',
  4: 'Common and proper nouns@nouns; Simple tenses@tenses; Adjectives and their order@adjectives; Commas and punctuation@punctuation; Reading comprehension; Informal letters@letter',
  5: 'Parts of speech@nouns,pronouns,adjectives; Tenses@tenses; Subject and verb agreement@agreement; Punctuation@punctuation; Reading comprehension@comprehension; Letter writing@letter',
  6: 'Parts of speech@nouns,pronouns,adjectives; Tenses@tenses; Subject and verb agreement@agreement; Punctuation@punctuation; Reading comprehension@comprehension; Descriptive writing@writing; Letter writing@letter',
  7: 'Tenses@tenses; Subject and verb agreement@agreement; Active and passive voice@voice; Punctuation@punctuation; Reading comprehension@comprehension; Formal and informal letters@letter; Understanding poetry@poetry',
  8: 'Tenses@tenses; Active and passive voice@voice; Reported speech@reported; Reading comprehension@comprehension; Letter writing@letter; Descriptive writing@writing; Understanding poetry@poetry',
  9: 'Tenses@tenses; Subject and verb agreement@agreement; Reported speech@reported; Active and passive voice@voice; Reading comprehension@comprehension; Descriptive writing@writing; Understanding poetry@poetry',
};
const HINDI = {
  low: 'वर्णमाला और मात्राएँ (Alphabet); शब्द और वाक्य (Words and sentences); कविता (Poems); कहानी (Stories)',
  mid: 'संज्ञा (Nouns)@sangya; सर्वनाम (Pronouns); क्रिया (Verbs); विशेषण (Adjectives); पत्र लेखन (Letter writing); अपठित गद्यांश (Unseen passage)',
  high: 'पदबंध (Phrases); वाक्य भेद (Types of sentence)@vakya; समास (Compounds)@samas; मुहावरे (Idioms); पत्र लेखन (Letter writing); अपठित गद्यांश (Unseen passage)',
};

const CBSE = {
  1: `
maths: Numbers to 100@counting; Addition@addition; Subtraction@subtraction; Shapes and space@shapes; Tens and ones@placevalue; Measuring length; Time of day@time; Money; Patterns
english: ${LOWER_ENGLISH[1]}
hindi: ${HINDI.low}
evs: My body and senses@senses,body; My family@family; Plants@plants; Animals@animals; Food@food; Weather@weather`,
  2: `
maths: Numbers and place value@placevalue; Addition and subtraction@addsub; Introduction to multiplication@multiplication; 2D and 3D shapes@shapes; Measuring length and weight; Time@time; Money; Collecting data
english: ${LOWER_ENGLISH[2]}
hindi: ${HINDI.low}
evs: Our body@body; Family and neighbourhood@family; Plants around us@plants; Animals and their homes@animals; Healthy food@food; Keeping clean@hygiene; Water@watercycle`,
  3: `
maths: [cemm1] What's in a Name? (counting)@counting; Toy Joy (solid shapes)@shapes; Double Century (numbers to 200)@placevalue; Vacation with My Nani Maa (adding and subtracting)@addsub; Fun with Shapes@shapes; House of Hundreds-I@placevalue; Raksha Bandhan (multiplication)@multiplication; Fair Share (fractions)@fractions; House of Hundreds-II@placevalue; Fun at Class Party! (length)@measure; Filling and Lifting (capacity and weight)@measure; Give and Take (adding and subtracting)@addsub; Time Goes On@time; The Surajkund Fair (revision)
evs: [ceev1] Family and Friends@family3; Going to the Mela; Celebrating Festivals; Getting to Know Plants@plants; Plants and Animals Live Together@animals; Living in Harmony@animals; Water-- A Precious Gift@water3,watercycle; Food We Eat@food; Staying Healthy and Happy@hygiene; This World of Things; Making Things; Taking Charge of Waste@recycle
english: ${LOWER_ENGLISH[3]}
hindi: ${HINDI.low}`,
  4: `
maths: [demm1] Shapes Around Us@shapes; Hide and Seek (views and positions); Pattern Around Us; Thousands Around Us@placevalue; Sharing and Measuring (fractions)@fractions; Measuring Length@measure; The Cleanest Village (adding and subtracting)@addsub; Weigh it, Pour it@measure; Equal Groups (multiplication and division)@multiplication,division; Elephants, Tigers, and Leopards (big sums)@addsub; Fun with Symmetry@symmetry; Ticking Clocks and Turning Calendar@time; The Transport Museum (multiplication and division)@multiplication,division; Data Handling@data
evs: [deev1] Living Together; Exploring Our Neighbourhood; Nature Trail@animals; Growing up with Nature@plants; Food for Health@food,nutrition; Happy and Healthy Living@hygiene; How Things Work@force; How Things are Made; Different Lands, Different Lives; Our Sky@solar,moon
english: ${LOWER_ENGLISH[4]}
hindi: ${HINDI.low}`,
  5: `
maths: [eemm1] We the Travellers--I (large numbers)@placevalue; Fractions@fractions,equivfractions; Angles as Turns@angles; We the Travellers--II (adding and subtracting)@addsub; Far and Near (distance)@measure; The Dairy Farm (multiplication and division)@multiplication,division; Shapes and Patterns@shapes; Weight and Capacity@measure; Coconut Farm (division)@division; Symmetrical Designs@symmetry; Grandmother's Quilt (area and perimeter)@area,perimeter; Racing Seconds (time)@time; Animal Jumps (factors and multiples)@factors; Maps and Locations@maps; Data Through Pictures@data
evs: [eeev1] Water--The Essence of Life@watercycle,water3; Journey of a River@watercycle; The Mystery of Food@food,nutrition; Our School--A Happy Place; Our Vibrant Country; Some Unique Places; Energy--How Things Work@force; Clothes--How Things are Made; Rhythms of Nature@moon,weather; Earth--Our Shared Home@pollution,recycle
english: ${LOWER_ENGLISH[5]}
hindi: ${HINDI.mid}`,
  6: `
maths: [fegp1] Patterns in Mathematics; Lines and Angles@angles; Number Play; Data Handling and Presentation@data; Prime Time@factors; Perimeter and Area@perimeter,area; Fractions@fractions,equivfractions; Playing with Constructions; Symmetry@symmetry; The Other Side of Zero@integers
science: [fecu1] The Wonderful World of Science; Diversity in the Living World@classification,animals; Mindful Eating: A Path to a Healthy Body@nutrition,food; Exploring Magnets@magnets; Measurement of Length and Motion@measurecurve; Materials Around Us@states; Temperature and its Measurement@heat; A Journey through States of Water@states,watercycle; Methods of Separation in Everyday Life@separation; Living Creatures: Exploring their Characteristics@plants,animals; Nature's Treasures@resources; Beyond Earth@solar
social: [fees1] Locating Places on the Earth@maps; Oceans and Continents@continents; Landforms and Life@landforms; Timeline and Sources of History; India, That Is Bharat; The Beginnings of Indian Civilisation@indus; India's Cultural Roots@buddha; Unity in Diversity@unity; Family and Community; Grassroots Democracy Part 1: Governance@democracy; Grassroots Democracy Part 2: Local Government in Rural Areas; Grassroots Democracy Part 3: Local Government in Urban Areas; The Value of Work; Economic Activities Around Us
english: ${LOWER_ENGLISH[6]}
hindi: ${HINDI.mid}`,
  7: `
maths: [gegp1] Large Numbers Around Us@placevalue; Arithmetic Expressions; A Peek Beyond the Point@decimals; Expressions using Letter-Numbers@algebra; Parallel and Intersecting Lines@anglepairs; Number Play; A Tale of Three Intersecting Lines@triangles; Working with Fractions@fractionops; [gegp2] Geometric Twins@congruence; Operations with Integers@integers; Finding Common Ground@factors; Another Peek Beyond the Point@decimals; Connecting the Dots@data; Constructions and Tilings; Finding the Unknown@lineareq
science: [gecu1] The Ever-Evolving World of Science; Exploring Substances: Acidic, Basic, and Neutral@acids; Electricity: Circuits and their Components@circuit; The World of Metals and Non-metals@metals; Changes Around Us: Physical and Chemical@reactions; Adolescence: A Stage of Growth and Change; Heat Transfer in Nature@heat; Measurement of Time and Motion@motion; Life Processes in Animals@digestion,respiration; Life Processes in Plants@photosynthesis; Light: Shadows and Reflections@reflection; Earth, Moon, and the Sun@moon,solar
social: [gees1] Geographical Diversity of India@physicalindia; Understanding the Weather@weather; Climates of India@climate; New Beginnings: Cities and States; The Rise of Empires@buddha; The Age of Reorganisation; The Gupta Era: An Age of Tireless Creativity; How the Land Becomes Sacred; From the Rulers to the Ruled: Types of Governments@democracy; The Constitution of India - An Introduction@constitution; From Barter to Money@money; Understanding Markets@demand; [gees2] The Story of Indian Farming@agriculture; India and Her Neighbours; Empires and Kingdoms: 6th to 10th Centuries; Turning Tides: 11th and 12th Centuries@sultanate; India, a Home to Many@unity; The State, the Government, and You@democracy; Infrastructure: Engine of India's Development; Banks and the Magic of Finance@money
english: ${LOWER_ENGLISH[7]}
hindi: ${HINDI.mid}`,
  8: `
maths: [hegp1] A Square and a Cube@squares,cubes; Power Play@exponents; A Story of Numbers@binary; Quadrilaterals@quadrilaterals; Number Play@factors2; We Distribute, Yet Things Multiply@algebra; Proportional Reasoning-1@ratio; [hegp2] Fractions in Disguise@percentage; The Baudhayana-Pythagoras Theorem@pythagoras; Proportional Reasoning-2@ratio; Exploring Some Geometric Themes; Tales by Dots and Lines@stats; Algebra Play@lineareq; Area@area
science: [hecu1] Exploring the Investigative World of Science; The Invisible Living World: Beyond Our Naked Eye@microbes,cell; Health: The Ultimate Treasure@immunity; Electricity: Magnetic and Heating Effects@magneticeffects,heatingeffect; Exploring Forces@force,friction; Pressure, Winds, Storms, and Cyclones@pressure,storms; Particulate Nature of Matter@states; Nature of Matter: Elements, Compounds, and Mixtures@mixtures,atoms; The Amazing World of Solutes, Solvents, and Solutions@mixtures; Light: Mirrors and Lenses@reflection,lenses; Keeping Time with the Skies@moon; How Nature Works in Harmony@ecosystem; Our Home: Earth, a Unique Life Sustaining Planet@solar
social: [hees1] Natural Resources and Their Use@resources; Reshaping India's Political Map@sultanate,mughal; The Rise of the Marathas@marathas; The Colonial Era in India@colonial; Universal Franchise and India's Electoral System@elections; The Parliamentary System: Legislature and Executive@parliament; Factors of Production; [hees2] World Geography: Some Glimpses@continents; India's Long Road to Independence@nationalismindia,revolt1857; A Journey Through Indian Architecture; The Role of the Judiciary in Our Society@judiciary; Citizenship: Rights and Duties@rights; Dynamics of Population@population; India's Urban Landscape; Cultural Currents: 13th to 17th Centuries
english: ${LOWER_ENGLISH[8]}
hindi: ${HINDI.mid}`,
  9: `
maths: Number System@realnum; Introduction to Polynomials@polynomials; Sequences and Progressions@ap; Exploring Algebraic Identities@algebra; Linear Equations in Two Variables@lineareq2; Coordinate Geometry@coordinate; Introduction to Euclid's Geometry; Lines and Angles@anglepairs; Triangles - Congruence Theorems@congruence; 4-gons (Quadrilaterals)@quadrilaterals; Circles; Area and Perimeter@area; Surface Area and Volume@surfacearea; Statistics@stats; Introduction to Probability@probability
science: [iesc1] Exploration: Entering the World of Secondary Science; Cell: The Building Block of Life@cell; Tissues in Action@tissues; Describing Motion Around Us@motion; Exploring Mixtures and their Separation@mixtures,separation; How Forces Affect Motion@newton; Work, Energy, and Simple Machines@work; Journey Inside the Atom@atomstructure; Atomic Foundations of Matter@atoms; Sound Waves: Characteristics and Applications@sound; Reproduction: How Life Continues@reproduction; Patterns in Life: Diversity and Classification@classification; Earth as a System: Energy, Matter, and Life@ecosystem,climate
social: [iest1] Understanding Social Science; Shaping of the Earth's Surface@tectonics; Atmosphere and Climate@climate; Early Humans and Beginning of Civilisation@indus; State and Society up to 1000 CE@buddha; Democracy@democracy; Elections@elections; Building Blocks in Economics; The Price Puzzle: What Drives the Market@demand; [iest2] Oceans and Life; Life on Earth@ecosystem; Resistance and Resilience (1000-1700 CE)@sultanate; Governance and Public Policy; Managing Your Personal Finances@interest; From Ideas to Startups
english: ${LOWER_ENGLISH[9]}
hindi: ${HINDI.high}
computer: Computer systems@algorithms; Internet and networks@networks; Cyber safety@cyber; Office tools`,
  10: `
maths: [jemh1] Real Numbers@realnum; Polynomials@polynomials; Pair of Linear Equations in Two Variables@lineareq2; Quadratic Equations@quadratic; Arithmetic Progressions@ap; Triangles@similar; Coordinate Geometry@coordinate; Introduction to Trigonometry@trig; Some Applications of Trigonometry@trig; Circles@tangents; Areas Related to Circles@circlearea; Surface Areas and Volumes@surfacearea,volume; Statistics@stats; Probability@probability
science: [jesc1] Chemical Reactions and Equations@reactions; Acids, Bases and Salts@acids; Metals and Non-metals@metals; Carbon and its Compounds@carbon; Life Processes@digestion,respiration,photosynthesis,heart; Control and Coordination@nervous; How do Organisms Reproduce?@reproduction,humanrepro; Heredity@heredity; Light - Reflection and Refraction@reflection,lenses; The Human Eye and the Colourful World@eye; Electricity@ohm,heatingeffect; Magnetic Effects of Electric Current@magneticeffects,ac; Our Environment@ecosystem
social: [jess3] The Rise of Nationalism in Europe@french; Nationalism in India@nationalismindia; The Making of a Global World@globalisation; The Age of Industrialisation@industrial; Print Culture and the Modern World; [jess1] Resources and Development@resourcesdev; Forest and Wildlife Resources@resources; Water Resources; Agriculture@agriculture; Minerals and Energy Resources@minerals; Manufacturing Industries; Lifelines of National Economy; [jess4] Power-sharing; Federalism@federalism; Gender, Religion and Caste; Political Parties; Outcomes of Democracy@democracy; [jess2] Development; Sectors of the Indian Economy; Money and Credit@moneycredit; Globalisation and the Indian Economy@globalisation; Consumer Rights
english: Tenses@tenses; Subject and verb agreement@agreement; Reported speech@reported; Reading comprehension@comprehension; Formal letters@letter; Analytical paragraph@writing; Understanding poetry@poetry
hindi: ${HINDI.high}
computer: Internet and web services@networks; HTML@html; Python basics@python; Cyber ethics and safety@cyber`,
  11: `
maths: [kemh1] Sets@sets; Relations and Functions@functions; Trigonometric Functions@trig; Complex Numbers and Quadratic Equations@complex; Linear Inequalities@inequalities; Permutations and Combinations@permutations; Binomial Theorem@binomial; Sequences and Series@gp,ap; Straight Lines@lines; Conic Sections@conics; Introduction to Three Dimensional Geometry@threed; Limits and Derivatives@limits,derivatives; Statistics@stats; Probability@probability
physics: [keph1] Units and Measurements@units; Motion in a Straight Line@motion; Motion in a Plane@projectile; Laws of Motion@newton; Work, Energy and Power@work; System of Particles and Rotational Motion@rotation; Gravitation@gravitation; [keph2] Mechanical Properties of Solids; Mechanical Properties of Fluids@fluids; Thermal Properties of Matter@heat; Thermodynamics@thermo; Kinetic Theory; Oscillations@shm; Waves@shm
chemistry: [kech1] Some Basic Concepts of Chemistry@mole; Structure of Atom@atomstructure; Classification of Elements and Periodicity in Properties@periodic; Chemical Bonding and Molecular Structure@bonding; Thermodynamics@thermo; Equilibrium@equilibrium; [kech2] Redox Reactions@redox; Organic Chemistry - Some Basic Principles and Techniques@carbon; Hydrocarbons@hydrocarbons
biology: [kebo1] The Living World@classification; Biological Classification@classification; Plant Kingdom; Animal Kingdom@phyla; Morphology of Flowering Plants; Anatomy of Flowering Plants@tissues; Structural Organisation in Animals; Cell: The Unit of Life@cell; Biomolecules@biomolecules; Cell Cycle and Cell Division; Photosynthesis in Higher Plants@photosynthesis; Respiration in Plants@cellresp; Plant Growth and Development; Breathing and Exchange of Gases@breathing; Body Fluids and Circulation@heart; Excretory Products and their Elimination@excretion; Locomotion and Movement; Neural Control and Coordination@nervous; Chemical Coordination and Integration
accountancy: [keac1] Introduction to Accounting@accounting; Theory Base of Accounting@accounting; Recording of Transactions-I@journal; Recording of Transactions-II@journal2; Bank Reconciliation Statement; Trial Balance and Rectification of Errors; Depreciation, Provisions and Reserves; [keac2] Financial Statements-I@accounting; Financial Statements-II@accounting
business: [kebs1] Business, Trade and Commerce@business; Forms of Business Organisation@businessforms; Private, Public and Global Enterprises; Business Services; Emerging Modes of Business; Social Responsibilities of Business; Formation of a Company; Sources of Business Finance; MSME and Business Entrepreneurship; Internal Trade@gst; International Business
economics: [kest1] Introduction (Statistics for Economics); Collection of Data; Organisation of Data; Presentation of Data@data; Measures of Central Tendency@stats; Correlation; Index Numbers@inflation; Use of Statistical Tools; [keec1] Indian Economy on the Eve of Independence@colonial; Indian Economy 1950-1990; Liberalisation, Privatisation and Globalisation@globalisation; Human Capital Formation in India; Rural Development; Employment; Environment and Sustainable Development; Comparative Development Experiences of India and its Neighbours
history: [kehs1] Writing and City Life@mesopotamia; An Empire Across Three Continents; Nomadic Empires@mongols; The Three Orders; Changing Cultural Traditions@renaissance; Displacing Indigenous Peoples; Paths to Modernisation
geography: [kegy2] Geography as a Discipline@geography; The Origin and Evolution of the Earth@earthlayers; Interior of the Earth@earthlayers; Distribution of Oceans and Continents@tectonics; Geomorphic Processes; Landforms and their Evolution@landforms; Composition and Structure of Atmosphere@atmosphere; Solar Radiation, Heat Balance and Temperature; Atmospheric Circulation and Weather Systems@storms; Water in the Atmosphere@watercycle; World Climate and Climate Change@climate; Water (Oceans); Movements of Ocean Water; Biodiversity and Conservation; [kegy1] India - Location@physicalindia; Structure and Physiography@physicalindia; Drainage System; Climate@climate; Natural Vegetation; Natural Hazards and Disasters
political: [keps2] Constitution: Why and How?@constitution; Rights in the Indian Constitution@rights; Election and Representation@elections; Executive@parliament; Legislature@parliament; Judiciary@judiciary; Federalism@federalism; Local Governments; Constitution as a Living Document@constitution; The Philosophy of the Constitution; [keps1] Political Theory: An Introduction; Freedom; Equality; Social Justice; Rights@rights; Citizenship; Nationalism; Secularism
computer: [kecs1] Computer System@algorithms; Encoding Schemes and Number System@binary; Emerging Trends; Introduction to Problem Solving@algorithms; Getting Started with Python@python; Flow of Control@python; Functions@python; Strings@python; Lists@python; Tuples and Dictionaries@python; Societal Impact@cyber
psychology: [kepy1] What is Psychology?@psychology; Methods of Enquiry in Psychology; Human Development; Sensory, Attentional and Perceptual Processes; Learning; Human Memory; Thinking; Motivation and Emotion
sociology: [kesy1] Sociology and Society@sociology; Terms, Concepts and their Use in Sociology@sociology; Understanding Social Institutions; Culture and Socialisation; Doing Sociology: Research Methods; [kesy2] Social Structure, Stratification and Social Processes in Society; Social Change and Social Order in Rural and Urban Society; Environment and Society; Introducing Western Sociologists; Indian Sociologists
english: Reading comprehension@comprehension; Note-making and summarising; Speech and debate writing@writing; Tenses@tenses; Transformation of sentences@voice; Understanding poetry@poetry`,
  12: `
maths: [lemh1] Relations and Functions@functions; Inverse Trigonometric Functions@invtrig; Matrices@matrices; Determinants@determinants; Continuity and Differentiability@continuity; Application of Derivatives@appderiv; [lemh2] Integrals@integrals; Application of Integrals@areacurve; Differential Equations@diffeq; Vector Algebra@vectors; Three Dimensional Geometry@threed; Linear Programming@inequalities; Probability@bayes
physics: [leph1] Electric Charges and Fields@charges; Electrostatic Potential and Capacitance@capacitor; Current Electricity@current12,kirchhoff; Moving Charges and Magnetism@movingcharges; Magnetism and Matter@magmatter; Electromagnetic Induction@emi; Alternating Current@ac; Electromagnetic Waves@emwaves; [leph2] Ray Optics and Optical Instruments@lensformula; Wave Optics@waveoptics; Dual Nature of Radiation and Matter@photoelectric; Atoms@atomstructure; Nuclei@nuclei; Semiconductor Electronics: Materials, Devices and Simple Circuits@semiconductor
chemistry: [lech1] Solutions@solutions; Electrochemistry@electrochem; Chemical Kinetics@kinetics; The d- and f-Block Elements; Coordination Compounds@coordination; [lech2] Haloalkanes and Haloarenes@haloalkanes; Alcohols, Phenols and Ethers@alcohols; Aldehydes, Ketones and Carboxylic Acids@aldehydes; Amines@amines; Biomolecules@biomolecules
biology: [lebo1] Sexual Reproduction in Flowering Plants@plantrepro; Human Reproduction@humanrepro; Reproductive Health; Principles of Inheritance and Variation@heredity; Molecular Basis of Inheritance@dna; Evolution@evolution; Human Health and Disease@immunity; Microbes in Human Welfare@microbes; Biotechnology: Principles and Processes@biotech; Biotechnology and its Applications@biotech; Organisms and Populations@ecology; Ecosystem@ecosystem; Biodiversity and Conservation
accountancy: [leac1] Accounting for Partnership: Basic Concepts@partnership; Reconstitution of a Partnership Firm - Admission of a Partner@partnership; Reconstitution of a Partnership Firm - Retirement/Death of a Partner@retirement; Dissolution of Partnership Firm; [leac2] Accounting for Share Capital; Issue and Redemption of Debentures; Financial Statements of a Company@accounting; Analysis of Financial Statements@accounting; Accounting Ratios; Cash Flow Statement
business: [lebs1] Nature and Significance of Management@management; Principles of Management@mgmtprinciples; Business Environment; Planning@planning; Organising@organising; Staffing; Directing; Controlling; [lebs2] Financial Management; Marketing; Consumer Protection
economics: [leec2] Introduction (microeconomics)@demand; Theory of Consumer Behaviour@demand,elasticity; Production and Costs; The Theory of the Firm under Perfect Competition; Market Equilibrium@demand; [leec1] Introduction (macroeconomics); National Income Accounting@nationalincome,gdp; Money and Banking@money; Determination of Income and Employment; Government Budget and the Economy; Open Economy Macroeconomics
history: [lehs1] Bricks, Beads and Bones@indus; Kings, Farmers and Towns@buddha; Kinship, Caste and Class; Thinkers, Beliefs and Buildings@buddha; [lehs2] Through the Eyes of Travellers; Bhakti-Sufi Traditions; An Imperial Capital: Vijayanagara; Peasants, Zamindars and the State@mughal; [lehs3] Colonialism and the Countryside@colonial; Rebels and the Raj@revolt1857; Mahatma Gandhi and the Nationalist Movement@nationalismindia; Framing the Constitution@constitution
geography: [legy1] Human Geography: Nature and Scope@humangeo; The World Population@population; Human Development; Primary Activities@farmworld; Secondary Activities; Tertiary and Quaternary Activities; Transport and Communication; International Trade@globalisation; [legy2] Population: Distribution, Density, Growth and Composition@population; Human Settlements; Land Resources and Agriculture@agriculture; Water Resources; Mineral and Energy Resources@minerals; Planning and Sustainable Development in Indian Context; Transport and Communication; International Trade; Geographical Perspective on Selected Issues and Problems@pollution
political: [leps1] The End of Bipolarity@coldwar; Contemporary Centres of Power; Contemporary South Asia; International Organisations; Security in the Contemporary World; Environment and Natural Resources@climate; Globalisation@globalisation; [leps2] Challenges of Nation Building@decolonisation; Era of One-party Dominance; Politics of Planned Development; India's External Relations; Challenges to and Restoration of the Congress System; The Crisis of Democratic Order; Regional Aspirations; Recent Developments in Indian Politics
computer: [lecs1] Exception Handling in Python@python; File Handling in Python@python; Stack@datastruct; Queue@datastruct; Sorting@algorithms; Searching@algorithms; Understanding Data; Database Concepts@sql; Structured Query Language (SQL)@sql; Computer Networks@networks; Data Communication@networks; Security Aspects@cyber; Project Based Learning
psychology: [lepy1] Variations in Psychological Attributes; Self and Personality; Meeting Life Challenges; Psychological Disorders; Therapeutic Approaches; Attitude and Social Cognition; Social Influence and Group Processes
sociology: Demographic structure of Indian society@population; Social institutions; Social inequality and exclusion; Cultural diversity; Change and development in rural society; Change and development in industrial society; Social movements
english: Reading comprehension@comprehension; Note-making and summarising; Letters and job applications@letter; Article and report writing@writing; Understanding poetry@poetry`,
};

const CISCE = {
  1: CBSE[1], 2: CBSE[2],
  3: `
maths: Numbers and place value@placevalue; Addition and subtraction@addsub; Multiplication@multiplication; Division@division; Fractions@fractions; Shapes and symmetry@shapes,symmetry; Length, weight and capacity@measure; Time@time; Money; Pictographs@data
science: Living and non-living things; Plants@plants; Animals@animals; Our body@body; Food@food; Keeping clean@hygiene; Weather and the sky@weather,solar; Water and air@watercycle; Soil@soil
social: Our Earth and the solar system@solar; Continents and oceans@continents; India: our country; People who help us; Festivals; Transport and communication
english: ${LOWER_ENGLISH[3]}
hindi: ${HINDI.low}`,
  4: `
maths: Large numbers and place value@placevalue; Addition and subtraction@addsub; Multiplication and division@multiplication,division; Factors and multiples@factors; Fractions@fractions,equivfractions; Decimals@decimals; Angles and shapes@angles,shapes; Perimeter and area@perimeter,area; Measurement and time@measure,time; Bar graphs@data
science: Food and digestion@digestion,food; Teeth and hygiene@hygiene; How plants make food@photosynthesis; Adaptations in animals@animals; Solids, liquids and gases@states; Force, work and energy@force; Air, water and weather@weather,watercycle; Soil@soil; Pollution@pollution
social: Maps and directions@maps; Landforms of India@physicalindia; Climate and seasons@climate; Natural resources@resources; Our government@democracy; Our history and heritage@indus
english: ${LOWER_ENGLISH[4]}
hindi: ${HINDI.low}`,
  5: `
maths: Large numbers@placevalue; Factors, multiples, HCF and LCM@factors; Fractions@fractionops; Decimals@decimals; Percentage@percentage; Angles and triangles@angles,triangles; Perimeter, area and volume@perimeter,area,volume; Time and speed@time,motion; Data handling@data
science: Reproduction in plants@plantrepro,plants; Human body systems@body,heart; Food and health@nutrition; Simple machines and force@simplemachines,force; States of matter@states; Light and shadows@reflection; The Moon and space@moon,solar; Volcanoes and natural disasters@volcano; Pollution and conservation@pollution,recycle
social: Globe, latitudes and longitudes@maps; Climate zones@climate; Freedom struggle@nationalismindia; Our Constitution and government@constitution; The United Nations; Transport and communication
english: ${LOWER_ENGLISH[5]}
hindi: ${HINDI.mid}`,
  6: `
maths: Number system and place value@placevalue; Integers@integers; HCF and LCM@factors; Fractions@fractions,equivfractions; Decimals@decimals; Ratio and proportion@ratio; Percentage@percentage; Introduction to algebra@algebra; Angles and triangles@angles,triangles; Symmetry@symmetry; Perimeter and area@perimeter,area; Data handling@data; Sets@sets
physics: Matter@states; Physical quantities and measurement@measurecurve; Force@force,friction; Simple machines@simplemachines; Light@reflection; Magnetism@magnets
chemistry: Introduction to chemistry; Elements, compounds and mixtures@mixtures; Separation of mixtures@separation; Matter@states; Water@watercycle; Air and atmosphere@atmosphere
biology: Plant life: leaf, flower and fruit@plants,photosynthesis; The cell@cell; Digestive system@digestion; Respiratory system@respiration; Circulatory system@heart; Health and hygiene@hygiene; Habitat and adaptation@animals
history-civics: Harappan civilisation@indus; Vedic age; Buddhism and Jainism@buddha; The Mauryan Empire@buddha; The Gupta Empire; Local self-government; Rural and urban administration
geography: Globe, latitudes and longitudes@maps; Landforms@landforms; Water bodies@continents; Agriculture@farmworld; Minerals@minerals; Continents: North and South America@continents
computer: Parts of a computer; Word processing; Presentations; Internet safety@cyber; Introduction to programming@algorithms
english: ${LOWER_ENGLISH[6]}
hindi: ${HINDI.mid}`,
  7: `
maths: Integers@integers; Rational numbers; Fractions and decimals@fractionops,decimals; Exponents@exponents; Ratio and proportion@ratio; Percentage, profit and loss@percentage; Simple interest@interest; Algebraic expressions@algebra; Linear equations@lineareq; Lines and angles@anglepairs; Triangles and Pythagoras@triangles,pythagoras; Congruent triangles@congruence; Perimeter and area@perimeter,area,circlearea; Data handling and probability@data,probability; Sets@sets
physics: Physical quantities and measurement; Motion@motion; Energy@work; Light@reflection; Heat@heat; Sound@sound; Electricity and magnetism@circuit,magnets
chemistry: Matter and its composition@states; Physical and chemical changes@reactions; Elements, compounds and mixtures@mixtures; Atoms, molecules and radicals@atoms; Language of chemistry@reactions; Metals and non-metals@metals; Air and atmosphere@atmosphere
biology: Plant and animal tissues@tissues; Classification of plants@classification; Classification of animals@phyla; Photosynthesis and respiration@photosynthesis,respiration; Excretion in humans@excretion; Nervous system@nervous; Allergy
history-civics: Medieval Europe; Rise of Islam; The Turkish invaders; The Delhi Sultanate@sultanate; The Mughal Empire@mughal; The Indian Constitution@constitution; Fundamental rights and duties@rights
geography: Representation of geographical features@maps; Atmosphere@atmosphere; Weather and climate@weather,climate; Weathering and soil@soil; Industries; Energy resources@minerals; Continents: Europe, Africa and Australia@continents
computer: Number system@binary; Spreadsheets; HTML basics@html; Computer viruses@cyber; Introduction to programming@algorithms
english: ${LOWER_ENGLISH[7]}
hindi: ${HINDI.mid}`,
  8: `
maths: Rational numbers; Exponents@exponents; Squares and square roots@squares; Cubes and cube roots@cubes; Sets@sets; Percentage, profit and loss@percentage; Simple and compound interest@interest,compound; Direct and inverse variation@ratio; Algebraic identities and factorisation@algebra; Linear equations and inequations@lineareq,inequalities; Quadrilaterals@quadrilaterals; Area and volume@area,volume; Data handling@stats; Probability@probability
physics: Matter@states; Physical quantities: density; Force and pressure@force,pressure; Energy@work; Light energy@lenses; Heat transfer@heat; Sound@sound; Electricity@circuit
chemistry: Matter@states; Elements, compounds and mixtures@mixtures; Atomic structure@atomstructure; Language of chemistry@reactions; Chemical reactions@reactions; Hydrogen; Water; Carbon and its compounds@carbon
biology: Transport in plants@tissues; Reproduction in plants and animals@reproduction; Ecosystems@ecosystem; The endocrine system; Circulatory system@heart; Nervous system@nervous; Health and hygiene@immunity; Food production
history-civics: The Industrial Revolution@industrial; The French Revolution@french; Decline of the Mughal Empire@mughal; Rise of independent states@marathas; British expansion in India@colonial; The Great Uprising of 1857@revolt1857; The struggle for freedom@nationalismindia; The Union Legislature@parliament; The Judiciary@judiciary; The United Nations
geography: Representation of features on maps@maps; Population dynamics@population; Urbanisation; Natural and man-made disasters@volcano; Asia: climate and people@climate; India: climate, vegetation and human resources@physicalindia
computer: Operating systems; Algorithms and flowcharts@algorithms; Introduction to Java or Python@java,python; Networks@networks; Cyber safety@cyber
english: ${LOWER_ENGLISH[8]}
hindi: ${HINDI.mid}`,
  9: `
maths: Rational and irrational numbers@realnum; Compound interest@compound; Expansions and factorisation@algebra; Simultaneous linear equations@lineareq2; Indices@exponents; Logarithms@logs; Triangles and congruency@congruence; Mid-point theorem; Pythagoras theorem@pythagoras; Rectilinear figures@quadrilaterals; Circle: chords and arcs; Statistics@stats; Mean and median@stats; Area and perimeter@area,circlearea; Surface area and volume of solids@surfacearea; Trigonometrical ratios@trig; Coordinate geometry@coordinate
physics: Measurements and experimentation@units; Motion in one dimension@motion; Laws of motion@newton; Pressure in fluids and atmospheric pressure@pressure; Upthrust, Archimedes' principle and floatation; Heat and energy@heat; Reflection of light@reflection; Propagation of sound waves@sound; Current electricity@ohm; Magnetism@magnets
chemistry: The language of chemistry@reactions; Chemical changes and reactions@reactions; Water; Atomic structure and chemical bonding@atomstructure,bonding; The periodic table@periodic; Study of the first element: hydrogen; Study of gas laws; Atmospheric pollution@pollution
biology: Cell: the unit of life@cell; Tissues@tissues; The flower@plants; Pollination and fertilisation@pollination,plantrepro; Seeds: structure and germination@plants; Respiration in plants@cellresp; Five kingdom classification@classification; Economic importance of bacteria and fungi@microbes; Nutrition and digestion@nutrition,digestion; Skeleton: movement and locomotion; Skin; The respiratory system@respiration; Hygiene and diseases@immunity; Waste management@recycle
history-civics: The Harappan civilisation@indus; The Vedic period; Jainism and Buddhism@buddha; The Mauryan Empire@buddha; The Sangam age; The age of the Guptas; Medieval India: the Cholas and the Delhi Sultanate@sultanate; The Mughal Empire@mughal; The Renaissance@renaissance; The Industrial Revolution@industrial; Our Constitution@constitution; Elections@elections; Local self-government
geography: Earth as a planet; Geographic grid: latitudes and longitudes@maps; Rotation and revolution@moon; Earth's structure@earthlayers; Landforms of the Earth@landforms; Rocks; Volcanoes@volcano; Earthquakes@tectonics; Weathering and denudation; Hydrosphere; Atmosphere@atmosphere; Insolation, pressure belts and winds@storms; Humidity and precipitation@watercycle; Pollution@pollution; Natural regions of the world@climate
computer: Introduction to object-oriented programming@java; Elementary concepts of objects and classes@java; Values and data types@java; Operators in Java@java; Input in Java@java; Conditional constructs@java; Iterative constructs@java; Computing and ethics@cyber
economics: Introduction to economics; Types of economies; Indian economy: an overview; Main sectors of the economy; Agriculture@agriculture; Industries; Infrastructure
english: ${LOWER_ENGLISH[9]}
hindi: ${HINDI.high}`,
  10: `
maths: Goods and Services Tax (GST)@gst; Banking: recurring deposits; Shares and dividends@shares; Linear inequations@inequalities; Quadratic equations@quadratic; Ratio and proportion@ratio; Factorisation and remainder theorem@polynomials; Matrices@matrices; Arithmetic and geometric progression@ap,gp; Coordinate geometry: section formula and equation of a line@coordinate,lines; Similarity@similar; Loci; Circles and tangents@tangents; Mensuration: cylinder, cone and sphere@volume,surfacearea; Trigonometry: identities, heights and distances@trig; Statistics: mean, median, mode@stats; Probability@probability
physics: Force: moments and equilibrium@force; Work, energy and power@work; Machines: levers and pulleys@pulleys; Refraction of light at plane surfaces@lenses; Refraction through a lens@lenses; Spectrum@emwaves; Sound@sound; Current electricity@ohm; Household circuits@household; Electromagnetism@magneticeffects; Calorimetry@calorimetry; Radioactivity@nuclei
chemistry: Periodic properties@periodic; Chemical bonding@bonding; Acids, bases and salts@acids; Analytical chemistry; Mole concept and stoichiometry@mole; Electrolysis@electrochem; Metallurgy@metals; Study of compounds: HCl, ammonia, nitric and sulphuric acid; Organic chemistry@carbon,hydrocarbons
biology: Cell cycle and cell division; Genetics@heredity; Absorption by roots@tissues; Transpiration@transpiration; Photosynthesis@photosynthesis; Chemical coordination in plants; The circulatory system@heart; The excretory system@excretion; The nervous system@nervous; Sense organs@eye; The endocrine system; The reproductive system@humanrepro; Human evolution@evolution; Population and its control@population; Human impact on the environment@pollution
history-civics: The First War of Independence, 1857@revolt1857; Growth of nationalism@nationalismindia; First phase: the Early Nationalists; The Partition of Bengal; Mahatma Gandhi and the national movement@nationalismindia; Forward Bloc and the INA; Independence and partition@decolonisation; The First World War@ww1; Rise of dictatorships@nazism; The Second World War@ww2; The United Nations; The Union Parliament@parliament; The President and Vice-President; Prime Minister and Council of Ministers@parliament; The Supreme Court and High Courts@judiciary
geography: Interpretation of topographical maps@maps; Map of India@physicalindia; Climate of India@climate; Soil resources@soil; Natural vegetation; Water resources; Mineral and energy resources@minerals; Agriculture@agriculture; Manufacturing industries; Transport; Waste management@recycle
computer: Class as the basis of all computation@java; User-defined methods@java; Constructors@java; Library classes@java; Encapsulation@java; Arrays@java; String handling@java
economics: Factors of production; Theory of demand@demand; Theory of supply@demand; Elasticity of demand@elasticity; Meaning of market; Banking and money@money; Inflation@inflation; Public finance
commerce: Commercial organisations; Stakeholders; Marketing; Advertising and sales promotion; Finance and accounting@accounting; Banking@money; Human resources; Consumer awareness
english: Composition writing@writing; Letter and notice writing@letter; Reading comprehension@comprehension; Tenses and prepositions@tenses; Reported speech@reported; Active and passive voice@voice; Understanding poetry@poetry
hindi: ${HINDI.high}`,
  11: `
maths: Sets@sets; Relations and functions@functions; Trigonometry@trig; Complex numbers@complex; Quadratic equations@quadratic; Permutations and combinations@permutations; Binomial theorem@binomial; Sequences and series@ap,gp; Straight lines and circles@lines; Limits and derivatives@limits,derivatives; Statistics@stats; Probability@probability; Conic sections@conics; Introduction to 3D geometry@threed
physics: Units and measurements@units; Kinematics@motion,projectile; Laws of motion@newton; Work, energy and power@work; Rotational motion@rotation; Gravitation@gravitation; Properties of bulk matter@fluids; Heat and thermodynamics@thermo,heat; Kinetic theory of gases; Oscillations and waves@shm
chemistry: Some basic concepts of chemistry@mole; Structure of atom@atomstructure; Periodicity in properties@periodic; Chemical bonding@bonding; Chemical thermodynamics@thermo; Equilibrium@equilibrium; Redox reactions@redox; Organic chemistry: basic principles@carbon; Hydrocarbons@hydrocarbons
biology: Diversity of living organisms@classification,phyla; Structural organisation@tissues; Cell: structure and function@cell,biomolecules; Plant physiology@photosynthesis,cellresp; Human physiology: breathing and circulation@breathing,heart; Human physiology: excretion@excretion; Human physiology: neural control@nervous
accountancy: Basic accounting concepts@accounting; Journal@journal; Ledger and cash book@journal2; Bank reconciliation statement; Trial balance; Depreciation; Final accounts@accounting; Rectification of errors
business: Nature and purpose of business@business; Forms of business organisation@businessforms; Social responsibility; Sources of finance; Trade@gst; Emerging modes of business
economics: Understanding economics; Indian economic development@colonial; Statistics: data presentation@data; Measures of central tendency@stats; Index numbers@inflation
history: Growth of nationalism in India@nationalismindia; Gandhian nationalism@nationalismindia; The First World War@ww1; The Russian Revolution@russian; The Great Depression; Rise of dictatorships in Europe@nazism
geography: Geography as a discipline@geography; Earth's interior and plate tectonics@earthlayers,tectonics; Landforms@landforms; Atmosphere and climate@atmosphere,climate; Hydrosphere@watercycle; Biosphere@ecosystem
political: Political theory; The state; Sovereignty; Law, liberty and equality; Constitutions@constitution; Franchise and representation@elections
computer: Numbers and binary@binary; Propositional logic and hardware; Introduction to Java objects@java; Control statements@java; Arrays and strings@java; Recursion@algorithms; Ethics and cyber safety@cyber
psychology: What is psychology?@psychology; Methods of psychology; Sensation and perception; Learning; Memory; Motivation and emotion
sociology: Introduction to sociology@sociology; Basic concepts@sociology; Social institutions; Culture and socialisation; Social structure
english: Reading comprehension@comprehension; Composition@writing; Directed writing; Transformation of sentences@voice; Understanding poetry@poetry`,
  12: `
maths: Relations and functions@functions; Inverse trigonometric functions@invtrig; Matrices and determinants@matrices,determinants; Continuity and differentiability@continuity; Applications of derivatives@appderiv; Integrals@integrals; Differential equations@diffeq; Probability@bayes; Vectors@vectors; Three-dimensional geometry@threed; Applications of integrals@areacurve; Linear programming@inequalities; Application of calculus in commerce@appderiv
physics: Electrostatics@charges,capacitor; Current electricity@current12,kirchhoff; Magnetic effects of current and magnetism@movingcharges,magmatter; Electromagnetic induction and alternating currents@emi,ac; Electromagnetic waves@emwaves; Optics@lensformula,waveoptics; Dual nature of radiation and matter@photoelectric; Atoms and nuclei@atomstructure,nuclei; Electronic devices@semiconductor
chemistry: Solutions@solutions; Electrochemistry@electrochem; Chemical kinetics@kinetics; d- and f-block elements; Coordination compounds@coordination; Haloalkanes and haloarenes@haloalkanes; Alcohols, phenols and ethers@alcohols; Aldehydes, ketones and carboxylic acids@aldehydes; Organic compounds containing nitrogen@amines; Biomolecules@biomolecules
biology: Reproduction@plantrepro,humanrepro; Genetics@heredity,dna; Evolution@evolution; Biology and human welfare@immunity,microbes; Biotechnology and its applications@biotech; Ecology and environment@ecology,ecosystem
accountancy: Partnership accounts: fundamentals@partnership; Admission of a partner@partnership; Retirement and death of a partner@retirement; Dissolution; Issue of shares; Debentures; Company final accounts@accounting; Ratio analysis; Cash flow statement
business: Business environment; Principles and functions of management@management,mgmtprinciples; Planning@planning; Organising@organising; Staffing, directing and controlling; Financing; Marketing; Consumer protection
economics: Demand and law of demand@demand; Elasticity of demand@elasticity; Supply@demand; Production and cost; Market forms; National income@nationalincome,gdp; Money and banking@money; Balance of payments and exchange rate; Public finance; Theory of income and employment
history: Quit India to independence@nationalismindia; Establishment of Indian democracy@constitution; Movements for women's rights; India's foreign policy; The Second World War@ww2; The Cold War@coldwar; Decolonisation@decolonisation
geography: India: location and physical features@physicalindia; Population@population; Settlements; Resources and development@resourcesdev; Agriculture@agriculture; Industries; Transport and trade@globalisation
political: Forms of government@democracy; The legislature@parliament; The executive@parliament; The judiciary@judiciary; Fundamental rights and duties@rights; Local self-government; Democracy in India@democracy
computer: Boolean algebra; Computer hardware: logic gates; Programming with Java objects@java; Inheritance and interfaces@java; Data structures@datastruct; Complexity and Big O@algorithms
psychology: Intelligence and personality; Lifespan development; Stress and health; Psychological disorders; Therapeutic approaches; Social thought and behaviour
sociology: Religion; Tribal communities in India; Structural and cultural change; Education and mass media; Social movements
english: Reading comprehension@comprehension; Composition@writing; Directed writing and proposals; Transformation of sentences@voice; Understanding poetry@poetry`,
};

// Lighter list for every other board: ideas common to most syllabuses.
const BAND = {
  primary: `
maths: Counting and numbers@counting; Place value@placevalue; Addition and subtraction@addsub,addition; Multiplication@multiplication; Shapes@shapes; Time@time; Measurement@measure
evs: Plants@plants; Animals@animals; Our body@body,senses; Food@food; Water@watercycle; Weather@weather; Earth and space@solar
english: ${LOWER_ENGLISH[2]}`,
  upper: `
maths: Place value and large numbers@placevalue; Multiplication and division@multiplication,division; Factors and multiples@factors; Fractions@fractions,equivfractions; Decimals@decimals; Angles and shapes@angles,shapes; Perimeter and area@perimeter,area; Data handling@data
evs: Plants and how they make food@photosynthesis,plants; Animals and habitats@animals; Human body@digestion,heart; Food and nutrition@nutrition; States of matter@states; Force and energy@force; Solar system@solar; Pollution and recycling@pollution,recycle
social: Maps@maps; Continents and oceans@continents; Landforms@landforms; Our government@democracy
english: ${LOWER_ENGLISH[4]}`,
  middle: `
maths: Integers@integers; Fractions and decimals@fractionops,decimals; Ratio and percentage@ratio,percentage; Exponents, squares and cubes@exponents,squares,cubes; Algebraic expressions@algebra; Linear equations@lineareq; Lines, angles and triangles@anglepairs,triangles; Quadrilaterals@quadrilaterals; Area and volume@area,volume; Data and probability@data,probability; Simple and compound interest@interest,compound
science: Cells and microorganisms@cell,microbes; Nutrition in plants and animals@photosynthesis,digestion; Respiration and circulation@respiration,heart; Matter and its changes@states,reactions; Acids, bases and salts@acids; Metals and non-metals@metals; Force, friction and pressure@force,friction,pressure; Heat@heat; Light@reflection; Sound@sound; Electricity and magnets@circuit,magnets; Ecosystems and pollution@ecosystem,pollution
social: Early civilisations@indus; Medieval India@sultanate,mughal; Colonial rule and 1857@colonial,revolt1857; Freedom movement@nationalismindia; Constitution and rights@constitution,rights; Parliament and judiciary@parliament,judiciary; Maps and the Earth@maps,earthlayers; Weather and climate@weather,climate; Natural resources@resources
english: ${LOWER_ENGLISH[7]}`,
  secondary: `
maths: Real numbers@realnum; Polynomials@polynomials; Linear equations in two variables@lineareq2; Quadratic equations@quadratic; Arithmetic progressions@ap; Triangles and similarity@congruence,similar; Circles@tangents,circlearea; Coordinate geometry@coordinate; Trigonometry@trig; Surface area and volume@surfacearea,volume; Statistics@stats; Probability@probability
science: Motion and laws of motion@motion,newton; Gravitation@gravitation; Work and energy@work; Sound@sound; Light@reflection,lenses,eye; Electricity and magnetism@ohm,magneticeffects; Atoms and molecules@atoms,atomstructure; Chemical reactions@reactions; Acids, bases and salts@acids; Metals and carbon compounds@metals,carbon; Periodic table@periodic; Cells and tissues@cell,tissues; Life processes@digestion,respiration,heart; Reproduction and heredity@reproduction,heredity; Environment@ecosystem
social: The French Revolution@french; Nationalism in India@nationalismindia; World Wars@ww1,ww2; Physical features and climate of India@physicalindia,climate; Resources and agriculture@resourcesdev,agriculture; Democracy and federalism@democracy,federalism; Money and credit@moneycredit; Globalisation@globalisation
english: ${LOWER_ENGLISH[9]}`,
  senior: `
maths: Sets, relations and functions@sets,functions; Trigonometry@trig,invtrig; Complex numbers@complex; Permutations, combinations and binomial theorem@permutations,binomial; Lines and conic sections@lines,conics; Matrices and determinants@matrices,determinants; Limits and differentiation@limits,derivatives; Integration@integrals,areacurve; Differential equations@diffeq; Vectors and 3D geometry@vectors,threed; Probability@bayes
physics: Units and kinematics@units,motion,projectile; Laws of motion and energy@newton,work; Rotation and gravitation@rotation,gravitation; Fluids and thermodynamics@fluids,thermo; Oscillations and waves@shm; Electrostatics@charges,capacitor; Current electricity@current12,kirchhoff; Magnetism and induction@movingcharges,emi; Optics@lensformula,waveoptics; Modern physics@photoelectric,nuclei; Semiconductors@semiconductor
chemistry: Mole concept@mole; Atomic structure and periodicity@atomstructure,periodic; Chemical bonding@bonding; Thermodynamics and equilibrium@thermo,equilibrium; Redox and electrochemistry@redox,electrochem; Solutions and kinetics@solutions,kinetics; Coordination compounds@coordination; Hydrocarbons@hydrocarbons; Organic functional groups@haloalkanes,alcohols,aldehydes,amines; Biomolecules@biomolecules
biology: Classification@classification,phyla; Cell and biomolecules@cell,biomolecules; Plant physiology@photosynthesis,cellresp; Human physiology@breathing,heart,excretion,nervous; Reproduction@plantrepro,humanrepro; Genetics and evolution@heredity,dna,evolution; Health and disease@immunity; Biotechnology@biotech; Ecology@ecology,ecosystem
accountancy: Introduction to accounting@accounting; Journal and ledger@journal,journal2; Partnership accounts@partnership,retirement; Financial statements@accounting
business: Nature of business@business; Forms of organisation@businessforms; Management@management,mgmtprinciples; Planning and organising@planning,organising
economics: Demand and supply@demand; Elasticity@elasticity; National income@nationalincome,gdp; Money and inflation@money,inflation; Statistics@stats
history: Early Indian civilisations@indus,buddha; The Mughal Empire@mughal; Colonial rule and 1857@colonial,revolt1857; Freedom movement@nationalismindia; World Wars and the Cold War@ww1,ww2,coldwar
geography: Interior of the Earth and landforms@earthlayers,landforms; Climate@climate,atmosphere; Population@population; Agriculture and resources@agriculture,minerals
political: Constitution and rights@constitution,rights; Parliament and judiciary@parliament,judiciary; Elections and federalism@elections,federalism; Globalisation@globalisation
computer: Number systems@binary; Python@python; Data structures and algorithms@datastruct,algorithms; Databases and SQL@sql; Networks and security@networks,cyber
english: ${LOWER_ENGLISH[9]}`,
};
const COMMON = {
  1: BAND.primary, 2: BAND.primary, 3: BAND.upper, 4: BAND.upper, 5: BAND.upper,
  6: BAND.middle, 7: BAND.middle, 8: BAND.middle, 9: BAND.secondary, 10: BAND.secondary,
  11: BAND.senior, 12: BAND.senior,
};

export const SYLLABUS = {
  cbse: { ...PRE, ...CBSE },
  cisce: { ...PRE, ...CISCE },
  common: { ...PRE, ...COMMON },
};
