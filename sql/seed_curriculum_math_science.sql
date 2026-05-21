-- Seed: Math and Science Syllabus (Grades 6–12)
USE stem_quest;

-- Subjects
INSERT IGNORE INTO subjects (key_slug, name) VALUES
('math','Mathematics'),
('science','Science');

SET @math := (SELECT id FROM subjects WHERE key_slug='math');
SET @science := (SELECT id FROM subjects WHERE key_slug='science');

-- =====================
-- MATHEMATICS: CLASS 6
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Knowing Our Numbers', 1);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'place-value','Place Value & Face Value',1),
(@chap,'estimation','Estimation & Rounding',2),
(@chap,'large-numbers','Reading Large Numbers',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Whole Numbers', 2);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'natural-vs-whole','Natural vs Whole Numbers',1),
(@chap,'numberline','Number Line & Successor/Predecessor',2),
(@chap,'properties','Properties: Closure, Commutative, Associative',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Playing with Numbers', 3);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'factors-multiples','Factors & Multiples',1),
(@chap,'prime-composite','Prime & Composite; Tests of Divisibility',2),
(@chap,'lcm-hcf','LCM & HCF',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Basic Geometrical Ideas', 4);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'points-lines','Points, Lines, Line Segments, Rays',1),
(@chap,'angles','Angles & Their Types',2),
(@chap,'polygons-circles','Polygons & Circles',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Integers', 5);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'representation','Representation on Number Line',1),
(@chap,'addition-subtraction','Addition & Subtraction of Integers',2),
(@chap,'applications','Word Problems & Applications',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Fractions', 6);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'like-unlike','Like/Unlike Fractions & Comparison',1),
(@chap,'equivalent','Equivalent Fractions & Simplification',2),
(@chap,'operations','Addition/Subtraction of Fractions',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Decimals', 7);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'place-value-dec','Place Value in Decimals',1),
(@chap,'compare-dec','Comparing & Rounding Decimals',2),
(@chap,'operations-dec','Operations on Decimals',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Data Handling', 8);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'pictographs','Pictographs',1),
(@chap,'bar-graphs','Bar Graphs',2),
(@chap,'interpretation','Reading & Interpreting Data',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Mensuration', 9);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'perimeter','Perimeter of Simple Figures',1),
(@chap,'area-rect-sq','Area of Rectangle/Square',2),
(@chap,'units','Units & Conversions',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Algebra', 10);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'variables','Variables & Algebraic Expressions',1),
(@chap,'simple-equations','Simple Equations',2),
(@chap,'patterns','Patterns & Rules',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Ratio and Proportion', 11);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'ratio','Understanding Ratios',1),
(@chap,'proportion','Proportion & Unitary Method',2),
(@chap,'applications-rp','Applications',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Symmetry', 12);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'line-symmetry','Line Symmetry',1),
(@chap,'reflections','Reflections & Patterns',2),
(@chap,'designs','Symmetry in Designs',3);

INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@math, 6, 'Practical Geometry', 13);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'draw-line','Drawing Line Segments & Angles',1),
(@chap,'bisectors','Bisectors & Perpendiculars',2),
(@chap,'triangles','Constructing Triangles',3);

-- =====================
-- MATHEMATICS: CLASS 7
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@math,7,'Integers',1),
(@math,7,'Fractions and Decimals',2),
(@math,7,'Data Handling',3),
(@math,7,'Simple Equations',4),
(@math,7,'Lines and Angles',5),
(@math,7,'The Triangle and its Properties',6),
(@math,7,'Congruence of Triangles',7),
(@math,7,'Comparing Quantities',8),
(@math,7,'Rational Numbers',9),
(@math,7,'Practical Geometry',10),
(@math,7,'Perimeter and Area',11),
(@math,7,'Algebraic Expressions',12),
(@math,7,'Exponents and Powers',13),
(@math,7,'Symmetry',14),
(@math,7,'Visualising Solid Shapes',15);

-- For brevity, sample topics for a few chapters (extend similarly as needed)
SET @chap := (SELECT id FROM chapters WHERE subject_id=@math AND grade_level=7 AND title='Integers');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'operations','Operations with Integers',1),
(@chap,'properties','Properties of Integers',2),
(@chap,'numberline','Representation on Number Line',3);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@math AND grade_level=7 AND title='Fractions and Decimals');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'operations-frac','Operations on Fractions',1),
(@chap,'operations-dec','Operations on Decimals',2),
(@chap,'applications','Applications',3);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@math AND grade_level=7 AND title='Simple Equations');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'form-equations','Forming Equations',1),
(@chap,'solve-one-step','Solving One-step Equations',2),
(@chap,'applications','Applications',3);

-- =====================
-- MATHEMATICS: CLASS 8
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@math,8,'Rational Numbers',1),
(@math,8,'Linear Equations in One Variable',2),
(@math,8,'Understanding Quadrilaterals',3),
(@math,8,'Practical Geometry',4),
(@math,8,'Data Handling',5),
(@math,8,'Squares and Square Roots',6),
(@math,8,'Cubes and Cube Roots',7),
(@math,8,'Comparing Quantities',8),
(@math,8,'Algebraic Expressions and Identities',9),
(@math,8,'Mensuration',10),
(@math,8,'Exponents and Powers',11),
(@math,8,'Direct and Inverse Proportions',12),
(@math,8,'Factorisation',13),
(@math,8,'Introduction to Graphs',14),
(@math,8,'Playing with Numbers',15);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@math AND grade_level=8 AND title='Linear Equations in One Variable');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'on-both-sides','Variables on Both Sides',1),
(@chap,'reducing','Reducing to Simpler Form',2),
(@chap,'applications','Applications',3);

