// Beaver Country Day School-themed Question Bank (100 Authentic Questions)
// Covers founding lore, archives, campus architecture, athletics, faculty, and notable alumni.
const BCD_QUESTIONS = [
  {
    "category": "ORIGINS",
    "question": "The name 'Beaver' is loosely traced back to which historic Boston event?",
    "options": [
      "The Boston Tea Party",
      "The Great Molasses Flood",
      "The Battle of Bunker Hill",
      "The Boston Massacre"
    ],
    "answer": 0,
    "fact": "The brig Beaver was one of the three ships involved in the Boston Tea Party; a pier and later Beaver Place near Beacon Hill took its name."
  },
  {
    "category": "FOUNDING",
    "question": "Who served as Beaver Country Day School's first Headmaster when it was established?",
    "options": [
      "Eugene Randolph Smith",
      "Crosby Hodgman",
      "Donald Nickerson",
      "Peter Hutton"
    ],
    "answer": 0,
    "fact": "Eugene Randolph Smith founded Beaver as a pioneer in progressive education."
  },
  {
    "category": "FOUNDING",
    "question": "Who became Beaver's first Board President in its early years?",
    "options": [
      "Mabel Warren Bradley",
      "Beatrice Van Ness",
      "Anne Wechsler Hiatt",
      "Kim Samson"
    ],
    "answer": 0,
    "fact": "Mabel Warren Bradley served as the school's first Board President."
  },
  {
    "category": "CAMPUS HISTORY",
    "question": "Before moving to its current Chestnut Hill campus in the mid-1920s, where did Beaver first open?",
    "options": [
      "Brookline",
      "Cambridge",
      "Newton Centre",
      "Wellesley"
    ],
    "answer": 0,
    "fact": "Beaver originally opened in a facility in Brookline before moving to 791 Hammond Street in Chestnut Hill."
  },
  {
    "category": "PROGRESSIVE ED",
    "question": "During the 1930s and early 1940s, Beaver participated in which landmark progressive education study?",
    "options": [
      "The Eight-Year Study",
      "The Coleman Report",
      "The Harvard Redbook",
      "The Dalton Plan"
    ],
    "answer": 0,
    "fact": "The Eight-Year Study tested the effectiveness of progressive education across select American schools."
  },
  {
    "category": "ORIGINS",
    "question": "Which Beacon Hill street connected to the Back Bay landfill effort shares its name with Beaver's Tea Party ship namesake?",
    "options": [
      "Beaver Place",
      "Brig Alley",
      "Chestnut Lane",
      "Tea Wharf Way"
    ],
    "answer": 0,
    "fact": "A pier named after the brig Beaver eventually became Beaver Place after the Back Bay landfill effort."
  },
  {
    "category": "FOUNDING",
    "question": "In what year was Beaver Country Day School officially established?",
    "options": [
      "1920",
      "1905",
      "1932",
      "1945"
    ],
    "answer": 0,
    "fact": "Beaver traces its founding and incorporation to 1920, celebrating its Centennial from 2020\u20132022."
  },
  {
    "category": "ARTS HISTORY",
    "question": "Which painter founded Beaver's art department in 1921 and taught there until 1949?",
    "options": [
      "Beatrice Van Ness",
      "Mabel Warren Bradley",
      "Tammy Grimes",
      "Jan Miner"
    ],
    "answer": 0,
    "fact": "Painter Beatrice Van Ness launched Beaver's art program in 1921 and shaped it for nearly three decades."
  },
  {
    "category": "MILESTONES",
    "question": "In what year did Beaver officially become a coeducational school?",
    "options": [
      "1971",
      "1964",
      "1978",
      "1985"
    ],
    "answer": 0,
    "fact": "Beaver adopted coeducation in 1971 after decades as a girls' school."
  },
  {
    "category": "MILESTONES",
    "question": "Which landmark student affinity organization was founded at Beaver in the 1970s?",
    "options": [
      "The Black Student Union",
      "The Coding Collective",
      "The Robotics Guild",
      "The Outing Club"
    ],
    "answer": 0,
    "fact": "The Black Student Union was established at Beaver during the 1950\u20131970s era of transformation."
  },
  {
    "category": "FACILITIES HISTORY",
    "question": "What was the nickname of Beaver's original gymnasium that stood until a new one was built in 1953?",
    "options": [
      "The Green Gym",
      "The Old Barn",
      "The Blue Box",
      "The Hammond Shed"
    ],
    "answer": 0,
    "fact": "Beaver's original 'Green' Gymnasium served the campus until 1953."
  },
  {
    "category": "HEADS OF SCHOOL",
    "question": "Who succeeded founder Eugene Randolph Smith as Headmaster in 1943 and led Beaver until 1967?",
    "options": [
      "Crosby Hodgman",
      "Donald Nickerson",
      "Philip E. McCurdy",
      "Jerome B. Martin"
    ],
    "answer": 0,
    "fact": "Crosby Hodgman guided Beaver for 24 years from 1943 to 1967."
  },
  {
    "category": "HEADS OF SCHOOL",
    "question": "Who succeeded Crosby Hodgman as Head of School in 1967?",
    "options": [
      "Donald Nickerson",
      "Jerome B. Martin",
      "Peter Hutton",
      "Kim Samson"
    ],
    "answer": 0,
    "fact": "Donald Nickerson led Beaver from 1967 until 1973, overseeing the transition to coeducation."
  },
  {
    "category": "HEADS OF SCHOOL",
    "question": "Who led Beaver Country Day School as Head of School from 1973 to 1985?",
    "options": [
      "Philip E. McCurdy",
      "Crosby Hodgman",
      "Donald Nickerson",
      "Jerome B. Martin"
    ],
    "answer": 0,
    "fact": "Philip E. McCurdy followed Donald Nickerson in 1973."
  },
  {
    "category": "HEADS OF SCHOOL",
    "question": "Who served as Head of School from 1985 until 1992?",
    "options": [
      "Jerome B. Martin",
      "Peter R. Hutton",
      "Kim Samson",
      "Sarah Pelmas"
    ],
    "answer": 0,
    "fact": "Jerome 'Jerry' B. Martin led Beaver from 1985 to 1992."
  },
  {
    "category": "HEADS OF SCHOOL",
    "question": "Who began his long tenure as Head of School in 1992 and stepped down in June 2020?",
    "options": [
      "Peter R. Hutton",
      "Jerome B. Martin",
      "Philip E. McCurdy",
      "Crosby Hodgman"
    ],
    "answer": 0,
    "fact": "Peter R. Hutton led Beaver for 28 years, championing the R+D Center, coding across disciplines, and the 'New Basics.'"
  },
  {
    "category": "HEADS OF SCHOOL",
    "question": "Who succeeded Peter Hutton as Head of School in 2020 and retired in June 2025?",
    "options": [
      "Kim Samson",
      "Sarah Pelmas",
      "Mabel Warren Bradley",
      "Debi Ellman"
    ],
    "answer": 0,
    "fact": "Kim Samson served as Head of School from 2020 to June 2025."
  },
  {
    "category": "HEADS OF SCHOOL",
    "question": "Who stepped in as Interim Head of School following Kim Samson's retirement in June 2025?",
    "options": [
      "Sarah Pelmas",
      "Jon Greenberg",
      "Peter Gow",
      "Wayne Turner"
    ],
    "answer": 0,
    "fact": "Sarah Pelmas took on the role of Interim Head of School in 2025."
  },
  {
    "category": "CENTENNIAL",
    "question": "Over which two-year span did Beaver celebrate its Centennial milestone?",
    "options": [
      "2020\u20132022",
      "2018\u20132020",
      "2021\u20132023",
      "2019\u20132021"
    ],
    "answer": 0,
    "fact": "Beaver's Centennial celebration spanned two years from 2020 to 2022."
  },
  {
    "category": "CENTENNIAL",
    "question": "What was the name of Beaver's Centennial endowment campaign that raised over $5.7M?",
    "options": [
      "BVR100",
      "GoBeavs100",
      "Hammond2022",
      "NextCentury"
    ],
    "answer": 0,
    "fact": "BVR100 secured more than $5.7M in new endowment for Tuition Assistance, Partnerships, and the Hutton Explore Fund."
  },
  {
    "category": "CENTENNIAL",
    "question": "Which special fund honoring a longtime Head of School was supported by the BVR100 campaign?",
    "options": [
      "The Hutton Explore Fund",
      "The Hodgman Travel Fund",
      "The Martin Arts Fund",
      "The Nickerson STEM Fund"
    ],
    "answer": 0,
    "fact": "The Hutton Explore Fund supports student exploration and growth beyond the classroom."
  },
  {
    "category": "CENTENNIAL",
    "question": "What Centennial storytelling project captured reflections from graduates spanning the 1950s to present?",
    "options": [
      "100 Alumni Voices",
      "The Beaver Pod",
      "Hammond Oral Histories",
      "Century of Blue"
    ],
    "answer": 0,
    "fact": "100 Alumni Voices celebrated the talent and wisdom of graduates across generations."
  },
  {
    "category": "LAND & HISTORY",
    "question": "Descendants of which Indigenous people originally stewarded the land Beaver's campus sits on?",
    "options": [
      "The Massachusett People (Neponset and Ponkapoag)",
      "The Wampanoag only",
      "The Narragansett",
      "The Mohegan"
    ],
    "answer": 0,
    "fact": "Beaver's land acknowledgment honors the Massachusett People, whose descendants are the Neponset and Ponkapoag."
  },
  {
    "category": "LAND & HISTORY",
    "question": "Which past Beaver faculty member authored 'Two Histories, Intertwined' about European and Indigenous interaction?",
    "options": [
      "Peter Gow",
      "Jon Greenberg",
      "Debi Ellman",
      "Eugene Randolph Smith"
    ],
    "answer": 0,
    "fact": "Longtime educator Peter Gow crafted 'Two Histories, Intertwined' for the Beaver community."
  },
  {
    "category": "GLOBAL PROGRAMS",
    "question": "In what year did Beaver begin English-as-a-Second Language (ESL) instruction as part of expanding global programs?",
    "options": [
      "1989",
      "1975",
      "1996",
      "2001"
    ],
    "answer": 0,
    "fact": "Formal and informal arrangements brought students from Korea, Hong Kong, Germany, Spain, and Mexico, leading to ESL instruction in 1989."
  },
  {
    "category": "CAMPUS",
    "question": "What is Beaver Country Day School's exact street address?",
    "options": [
      "791 Hammond Street",
      "1200 Beacon Street",
      "450 Boylston Street",
      "210 Commonwealth Ave"
    ],
    "answer": 0,
    "fact": "Beaver is located at 791 Hammond Street in Chestnut Hill, MA 02467."
  },
  {
    "category": "ARCHITECTURE",
    "question": "Which architecture firm designed Beaver's acclaimed Research + Design (R+D) Center?",
    "options": [
      "NADAAA",
      "Foster + Partners",
      "Behnisch Architekten",
      "Gensler"
    ],
    "answer": 0,
    "fact": "Boston-based firm NADAAA designed the R+D Center, completed around 2019."
  },
  {
    "category": "R+D CENTER",
    "question": "What distinctive interior feature wraps around the courtyard in the R+D Center so students can move without going outside?",
    "options": [
      "A series of interior ramps",
      "A spiral fireman's pole",
      "A suspended skybridge only",
      "A glass elevator shaft"
    ],
    "answer": 0,
    "fact": "Interior ramps wrap the enclosed courtyard, connecting new and renovated spaces seamlessly."
  },
  {
    "category": "R+D CENTER",
    "question": "What material makes up the flexible amphitheater furniture in the R+D Center's first floor?",
    "options": [
      "Baltic birch plywood",
      "Solid oak blocks",
      "Brushed aluminum",
      "Recycled glass"
    ],
    "answer": 0,
    "fact": "Baltic birch plywood forms the book storage, study carrels, and lounge seating in the R+D amphitheater."
  },
  {
    "category": "R+D CENTER",
    "question": "What bright color marks the double-height 'huddle space' connecting the first-floor fab shop to the second floor?",
    "options": [
      "Red",
      "Yellow",
      "Purple",
      "Teal"
    ],
    "answer": 0,
    "fact": "A bold red double-height huddle space punches through from the fabrication lab to the research level above."
  },
  {
    "category": "R+D CENTER",
    "question": "How many audio and video recording studios are housed inside the R+D Center?",
    "options": [
      "Two",
      "One",
      "Four",
      "Six"
    ],
    "answer": 0,
    "fact": "The R+D Center includes two audio and video recording studios alongside its design workshop and materials library."
  },
  {
    "category": "R+D CENTER",
    "question": "Which adjacent landmark's view is preserved by the sloping chevron-profile glass curtainwall on the R+D Center's north fa\u00e7ade?",
    "options": [
      "An adjacent cemetery",
      "The Charles River",
      "Boston Harbor",
      "Blue Hills"
    ],
    "answer": 0,
    "fact": "The sloping north curtainwall admits diffuse light while preserving views of the neighboring cemetery."
  },
  {
    "category": "CAMPUS",
    "question": "What energy-saving lighting feature in Beaver's Science Wing adjusts brightness based on incoming sunlight?",
    "options": [
      "Daylight lights",
      "Solar torches",
      "Motion strobes",
      "Thermal lamps"
    ],
    "answer": 0,
    "fact": "The Science Wing combines window louvers with 'daylight lights' that automatically dim or brighten."
  },
  {
    "category": "CAMPUS",
    "question": "How many state-of-the-art lab-style classrooms are inside Beaver's renovated Science Wing?",
    "options": [
      "Six",
      "Three",
      "Ten",
      "Twelve"
    ],
    "answer": 0,
    "fact": "The Science Wing features six lab-style classrooms, a collaboration lounge, and hallway workspaces."
  },
  {
    "category": "PERFORMING ARTS",
    "question": "Which building is home to Beaver's main theater performances and all-school assemblies?",
    "options": [
      "Bradley Hall",
      "Hodgman Hall",
      "Smith Auditorium",
      "Hammond Stage"
    ],
    "answer": 0,
    "fact": "Named in connection with first Board President Mabel Warren Bradley, Bradley Hall anchors Beaver's performing arts."
  },
  {
    "category": "PERFORMING ARTS",
    "question": "What specialized creative studio is connected directly to Bradley Hall?",
    "options": [
      "Costume & Fashion Design Studio",
      "Glassblowing Lab",
      "Pottery Kiln Room",
      "Animation Vault"
    ],
    "answer": 0,
    "fact": "Right off Bradley Hall sits the Costume & Fashion Design Studio alongside upgraded professional-style dressing rooms."
  },
  {
    "category": "CAMPUS",
    "question": "Which campus space features movable furniture on wheels and entirely writeable surfaces?",
    "options": [
      "Collaborative classrooms / R+D spaces",
      "The Main Lobby only",
      "The Weight Room",
      "The Nurse's Office"
    ],
    "answer": 0,
    "fact": "Beaver classrooms emphasize wheels and writeable surfaces so students can reconfigure and brainstorm on the fly."
  },
  {
    "category": "VISUAL ARTS",
    "question": "What dedicated space do Beaver's most advanced Senior Studio visual artists receive?",
    "options": [
      "Individual studio spaces",
      "A private rooftop deck",
      "Off-campus lofts",
      "A basement darkroom only"
    ],
    "answer": 0,
    "fact": "Senior Studio artists get individual studio spaces to develop long-term work."
  },
  {
    "category": "VISUAL ARTS",
    "question": "Which recent art gallery exhibition at Beaver highlighted artwork made by faculty and staff?",
    "options": [
      "Heartfelt",
      "Wood Work",
      "Blue & White",
      "Chalk Dust"
    ],
    "answer": 0,
    "fact": "Heartfelt showcased faculty and staff art, while Wood Work spotlighted student woodworking."
  },
  {
    "category": "VISUAL ARTS",
    "question": "Which Beaver art exhibition specifically highlighted student pieces crafted out of wood?",
    "options": [
      "Wood Work",
      "Heartfelt",
      "Timber Time",
      "Dam Good Art"
    ],
    "answer": 0,
    "fact": "Wood Work showcased creative student sculpture and design in wood."
  },
  {
    "category": "ATHLETIC FACILITIES",
    "question": "How many gymnasiums are housed inside Beaver's Athletics Center?",
    "options": [
      "Two",
      "One",
      "Three",
      "Four"
    ],
    "answer": 0,
    "fact": "The Athletics Center houses two gymnasiums, a weight room, athletic training room, mezzanine, and team/spin room."
  },
  {
    "category": "ATHLETIC FACILITIES",
    "question": "Which extra indoor conditioning space is included inside the Athletics Center?",
    "options": [
      "A team/spin room",
      "An Olympic pool",
      "A climbing wall",
      "A curling sheet"
    ],
    "answer": 0,
    "fact": "The Athletics Center includes a mezzanine and dedicated team/spin room."
  },
  {
    "category": "CAMPUS",
    "question": "What outdoor baseball/softball practice structure sits near Beaver's athletic fields?",
    "options": [
      "A batting cage",
      "A ski jump",
      "An archery range",
      "A sand volleyball pit"
    ],
    "answer": 0,
    "fact": "Alongside multiple fields including turf, Beaver has an outdoor batting cage."
  },
  {
    "category": "CAMPUS",
    "question": "Which grades currently attend Beaver Country Day School?",
    "options": [
      "Grades 6\u201312",
      "Grades K\u20138",
      "Grades 9\u201312 only",
      "Grades 1\u201312"
    ],
    "answer": 0,
    "fact": "Beaver is an independent college-preparatory day school serving Middle School (6\u20138) and Upper School (9\u201312)."
  },
  {
    "category": "SCHOOL BASICS",
    "question": "What are Beaver Country Day School's official school colors?",
    "options": [
      "Blue and White",
      "Green and White",
      "Navy and Gold",
      "Black and Silver"
    ],
    "answer": 0,
    "fact": "Blue and White define Beaver's uniforms, banners, and campus spirit."
  },
  {
    "category": "CENTERS",
    "question": "What is the primary focus of Beaver's Hiatt Center?",
    "options": [
      "Leadership & Civic Engagement",
      "Marine Biology",
      "Classical Languages",
      "Aviation"
    ],
    "answer": 0,
    "fact": "Named with alumna Anne Wechsler Hiatt '47 in mind, the Hiatt Center drives leadership, service, and civic engagement."
  },
  {
    "category": "INNOVATION",
    "question": "What innovation studio model for hands-on problem-solving was founded in partnership with Beaver?",
    "options": [
      "NuVu",
      "TechStars High",
      "MakerLab",
      "Forge Studio"
    ],
    "answer": 0,
    "fact": "NuVu Studio grew out of a collaboration bringing design-studio education to high schoolers."
  },
  {
    "category": "CURRICULUM",
    "question": "What phrase did Beaver adopt in the 2010s to describe modern foundational skills like coding and design?",
    "options": [
      "The New Basics",
      "Core 2.0",
      "FutureProof",
      "Hammond Skills"
    ],
    "answer": 0,
    "fact": "The New Basics reframed essential literacy to include coding, creativity, and interdisciplinary thinking."
  },
  {
    "category": "PUBLICATIONS",
    "question": "What is the name of Beaver Country Day School's literary journal?",
    "options": [
      "The Heliconian",
      "The Beaver Dam",
      "The Hammond Review",
      "The Blue Ink"
    ],
    "answer": 0,
    "fact": "The Heliconian is Beaver's student literary journal."
  },
  {
    "category": "GLOBAL & CLUBS",
    "question": "Which international diplomacy club has deep roots at Beaver dating back to the 1950\u20131970s era?",
    "options": [
      "Model United Nations",
      "Future Diplomats of NE",
      "Global Chess Union",
      "Geneva Society"
    ],
    "answer": 0,
    "fact": "Model UN has been a celebrated part of Beaver student life for decades."
  },
  {
    "category": "SCIENCE",
    "question": "How does Beaver describe the goal of its inquiry-based Science Wing\u2014doing 'real' science rather than what?",
    "options": [
      "Realistic science",
      "Textbook science",
      "Paper science",
      "Virtual science"
    ],
    "answer": 0,
    "fact": "Beaver emphasizes doing 'real' science versus merely 'realistic' lab exercises."
  },
  {
    "category": "CAMPUS LIFE",
    "question": "What major summer program launched on Beaver's campus in the school's earlier decades?",
    "options": [
      "Beaver Summer Camp",
      "Chestnut Coding Week",
      "Hammond Music Fest",
      "New England Debate Camp"
    ],
    "answer": 0,
    "fact": "Beaver Summer Camp has welcomed generations of campers to 791 Hammond Street."
  },
  {
    "category": "CAMPUS LIFE",
    "question": "Which iconic animal mascot represents Beaver Country Day School?",
    "options": [
      "The Beaver",
      "The Red-Tailed Hawk",
      "The Timberwolf",
      "The River Otter"
    ],
    "answer": 0,
    "fact": "Go Beavs! The Beaver represents persistence, ingenuity, and community."
  },
  {
    "category": "CAMPUS LORE",
    "question": "In a 2026 BVR Athletics Report, what rival mascot did several Celtics-fan athletes jokingly pick as their backup mascot?",
    "options": [
      "Lucky (Celtics)",
      "Wally (Red Sox)",
      "Blades (Bruins)",
      "Pat Patriot"
    ],
    "answer": 0,
    "fact": "A few BVR student-athletes joked they'd pick Lucky the Leprechaun if the Beaver ever retired."
  },
  {
    "category": "CAMPUS LORE",
    "question": "What three-letter abbreviation is used across Beaver's social media, jerseys, and Centennial branding?",
    "options": [
      "BVR",
      "BCD",
      "BCN",
      "BDY"
    ],
    "answer": 0,
    "fact": "While older alumni often say BCD, BVR is the signature shorthand for modern athletics, BVR100, and campus spirit."
  },
  {
    "category": "COMMUNITY",
    "question": "What is the phone prefix (area code + first 3 digits) for Beaver Country Day School?",
    "options": [
      "617-738",
      "617-555",
      "781-444",
      "508-222"
    ],
    "answer": 0,
    "fact": "Beaver's main line is 617-738-2700."
  },
  {
    "category": "COMMUNITY",
    "question": "Which ZIP code is Beaver Country Day School located in?",
    "options": [
      "02467",
      "02138",
      "02481",
      "02116"
    ],
    "answer": 0,
    "fact": "Chestnut Hill, MA 02467 is home to 791 Hammond Street."
  },
  {
    "category": "CURRICULUM",
    "question": "Which technology skill did Beaver pioneer integrating across all core subjects\u2014not just electives?",
    "options": [
      "Coding",
      "3D Holography",
      "Quantum Mechanics",
      "Ham Radio"
    ],
    "answer": 0,
    "fact": "Beaver gained national attention for embedding coding directly into math, science, English, and history classes."
  },
  {
    "category": "ARTS",
    "question": "In addition to fine art photography and video, what other two mediums are featured in Beaver's digital arts hub?",
    "options": [
      "Graphic design and digital art",
      "Stained glass and mosaic",
      "Tapestry and quilting",
      "Calligraphy and etching"
    ],
    "answer": 0,
    "fact": "Beaver's visual arts spaces unite photography, graphic design, video, and digital art."
  },
  {
    "category": "R+D CENTER",
    "question": "What resource inside the R+D Center offers an ever-evolving collection of fabrics, woods, and prototyping supplies?",
    "options": [
      "The Materials Library",
      "The Supply Closet",
      "The Archive Vault",
      "The Blue Bin"
    ],
    "answer": 0,
    "fact": "The Materials Library fuels hands-on student design and engineering projects."
  },
  {
    "category": "ATHLETICS",
    "question": "Which athletic league does Beaver Country Day School compete in?",
    "options": [
      "Eastern Independent League (EIL)",
      "Independent School League (ISL)",
      "Founders League",
      "Bay State Conference"
    ],
    "answer": 0,
    "fact": "Beaver is a proud member of the Eastern Independent League (EIL)."
  },
  {
    "category": "ATHLETICS",
    "question": "In what year did Beaver Girls' Basketball capture a New England title in the early 1990s dynasty?",
    "options": [
      "1990",
      "1986",
      "1995",
      "1999"
    ],
    "answer": 0,
    "fact": "Girls' Basketball won a New England championship in 1990."
  },
  {
    "category": "ATHLETICS",
    "question": "Which three consecutive years did Beaver Boys' Basketball win New England titles in the 1990s?",
    "options": [
      "1992, 1993, and 1994",
      "1990, 1991, and 1992",
      "1995, 1996, and 1997",
      "1988, 1989, and 1990"
    ],
    "answer": 0,
    "fact": "Beaver Boys' Basketball three-peated as New England champions in '92, '93, and '94."
  },
  {
    "category": "ATHLETICS",
    "question": "In which winter season did Beaver first start competing in Girls' Ice Hockey?",
    "options": [
      "2011\u20132012",
      "2004\u20132005",
      "2015\u20132016",
      "2019\u20132020"
    ],
    "answer": 0,
    "fact": "Beaver launched its Girls' Ice Hockey program in the winter of 2011\u20132012."
  },
  {
    "category": "ATHLETICS",
    "question": "In which season did Beaver add Boys' Ice Hockey to its athletic program?",
    "options": [
      "2015\u20132016",
      "2011\u20132012",
      "2018\u20132019",
      "2008\u20132009"
    ],
    "answer": 0,
    "fact": "Boys' Ice Hockey hit the ice for Beaver in the 2015\u20132016 season."
  },
  {
    "category": "ATHLETICS",
    "question": "Which water sport did Beaver add as a co-ed program in 2018?",
    "options": [
      "Sailing",
      "Crew",
      "Water Polo",
      "Diving"
    ],
    "answer": 0,
    "fact": "Co-ed sailing joined the Beaver athletics lineup in 2018."
  },
  {
    "category": "ATHLETICS",
    "question": "Which three sports have Beaver athletes represented the United States in internationally?",
    "options": [
      "Soccer, field hockey, and basketball",
      "Tennis, golf, and squash",
      "Track, swimming, and fencing",
      "Lacrosse, baseball, and volleyball"
    ],
    "answer": 0,
    "fact": "Beaver athletes have worn Team USA colors in soccer, field hockey, and basketball."
  },
  {
    "category": "ATHLETICS",
    "question": "Which former University of Kentucky basketball star and pro player is a Beaver alumnus?",
    "options": [
      "Wayne Turner",
      "Paul Pierce",
      "Antoine Walker",
      "Rajon Rondo"
    ],
    "answer": 0,
    "fact": "Wayne Turner starred at Beaver before winning NCAA titles at Kentucky and playing professionally."
  },
  {
    "category": "ATHLETICS",
    "question": "Which professional soccer player for Rhode Island FC is a Beaver Country Day alumnus?",
    "options": [
      "Zachary Herivaux",
      "Matt Turner",
      "Charlie Davies",
      "Taylor Twellman"
    ],
    "answer": 0,
    "fact": "Zachary Herivaux played at Beaver before launching his pro soccer career."
  },
  {
    "category": "ATHLETICS",
    "question": "In the 2026 BVR Athletics Report, what song was cited as a favorite team hype song?",
    "options": [
      "Novacane",
      "Sicko Mode",
      "Mr. Brightside",
      "Jump Around"
    ],
    "answer": 0,
    "fact": "Frank Ocean's 'Novacane' showed up as a team hype pick in the March 2026 BVR Athletics Report."
  },
  {
    "category": "ATHLETICS",
    "question": "In the 2026 BVR Athletics Report, what fun hypothetical question was asked about team leadership?",
    "options": [
      "Who is in charge in a zombie apocalypse?",
      "Who would win Survivor?",
      "Who gets stranded on Mars?",
      "Who steals the Declaration?"
    ],
    "answer": 0,
    "fact": "Athletes weighed in on who from their squad should lead during a zombie apocalypse!"
  },
  {
    "category": "ATHLETICS",
    "question": "What common Beaver spirit phrase gets shouted from the bleachers during games?",
    "options": [
      "Go Beavs!",
      "Roll Paws!",
      "Fly Eagles!",
      "Let's Go Bears!"
    ],
    "answer": 0,
    "fact": "You'll hear 'Go Beavs!' echoing across every field, court, and rink."
  },
  {
    "category": "ATHLETICS",
    "question": "What type of playing surface covers Beaver's main outdoor multi-sport field?",
    "options": [
      "Turf",
      "Clay",
      "Sand",
      "Gravel"
    ],
    "answer": 0,
    "fact": "Beaver's campus includes multiple athletic fields including a modern turf field."
  },
  {
    "category": "ATHLETICS",
    "question": "In which season do Beaver's soccer and cross country teams compete?",
    "options": [
      "Fall",
      "Winter",
      "Spring",
      "Summer"
    ],
    "answer": 0,
    "fact": "Fall is packed with EIL action in soccer, cross country, and field hockey."
  },
  {
    "category": "ATHLETICS",
    "question": "What are Beaver's winter varsity indoor court sports traditionally headlined by?",
    "options": [
      "Basketball",
      "Water Polo",
      "Cricket",
      "Field Hockey"
    ],
    "answer": 0,
    "fact": "Beaver Basketball has a storied history inside the Athletics Center."
  },
  {
    "category": "ALUMNI",
    "question": "Which world-renowned animal scientist and autism advocate is a Beaver alumna?",
    "options": [
      "Temple Grandin",
      "Jane Goodall",
      "Rachel Carson",
      "Sylvia Earle"
    ],
    "answer": 0,
    "fact": "Temple Grandin revolutionized humane livestock handling and became a pioneering voice on autism."
  },
  {
    "category": "ALUMNI",
    "question": "Which writer and executive producer for 'The Simpsons' graduated from Beaver?",
    "options": [
      "Matt Selman",
      "Mike Scully",
      "Al Jean",
      "Sam Simon"
    ],
    "answer": 0,
    "fact": "Matt Selman has written and produced some of the most beloved episodes of The Simpsons."
  },
  {
    "category": "ALUMNI",
    "question": "Which rapper, singer, and songwriter behind hits like 'I Hate College' is a Beaver alumnus?",
    "options": [
      "Sammy Adams",
      "G-Eazy",
      "Macklemore",
      "Logic"
    ],
    "answer": 0,
    "fact": "Sammy Adams attended Beaver Country Day School before launching his music career."
  },
  {
    "category": "ALUMNI",
    "question": "Which Pulitzer Prize-winning journalist is a Beaver Country Day alumna?",
    "options": [
      "Lucinda Franks",
      "Kara Swisher",
      "Peggy Noonan",
      "Anne Applebaum"
    ],
    "answer": 0,
    "fact": "Lucinda Franks won the Pulitzer Prize for National Reporting at just 24 years old."
  },
  {
    "category": "ALUMNI",
    "question": "Which Tony-winning actress originated the title role in Broadway's 'The Unsinkable Molly Brown'?",
    "options": [
      "Tammy Grimes",
      "Sutton Foster",
      "Bernadette Peters",
      "Patti LuPone"
    ],
    "answer": 0,
    "fact": "Beaver alumna Tammy Grimes won a Tony Award for originating Molly Brown on Broadway."
  },
  {
    "category": "ALUMNI",
    "question": "Which Broadway producer was nominated for a 2005 Tony Award for 'On Golden Pond'?",
    "options": [
      "Jeffrey Finn",
      "Scott Rudin",
      "Cameron Mackintosh",
      "Hal Prince"
    ],
    "answer": 0,
    "fact": "Jeffrey Finn earned a 2005 Tony nomination for Best Revival of a Play."
  },
  {
    "category": "ALUMNI",
    "question": "Which pair of acclaimed American poets and sisters attended Beaver Country Day School?",
    "options": [
      "Fanny Howe and Susan Howe",
      "Sylvia and Anne Plath",
      "Mary and Jane Oliver",
      "Elizabeth and Sarah Bishop"
    ],
    "answer": 0,
    "fact": "Sisters Fanny Howe and Susan Howe both became celebrated poets."
  },
  {
    "category": "ALUMNI",
    "question": "Which stage actress became a household name as 'Madge, the manicurist' in classic Palmolive ads?",
    "options": [
      "Jan Miner",
      "Bea Arthur",
      "Betty White",
      "Carol Burnett"
    ],
    "answer": 0,
    "fact": "Jan Miner famously warned customers, 'You're soaking in it!' in decades of Palmolive commercials."
  },
  {
    "category": "ALUMNI",
    "question": "Which Beaver alumna from the Class of 1963 became a fantasy novelist and illustrator?",
    "options": [
      "Joyce Ballou Gregorian",
      "Ursula K. Le Guin",
      "Robin McKinley",
      "Tamora Pierce"
    ],
    "answer": 0,
    "fact": "Joyce Ballou Gregorian '63 authored the acclaimed Tredana trilogy."
  },
  {
    "category": "ALUMNI",
    "question": "Who received the 2025 Beaver Alumni Award?",
    "options": [
      "John Weltman '75",
      "Jordan Alloway '17",
      "Halle Dretler '17",
      "Wayne Turner"
    ],
    "answer": 0,
    "fact": "John Weltman '75 was honored as the 2025 Alumni Award recipient."
  },
  {
    "category": "ALUMNI",
    "question": "Which alumna from the Class of 2017 returned to campus in December 2024 to screen a short film?",
    "options": [
      "Halle Dretler '17",
      "Jordan Alloway '17",
      "Anne Wechsler Hiatt '47",
      "Sheryll Pichon '73"
    ],
    "answer": 0,
    "fact": "Halle Dretler '17 returned to Beaver in late 2024 to screen her short film and lead a discussion."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 2017 alumnus visited campus in October 2024 to speak about sports media?",
    "options": [
      "Jordan Alloway '17",
      "John Weltman '75",
      "Zachary Herivaux",
      "Sammy Adams"
    ],
    "answer": 0,
    "fact": "Jordan Alloway '17 shared insights on sports media with current Beaver students."
  },
  {
    "category": "ALUMNI",
    "question": "Which alumna from the Class of 1947 is honored in the name of Beaver's civic engagement center?",
    "options": [
      "Anne Wechsler Hiatt '47",
      "Mabel Warren Bradley",
      "Barbara Weil Snelling '45",
      "Joan Bainbridge Safford '54"
    ],
    "answer": 0,
    "fact": "Anne Wechsler Hiatt '47 received the Alumni Award in 1997 and lends her name to the Hiatt Center."
  },
  {
    "category": "FACULTY",
    "question": "Which two longtime Beaver faculty members were specially recognized at the 2025 Alumni gathering?",
    "options": [
      "Jon Greenberg and Debi Ellman",
      "Eugene Smith and Crosby Hodgman",
      "Peter Gow and Wayne Turner",
      "Beatrice Van Ness and Jan Miner"
    ],
    "answer": 0,
    "fact": "The Beaver community honored longtime educators Jon Greenberg and Debi Ellman in 2025."
  },
  {
    "category": "ALUMNI",
    "question": "Which group of earliest graduates was collectively honored with the Alumni Award in 1996?",
    "options": [
      "Founding Decade Alumnae (1924\u20131929)",
      "Class of 1950",
      "The Green Gym Captains",
      "Co-ed Pioneers of 1971"
    ],
    "answer": 0,
    "fact": "In 1996, Beaver celebrated its Founding Decade Alumnae from the classes of 1924\u20131929."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 1945 alumna received the Alumni Award in 1995?",
    "options": [
      "Barbara Weil Snelling '45",
      "Priscilla Blackett Houghton '42",
      "Jeanne LaCroix Crocker '41",
      "Carol McConville Dwyer '54"
    ],
    "answer": 0,
    "fact": "Barbara Weil Snelling '45\u2014who also served as Vermont's Lieutenant Governor\u2014was honored in 1995."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 1954 alumna was honored with the Alumni Award in 1989?",
    "options": [
      "Joan Bainbridge Safford '54",
      "Barbara Ray Stevens '60",
      "Elise Glazier Waterman '50",
      "Lucretia Weed '55"
    ],
    "answer": 0,
    "fact": "Joan Bainbridge Safford '54 received the honor in 1989."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 1973 alumna received the Beaver Alumni Award in 1998?",
    "options": [
      "Sheryll Pichon '73",
      "Jane Canter Loeffler '64",
      "Nanon Winslow '63",
      "Lee Carmichael Hunsaker '68"
    ],
    "answer": 0,
    "fact": "Sheryll Pichon '73 was honored in 1998, followed by Jane Canter Loeffler '64 in 1999."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 1964 alumna received the Alumni Award in 1999?",
    "options": [
      "Jane Canter Loeffler '64",
      "Ceelie Wood Beacham '65",
      "Elizabeth Kiley-Ladd '70",
      "Barbara Marston Hansen '30"
    ],
    "answer": 0,
    "fact": "Jane Canter Loeffler '64 was the 1999 recipient of the Beaver Alumni Award."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 1930 alumna was honored in 1990 alongside Elizabeth Storer '35?",
    "options": [
      "Barbara Marston Hansen '30",
      "Elise Glazier Waterman '50",
      "Lucretia Weed '55",
      "Nanon Winslow '63"
    ],
    "answer": 0,
    "fact": "Barbara Marston Hansen '30 and Elizabeth Storer '35 were both recognized in 1990."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 1960 alumna received the Alumni Award in 1990?",
    "options": [
      "Barbara Ray Stevens '60",
      "Jeanne LaCroix Crocker '41",
      "Priscilla Blackett Houghton '42",
      "Carol McConville Dwyer '54"
    ],
    "answer": 0,
    "fact": "Barbara Ray Stevens '60 was honored in 1990."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 1941 alumna received the Alumni Award in 1991?",
    "options": [
      "Jeanne LaCroix Crocker '41",
      "Priscilla Blackett Houghton '42",
      "Anne Wechsler Hiatt '47",
      "Joan Bainbridge Safford '54"
    ],
    "answer": 0,
    "fact": "Jeanne LaCroix Crocker '41 earned the Alumni Award in 1991."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 1942 alumna received the Alumni Award in 1992?",
    "options": [
      "Priscilla Blackett Houghton '42",
      "Carol McConville Dwyer '54",
      "Sheryll Pichon '73",
      "John Weltman '75"
    ],
    "answer": 0,
    "fact": "Priscilla Blackett Houghton '42 was honored in 1992."
  },
  {
    "category": "ALUMNI",
    "question": "Which Class of 1954 alumna received the Alumni Award in 1994?",
    "options": [
      "Carol McConville Dwyer '54",
      "Joan Bainbridge Safford '54",
      "Lucretia Weed '55",
      "Elise Glazier Waterman '50"
    ],
    "answer": 0,
    "fact": "Carol McConville Dwyer '54 was honored in 1994."
  },
  {
    "category": "COMMUNITY",
    "question": "In what year did Beaver graduate its very first senior class?",
    "options": [
      "1924",
      "1920",
      "1930",
      "1918"
    ],
    "answer": 0,
    "fact": "Beaver's Founding Decade Alumnae began with the first graduating class of 1924."
  }
];