-- =====================
-- MATHEMATICS: CLASS 9
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@math,9,'Number Systems',1),
(@math,9,'Polynomials',2),
(@math,9,'Coordinate Geometry',3),
(@math,9,'Linear Equations in Two Variables',4),
(@math,9,'Introduction to Euclid''s Geometry',5),
(@math,9,'Lines and Angles',6),
(@math,9,'Triangles',7),
(@math,9,'Quadrilaterals',8),
(@math,9,'Areas of Parallelograms and Triangles',9),
(@math,9,'Circles',10),
(@math,9,'Constructions',11),
(@math,9,'Heron''s Formula',12),
(@math,9,'Surface Areas and Volumes',13),
(@math,9,'Statistics',14),
(@math,9,'Probability',15);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@math AND grade_level=9 AND title='Polynomials');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'degrees-terms','Degrees & Terms',1),
(@chap,'zeros-polynomial','Zeros of a Polynomial',2),
(@chap,'division-algorithm','Division Algorithm',3);

-- =====================
-- MATHEMATICS: CLASS 10
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@math,10,'Real Numbers',1),
(@math,10,'Polynomials',2),
(@math,10,'Pair of Linear Equations in Two Variables',3),
(@math,10,'Quadratic Equations',4),
(@math,10,'Arithmetic Progressions',5),
(@math,10,'Triangles',6),
(@math,10,'Coordinate Geometry',7),
(@math,10,'Introduction to Trigonometry',8),
(@math,10,'Applications of Trigonometry',9),
(@math,10,'Circles',10),
(@math,10,'Constructions',11),
(@math,10,'Areas Related to Circles',12),
(@math,10,'Surface Areas and Volumes',13),
(@math,10,'Statistics',14),
(@math,10,'Probability',15);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@math AND grade_level=10 AND title='Quadratic Equations');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'roots','Roots & Discriminant',1),
(@chap,'factorisation','Factorisation Method',2),
(@chap,'completing-square','Completing the Square',3);

-- =====================
-- MATHEMATICS: CLASS 11
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@math,11,'Sets',1),
(@math,11,'Relations and Functions',2),
(@math,11,'Trigonometric Functions',3),
(@math,11,'Principle of Mathematical Induction',4),
(@math,11,'Complex Numbers and Quadratic Equations',5),
(@math,11,'Linear Inequalities',6),
(@math,11,'Permutations and Combinations',7),
(@math,11,'Binomial Theorem',8),
(@math,11,'Sequences and Series',9),
(@math,11,'Straight Lines',10),
(@math,11,'Conic Sections',11),
(@math,11,'Introduction to Three Dimensional Geometry',12),
(@math,11,'Limits and Derivatives',13),
(@math,11,'Mathematical Reasoning',14),
(@math,11,'Statistics',15),
(@math,11,'Probability',16);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@math AND grade_level=11 AND title='Complex Numbers and Quadratic Equations');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'complex-plane','Complex Plane & Argand Diagram',1),
(@chap,'algebra-complex','Algebra of Complex Numbers',2),
(@chap,'quadratic-roots','Quadratic Equations in C',3);

-- =====================
-- MATHEMATICS: CLASS 12
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@math,12,'Relations and Functions',1),
(@math,12,'Inverse Trigonometric Functions',2),
(@math,12,'Matrices',3),
(@math,12,'Determinants',4),
(@math,12,'Continuity and Differentiability',5),
(@math,12,'Applications of Derivatives',6),
(@math,12,'Integrals',7),
(@math,12,'Applications of Integrals',8),
(@math,12,'Differential Equations',9),
(@math,12,'Vector Algebra',10),
(@math,12,'Three-Dimensional Geometry',11),
(@math,12,'Linear Programming',12),
(@math,12,'Probability',13);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@math AND grade_level=12 AND title='Matrices');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'types','Types of Matrices',1),
(@chap,'operations','Operations & Properties',2),
(@chap,'inverse','Inverse of a Matrix',3);

-- =====================
-- SCIENCE: CLASS 6
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,6,'Food: Where Does It Come From?',1),
(@science,6,'Components of Food',2),
(@science,6,'Fibre to Fabric',3),
(@science,6,'Sorting Materials and Groups',4),
(@science,6,'Separation of Substances',5),
(@science,6,'Changes Around Us',6),
(@science,6,'Getting to Know Plants',7),
(@science,6,'Body Movements',8),
(@science,6,'The Living Organisms – Habitats & Adaptations',9),
(@science,6,'Motion and Measurement of Distances',10),
(@science,6,'Light, Shadows and Reflections',11),
(@science,6,'Electricity and Circuits',12),
(@science,6,'Fun with Magnets',13),
(@science,6,'Water',14),
(@science,6,'Air Around Us',15),
(@science,6,'Garbage In, Garbage Out',16);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@science AND grade_level=6 AND title='Components of Food');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'nutrients','Nutrients: Carbs, Proteins, Fats, Vitamins, Minerals',1),
(@chap,'balanced-diet','Balanced Diet',2),
(@chap,'deficiency','Deficiency Diseases',3);

-- =====================
-- SCIENCE: CLASS 7
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,7,'Nutrition in Plants',1),
(@science,7,'Nutrition in Animals',2),
(@science,7,'Fibre to Fabric',3),
(@science,7,'Heat',4),
(@science,7,'Acids, Bases and Salts',5),
(@science,7,'Physical and Chemical Changes',6),
(@science,7,'Weather, Climate and Adaptations',7),
(@science,7,'Winds, Storms and Cyclones',8),
(@science,7,'Soil',9),
(@science,7,'Respiration in Organisms',10),
(@science,7,'Transportation in Animals and Plants',11),
(@science,7,'Reproduction in Plants',12),
(@science,7,'Motion and Time',13),
(@science,7,'Electric Current and Its Effects',14),
(@science,7,'Light',15),
(@science,7,'Water: A Precious Resource',16),
(@science,7,'Forests: Our Lifeline',17),
(@science,7,'Wastewater Story',18);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@science AND grade_level=7 AND title='Heat');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'temperature','Temperature & Thermometers',1),
(@chap,'transfer','Modes of Heat Transfer',2),
(@chap,'effects','Effects of Heat',3);

-- =====================
-- SCIENCE: CLASS 8
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,8,'Crop Production and Management',1),
(@science,8,'Microorganisms: Friend and Foe',2),
(@science,8,'Synthetic Fibres and Plastics',3),
(@science,8,'Materials: Metals and Non-metals',4),
(@science,8,'Coal and Petroleum',5),
(@science,8,'Combustion and Flame',6),
(@science,8,'Conservation of Plants and Animals',7),
(@science,8,'Cell — Structure and Functions',8),
(@science,8,'Reproduction in Animals',9),
(@science,8,'Reaching the Age of Adolescence',10),
(@science,8,'Force and Pressure',11),
(@science,8,'Friction',12),
(@science,8,'Sound',13),
(@science,8,'Chemical Effects of Electric Current',14),
(@science,8,'Some Natural Phenomena',15),
(@science,8,'Light',16),
(@science,8,'Stars and the Solar System',17),
(@science,8,'Pollution of Air and Water',18);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@science AND grade_level=8 AND title='Force and Pressure');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'types-of-forces','Types of Forces',1),
(@chap,'pressure','Pressure & Area',2),
(@chap,'applications','Applications',3);

-- =====================
-- SCIENCE: CLASS 9
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,9,'Matter in Our Surroundings',1),
(@science,9,'Is Matter Around Us Pure?',2),
(@science,9,'Atoms and Molecules',3),
(@science,9,'Structure of the Atom',4),
(@science,9,'The Fundamental Unit of Life',5),
(@science,9,'Tissues',6),
(@science,9,'Diversity in Living Organisms',7),
(@science,9,'Motion',8),
(@science,9,'Force and Laws of Motion',9),
(@science,9,'Gravitation',10),
(@science,9,'Work and Energy',11),
(@science,9,'Sound',12),
(@science,9,'Why Do We Fall Ill?',13),
(@science,9,'Natural Resources',14),
(@science,9,'Improvement in Food Resources',15);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@science AND grade_level=9 AND title='Motion');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'distance-vs-displacement','Distance vs Displacement',1),
(@chap,'velocity-acceleration','Velocity & Acceleration',2),
(@chap,'graphs','Motion Graphs',3);

-- =====================
-- SCIENCE: CLASS 10
-- =====================
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,10,'Chemical Reactions and Equations',1),
(@science,10,'Acids, Bases and Salts',2),
(@science,10,'Metals and Non-metals',3),
(@science,10,'Carbon and Its Compounds',4),
(@science,10,'Periodic Classification of Elements',5),
(@science,10,'Life Processes',6),
(@science,10,'Control and Coordination',7),
(@science,10,'How Do Organisms Reproduce?',8),
(@science,10,'Heredity and Evolution',9),
(@science,10,'Light – Reflection and Refraction',10),
(@science,10,'The Human Eye and the Colourful World',11),
(@science,10,'Electricity',12),
(@science,10,'Magnetic Effects of Electric Current',13),
(@science,10,'Sources of Energy',14),
(@science,10,'Our Environment',15),
(@science,10,'Management of Natural Resources',16);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@science AND grade_level=10 AND title='Electricity');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'ohms-law','Ohm''s Law',1),
(@chap,'series-parallel','Series & Parallel Circuits',2),
(@chap,'power-energy','Electrical Power & Energy',3);

-- =====================
-- SCIENCE: CLASS 11 (Grouped by discipline)
-- =====================
-- Physics XI
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,11,'Physics XI: Physical World & Units',1),
(@science,11,'Physics XI: Motion in Straight Line',2),
(@science,11,'Physics XI: Motion in a Plane',3),
(@science,11,'Physics XI: Laws of Motion',4),
(@science,11,'Physics XI: Work, Energy and Power',5),
(@science,11,'Physics XI: System of Particles & Rigid Body',6),
(@science,11,'Physics XI: Gravitation',7),
(@science,11,'Physics XI: Properties of Matter',8),
(@science,11,'Physics XI: Thermodynamics',9),
(@science,11,'Physics XI: Kinetic Theory',10),
(@science,11,'Physics XI: Oscillations and Waves',11);

-- Chemistry XI
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,11,'Chemistry XI: Basic Concepts & Stoichiometry',12),
(@science,11,'Chemistry XI: Structure of Atom',13),
(@science,11,'Chemistry XI: Periodicity',14),
(@science,11,'Chemistry XI: Chemical Bonding',15),
(@science,11,'Chemistry XI: States of Matter',16),
(@science,11,'Chemistry XI: Thermodynamics',17),
(@science,11,'Chemistry XI: Equilibrium',18),
(@science,11,'Chemistry XI: Redox Reactions',19),
(@science,11,'Chemistry XI: Organic Basics & Hydrocarbons',20);

-- Biology XI
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,11,'Biology XI: The Living World & Classification',21),
(@science,11,'Biology XI: Plant & Animal Kingdom',22),
(@science,11,'Biology XI: Cell & Biomolecules',23),
(@science,11,'Biology XI: Plant Physiology',24),
(@science,11,'Biology XI: Human Physiology',25);

-- Sample topics for two physics XI chapters
SET @chap := (SELECT id FROM chapters WHERE subject_id=@science AND grade_level=11 AND title='Physics XI: Laws of Motion');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'newtons-laws','Newton''s Laws',1),
(@chap,'friction','Friction',2),
(@chap,'circular-motion','Circular Motion',3);

SET @chap := (SELECT id FROM chapters WHERE subject_id=@science AND grade_level=11 AND title='Chemistry XI: Chemical Bonding');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'lewis-vsepr','Lewis Structures & VSEPR',1),
(@chap,'hybridisation','Hybridisation',2),
(@chap,'bond-parameters','Bond Parameters',3);

-- =====================
-- SCIENCE: CLASS 12 (Grouped by discipline)
-- =====================
-- Physics XII
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,12,'Physics XII: Electrostatics',1),
(@science,12,'Physics XII: Current Electricity',2),
(@science,12,'Physics XII: Magnetism & EM Induction',3),
(@science,12,'Physics XII: Electromagnetic Waves',4),
(@science,12,'Physics XII: Optics',5),
(@science,12,'Physics XII: Dual Nature & Atoms',6),
(@science,12,'Physics XII: Nuclei & Semiconductors',7);

-- Chemistry XII
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,12,'Chemistry XII: Solid State & Solutions',8),
(@science,12,'Chemistry XII: Electrochemistry',9),
(@science,12,'Chemistry XII: Chemical Kinetics',10),
(@science,12,'Chemistry XII: Surface Chemistry',11),
(@science,12,'Chemistry XII: p-Block & d/f-Block',12),
(@science,12,'Chemistry XII: Coordination Compounds',13),
(@science,12,'Chemistry XII: Haloalkanes/Alcohols/Aldehydes',14),
(@science,12,'Chemistry XII: Biomolecules & Polymers',15);

-- Biology XII
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@science,12,'Biology XII: Reproduction',16),
(@science,12,'Biology XII: Genetics & Evolution',17),
(@science,12,'Biology XII: Biology in Human Welfare',18),
(@science,12,'Biology XII: Biotechnology',19),
(@science,12,'Biology XII: Ecology & Environment',20);

-- Sample topics for Physics XII
SET @chap := (SELECT id FROM chapters WHERE subject_id=@science AND grade_level=12 AND title='Physics XII: Optics');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'ray-optics','Ray Optics & Lenses',1),
(@chap,'wave-optics','Wave Optics',2),
(@chap,'optical-instruments','Optical Instruments',3);

-- Note: This seed provides full chapter coverage and representative topics.
-- You can extend per-chapter topics similarly if you want more granularity.

-- =====================
-- TECHNOLOGY / CS: CLASSES 6–12
-- =====================
INSERT IGNORE INTO subjects (key_slug, name) VALUES ('technology','Technology');
SET @tech := (SELECT id FROM subjects WHERE key_slug='technology');

-- -----------
-- CLASS 6
-- -----------
-- Computer Basics
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 6, 'Computer Basics', 1);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'hw-sw','Hardware vs Software',1),
(@chap,'io-devices','Input/Output Devices',2),
(@chap,'memory-units','Memory Units (Bit, Byte, KB)',3);
-- Operating System
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 6, 'Operating System', 2);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'what-is-os','What is an OS?',1),
(@chap,'gui-basics','GUI Basics & Navigation',2),
(@chap,'file-folders','Files & Folders',3);
-- Productivity Tools
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 6, 'Productivity Tools', 3);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'word-basics','Word Processor Basics',1),
(@chap,'sheet-basics','Spreadsheet Basics',2),
(@chap,'slides-basics','Presentation Basics',3);
-- Networking & Internet
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 6, 'Networking & Internet', 4);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'internet-basics','Internet Basics',1),
(@chap,'browsers-www','Web Browsers & WWW',2),
(@chap,'email-basics','Email Basics',3);
-- Programming Intro
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 6, 'Programming Intro', 5);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'scratch-intro','Scratch Intro',1),
(@chap,'alg-seq','Algorithms & Sequences',2),
(@chap,'logo-tux','Logo/Tux Paint Basics',3);
-- Cyber Safety
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 6, 'Cyber Safety', 6);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'online-safety','Online Safety Rules',1),
(@chap,'passwords','Strong Passwords',2),
(@chap,'viruses','Viruses (Basics)',3);

-- -----------
-- CLASS 7
-- -----------
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 7, 'Computer Basics', 1);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'storage-dev','Storage Devices',1),
(@chap,'peripherals','Peripheral Devices',2),
(@chap,'generations','Generations of Computers',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 7, 'Operating System', 2);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'user-accounts','User Accounts & Settings',1),
(@chap,'file-ops','File Operations',2),
(@chap,'shortcuts','Keyboard Shortcuts',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 7, 'Productivity Tools', 3);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'word-format','Formatting & Styles',1),
(@chap,'sheet-charts','Formulas & Charts',2),
(@chap,'slides-design','Slide Design & Transitions',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 7, 'Networking & Internet', 4);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'lan-wan','LAN/WAN & Topologies',1),
(@chap,'internet-services','Internet Services',2),
(@chap,'search-operators','Search Operators',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 7, 'Programming Intro', 5);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'scratch-control','Control Structures (Scratch)',1),
(@chap,'scratch-vars','Variables',2),
(@chap,'scratch-project','Simple Projects',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 7, 'Cyber Safety', 6);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'ethics','Ethics & Netiquette',1),
(@chap,'privacy','Privacy & Permissions',2),
(@chap,'malware','Malware & Antivirus',3);

-- -----------
-- CLASS 8
-- -----------
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 8, 'Computer Basics', 1);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'binary-units','Binary & Units',1),
(@chap,'software-types','Types of Software',2),
(@chap,'system-vs-app','System vs Application',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 8, 'Operating System', 2);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'file-types','File Types & Extensions',1),
(@chap,'processes','Task Manager & Processes',2),
(@chap,'install','Install/Uninstall Apps',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 8, 'Productivity Tools', 3);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'tables-mailmerge','Tables & Mail Merge',1),
(@chap,'functions-data','Functions & Data Analysis',2),
(@chap,'multimedia','Presentations with Multimedia',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 8, 'Networking & Internet', 4);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'ip-dns','IP & DNS (Basics)',1),
(@chap,'email-etiquette','Email Etiquette',2),
(@chap,'digital-footprint','Web Safety & Digital Footprint',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 8, 'Programming Intro', 5);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'event-driven','Event-driven Programming',1),
(@chap,'loops-cond','Loops & Conditionals (Blocks)',2),
(@chap,'debugging','Debugging Basics',3);
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES (@tech, 8, 'Cyber Safety', 6);
SET @chap := LAST_INSERT_ID();
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'phishing','Phishing & Identity Theft',1),
(@chap,'safe-downloads','Safe Downloads & Updates',2),
(@chap,'digital-citizen','Digital Citizenship',3);

-- -----------
-- CLASS 9
-- -----------
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@tech,9,'Introduction to IT/CS',1),
(@tech,9,'Basic Programming',2),
(@tech,9,'Cyber Ethics',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=9 AND title='Introduction to IT/CS');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'components-storage','Components & Storage',1),
(@chap,'net-basics','Networking Basics (LAN/WAN, Topologies)',2),
(@chap,'it-apps','IT Applications',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=9 AND title='Basic Programming');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'datatypes-vars','Data Types & Variables',1),
(@chap,'conds-loops','Conditionals & Loops',2),
(@chap,'functions','Functions',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=9 AND title='Cyber Ethics');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'safety','Safe Internet Use',1),
(@chap,'privacy-plagiarism','Privacy & Plagiarism',2),
(@chap,'digital-rights','Digital Property Rights',3);

-- -----------
-- CLASS 10
-- -----------
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@tech,10,'Advanced Programming',1),
(@tech,10,'Web Development',2),
(@tech,10,'Database Management',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=10 AND title='Advanced Programming');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'lists-dicts','Lists & Dictionaries',1),
(@chap,'strings','String Manipulation',2),
(@chap,'sort-search','Sorting & Searching Basics',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=10 AND title='Web Development');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'html-basics','HTML Basics (Tags/Structure)',1),
(@chap,'css-basics','CSS Basics (Styles)',2),
(@chap,'simple-page','Build a Simple Page',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=10 AND title='Database Management');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'dbms-rdbms','DBMS vs RDBMS',1),
(@chap,'tables-keys','Tables & Keys',2),
(@chap,'basic-queries','Basic Queries',3);

-- -----------
-- CLASS 11
-- -----------
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@tech,11,'Computational Thinking & Programming - 1',1),
(@tech,11,'Computer Systems & Organization',2),
(@tech,11,'Data Management - 1',3),
(@tech,11,'Society, Law, & Ethics - 1',4);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=11 AND title='Computational Thinking & Programming - 1');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'py-flow','Data Types & Flow Control',1),
(@chap,'functions-recursion','Functions & Recursion',2),
(@chap,'py-collections','Strings/Lists/Tuples/Dictionaries',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=11 AND title='Computer Systems & Organization');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'cpu-memory','CPU & Memory Hierarchy',1),
(@chap,'boolean-logic','Boolean Logic & Gates',2),
(@chap,'number-systems','Number Systems',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=11 AND title='Data Management - 1');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'dbms-sql','DBMS & SQL Basics (DDL/DML)',1),
(@chap,'keys','Keys (Primary/Foreign/Candidate)',2),
(@chap,'queries','Simple Queries',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=11 AND title='Society, Law, & Ethics - 1');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'cyber-safety','Cyber Safety & Phishing',1),
(@chap,'ipr-foss','IPR & FOSS',2),
(@chap,'identity','Digital Footprint & Identity',3);

-- -----------
-- CLASS 12
-- -----------
INSERT INTO chapters (subject_id, grade_level, title, order_index) VALUES
(@tech,12,'Computational Thinking & Programming - 2',1),
(@tech,12,'Computer Networks',2),
(@tech,12,'Database Management - 2',3),
(@tech,12,'Society, Law, & Ethics - 2',4);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=12 AND title='Computational Thinking & Programming - 2');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'file-handling','File Handling (Text/Binary/Pickle)',1),
(@chap,'ds-stack-queue','Data Structures (Stack/Queue)',2),
(@chap,'search-sort-complexity','Searching/Sorting & Complexity',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=12 AND title='Computer Networks');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'topologies-media','Topologies & Media',1),
(@chap,'devices-protocols','Devices & Protocols (TCP/IP, HTTP)',2),
(@chap,'web-iot','Web Services & IoT',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=12 AND title='Database Management - 2');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'adv-sql','Advanced SQL (Aggregates/Joins)',1),
(@chap,'groupby-having','GROUP BY & HAVING',2),
(@chap,'py-sql','Python-SQL Connectivity',3);
SET @chap := (SELECT id FROM chapters WHERE subject_id=@tech AND grade_level=12 AND title='Society, Law, & Ethics - 2');
INSERT INTO topics (chapter_id, slug, title, order_index) VALUES
(@chap,'plagiarism-rights','Plagiarism & Digital Rights',1),
(@chap,'ewaste-cloud','E-Waste & Cloud (Public/Private)',2),
(@chap,'it-act','IT Act 2000 (Basics)',3);
