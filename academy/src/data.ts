/*
  Academy lists. Edited in the dashboard (Sanity); these are the built-in copies
  used until the dashboard answers. See src/cms.ts.
*/

export const TEAM: { name: string; photo: string; role: string; bio: string }[] = [
  {
    name: 'Salah Elatrash',
    photo: './team-salah-elatrash-v4.jpg',
    role: 'Partner',
    bio: 'Salah leads ProFun\'s operations advisory practice across the Middle East and Africa, with deep expertise in workforce capability development and senior leadership program design.',
  },
  {
    name: 'Michael Oswald',
    photo: './team-michael-oswald-v4.jpg',
    role: 'Partner',
    bio: 'Michael brings extensive experience in global attractions operations, safety management systems and training architecture, underpinning ProFun\'s accreditation standards worldwide.',
  },
  {
    name: 'Brad Merriman',
    photo: './team-brad-merriman-v4.jpg',
    role: 'Partner',
    bio: 'Brad brings deep experience in global attractions operations and advisory, shaping ProFun\'s training architecture, safety standards and senior leadership program design across its international portfolio.',
  },
  {
    name: 'Ryan Phillips',
    photo: './team-ryan-phillips-v4.jpg',
    role: 'General Manager',
    bio: 'Ryan oversees program management and client delivery, with a focus on learning systems design and regional business development across ProFun\'s international portfolio.',
  },
  {
    name: 'Ludwig Louw',
    photo: './team-ludwig-louw-v4.jpg',
    role: 'Director',
    bio: 'Ludwig leads curriculum development and facilitation excellence, bringing a rigorous approach to experiential learning design and subject matter expert networks.',
  },
  {
    name: 'Joel Ward',
    photo: './team-joel-ward-v4.jpg',
    role: 'Senior Vice President, Head of Delivery',
    bio: 'Joel leads delivery at ProFun, drawing on senior roles as Global Head of Theme Parks at DreamWorks and in brand marketing and operations at Universal Studios. Key projects include Doha QUEST, Qiddiya and Genting SkyWorlds.',
  },
  {
    name: 'Ron Merriman',
    photo: './team-ron-merriman-v5.jpg',
    role: 'Senior Vice President, Strategy',
    bio: 'Ron leads strategy at ProFun after serving as General Manager of ProFun China, working in media and entertainment at Accenture and sitting on the TEA Asia-Pacific board. Projects include Qiddiya, Shanghai World Expo and Ocean Park Hong Kong.',
  },
  {
    name: 'Chris van der Merwe',
    photo: './team-chris-van-der-merwe-v4.jpg',
    role: 'Vice President, MENA',
    bio: 'Chris leads ProFun across MENA, having run Meryal Waterpark and Saraya Aqaba as General Manager and headed operations at Riverland Dubai. Projects include Qiddiya, Mahanakhon SkyWalk and Ferrari World Abu Dhabi.',
  },
  {
    name: 'Peter Stapp',
    photo: './team-peter-stapp-v4.jpg',
    role: 'Director, Operations',
    bio: 'Peter directs operations at ProFun, with previous roles as General Manager at Qiddiya Investment Company and at Universal Studios Florida and the Walt Disney Company. Projects include Qiddiya, Doha QUEST and The RIG.',
  },
  {
    name: 'Samir Bubic',
    photo: './team-samir-bubic-v4.jpg',
    role: 'Director, MENA',
    bio: 'Samir is a Director for ProFun in the MENA region, supporting the Academy\'s regional client engagements.',
  },
  {
    name: 'Lester Silverio',
    photo: './team-lester-silverio-v5.jpg',
    role: 'Revenue Director, KSA',
    bio: 'Lester leads revenue for ProFun in Saudi Arabia.',
  },
  {
    name: 'Ibtisam Alotaibi',
    photo: './team-ibtisam-alotaibi-v4.jpg',
    role: 'Senior Finance Director, KSA',
    bio: 'Ibtisam leads finance for ProFun in Saudi Arabia.',
  },
  {
    name: 'Burhan Hanif',
    photo: './team-burhan-hanif-v4.jpg',
    role: 'Finance Director, KSA',
    bio: 'Burhan oversees finance for ProFun\'s operations in Saudi Arabia.',
  },
  {
    name: 'Raju Lama',
    photo: './team-raju-lama-v4.jpg',
    role: 'Delivery Excellence Manager, KSA',
    bio: 'Raju looks after delivery standards across ProFun\'s projects in Saudi Arabia.',
  },
  {
    name: 'Jhumur Jha',
    photo: './team-jhumur-jha-v4.jpg',
    role: 'QHSE Specialist, KSA',
    bio: 'Jhumur supports quality, health, safety and environment standards across ProFun\'s work in Saudi Arabia.',
  },
  {
    name: 'Joann Reyes',
    photo: './team-joann-reyes-v4.jpg',
    role: 'Office Manager, KSA',
    bio: 'Joann manages office operations for ProFun in Saudi Arabia.',
  },
  {
    name: 'Maen Mousa',
    photo: './team-maen-mousa-v4.jpg',
    role: 'Marketing & Communication',
    bio: 'Maen leads digital marketing and communications for the Academy, building lasting relationships with clients and partners across the business.',
  },
]

export const PROJECTS: { title: string; about: string; category: string; location: string; image: string; body?: string[]; caseSlug?: string }[] = [
  {
    title: 'Grand Hyatt Dubai Waterpark',
    about: "A resort waterpark in the heart of Dubai, with slides, pools and water play for the whole family.",
    category: 'Commercial Attraction',
    location: 'Dubai, UAE',
    image: './grand-hyatt-waterpark-card.jpg',
    caseSlug: 'grand-hyatt-dubai-waterpark',
    body: ["Set within one of Dubai's best-known resort destinations, the Grand Hyatt Dubai Waterpark brings slides, pools and water play together for hotel guests and day visitors alike.", "ProFun Academy supported the park's team with tailored training focused on guest safety, attraction operations and service standards, helping staff deliver a consistent, confident experience from the first guest of the day to the last."],
  },
  {
    title: 'Qiddiya City',
    about: "Saudi Arabia's future capital of entertainment, sports and culture, rising just outside Riyadh.",
    category: 'Leisure Destination',
    location: 'Riyadh, Saudi Arabia',
    image: './qiddiya-entertainment-city-card.jpg',
    caseSlug: 'qiddiya',
    body: ["Qiddiya is set to be the entertainment, sports, and cultural capital of Saudi Arabia as a destination offering a range of immersive experiences and attractions and memorable moments. The development is being built around five cornerstones: Parks & Attractions, Sports & Wellness, Motion & Mobility, Arts & Culture, and Nature & Environment.", "ProFun is supporting the development of numerous confidential entertainment assets, which include multiple theme parks, water parks, cultural, e-gaming, sports, location based entertainment, whitewater rafting, surf park, and sports venues. ProFun also completed an extensive regional and global benchmarking exercise of various attractions’ financial performance and ride mix."],
  },
  {
    title: 'Ferrari World Abu Dhabi',
    about: "The world's first Ferrari-branded theme park, home to Formula Rossa, one of the fastest coasters.",
    category: 'Commercial Attraction',
    location: 'Abu Dhabi, UAE',
    image: './ferrari-world-abu-dhabi-card.jpg',
    caseSlug: 'ferrari-world',
    body: ["The first Ferrari brand theme park is located on Yas Island in the United Arab Emirates. As one of the world’s largest indoor year-round theme parks it has 24+ themed attractions including the F1 coaster, which is the world’s fastest rollercoaster.", "ProFun was heavily involved in the planning, opening, and operation of this 1.5 billion dollar project. To deliver a world-class attraction, ProFun established an operating company, Miral Experiences*, and relocated 10 senior level executives with international experience to guide teams in the areas of ride and show operations, finance, marketing, communication, sales, food & beverage, retail, admissions, and human resources. ProFun operated this iconic theme park until mid 2011 while significantly exceeding the owner’s original financial expectations and winning numerous tourism awards.", "*Miral Experiences was previously called Farah Leisure Parks Management (FLPM). FLPM was a joint venture company established between ALDAR Properties and ProFun for the purposes of setting up and operating the Yas Island attraction projects."],
  },
  {
    title: 'Doha Quest',
    about: "An indoor theme park at Doha Oasis, home to record-breaking rides and immersive themed zones.",
    category: 'Commercial Attraction',
    location: 'Doha, Qatar',
    image: './doha-quest-card.jpg',
    caseSlug: 'quest',
    body: ["Doha Oasis Quest, the “Crown Jewel” of the development, is an indoor theme park located in the heart of Musheireb, State of Qatar. Quest is comprised of 22 attractions, featuring a mix of 7 thrill based, 8 family oriented, and 7 kid focused attractions that opened in 2021. The park is the anchor tenant for a major new development that features a Banyan Tree luxury hotel and residential apartments, a three-story Printemps shopping mall, and a state-of-the-art VOX cinema.", "ProFun was involved in the planning and operation of the project and opened the project in 2021. Our team relocated five senior level executives with international experience to guide the setup of the operation of the park and to hire and train teams in the areas of ride & show operations, finance, marketing, communication, sales, food & beverage, retail, admissions, and human resources."],
  },
  {
    title: 'Merdeka 118',
    about: "Malaysia's tallest tower, home to The View at 118, one of the highest observation decks on Earth.",
    category: 'Commercial Attraction',
    location: 'Kuala Lumpur, Malaysia',
    image: './merdeka-118-card.jpg',
    caseSlug: 'merdeka-118',
    body: ["Merdeka 118 is Malaysia's tallest tower and home to The View at 118, one of the highest observation decks in the world and a landmark visitor experience in the heart of Kuala Lumpur.", "ProFun Academy supported the attraction's operating team with tailored training in guest experience, operational readiness and service delivery, preparing frontline teams to welcome visitors to one of the region's most iconic destinations."],
  },
  {
    title: 'Expo 2020',
    about: "The first World Expo in the Middle East, welcoming millions of visitors to Dubai over six months.",
    category: 'Expositions & Mega-Events',
    location: 'Dubai, UAE',
    image: './expo-2020-dubai-card.jpg',
    caseSlug: 'dubai-world-expo-2020',
    body: ["Opened to the general public on October 1, 2021, Expo 2020 Dubai ran through March 31, 2022. Hosted in Dubai South across a 438-hectare site, the Expo brought together 192 participating countries under the theme “Connecting Minds, Creating the Future.” The event welcomed more than 24 million visits and served as a global platform for innovation, sustainability, mobility, and opportunity, while laying the foundation for the long-term legacy district now known as Expo City Dubai.", "ProFun’s involvement in Expo 2020 Dubai was during the early concept development phase. Working alongside Thinkwell, the concept master planner, ProFun provided operational input and insight based on prior World Expo and large-scale event experience. Our role focused on contributing operational perspective to the master planning process, including guest flow, capacity planning considerations, operational zoning, back-of-house planning, and long-term legacy functionality, helping to align the creative vision with practical operational realities."],
  },
  {
    title: 'Makkah Clock Royal Tower',
    about: "A landmark hotel tower beside the Grand Mosque in Makkah, crowned by its iconic clock and museum.",
    category: 'Science & Culture',
    location: 'Makkah, Kingdom of Saudi Arabia',
    image: './makkah-clock-royal-tower-card.jpg',
    caseSlug: 'makkah-clock-tower',
    body: ["ProFun worked in Jeddah providing culturally sensitive start-up support for a unique world-class interactive and educational facility at the top of one of the world’s tallest buildings, in the holy city of Makkah. ProFun was retained to provide practical pre-opening support to the King Abdullah Center for Crescent Observation and Astronomy, a facility that hosts a world-class journey of science and knowledge.", "ProFun provided pre-opening business planning, development of facility standard operating procedures, recruitment support, and the design and delivery of training programs."],
  },
  {
    title: 'Natural History Museum',
    about: "The largest natural and historical museum in the western US, with over 35 million specimens.",
    category: 'Science & Culture',
    location: 'Los Angeles, USA',
    image: './natural-history-museum-los-angeles-card.jpg',
    caseSlug: 'nat-history-la',
    body: ["The Natural History Museum of Los Angeles County (NHM) underwent a major expansion to assist the museum in realizing its mission to inspire wonder, discovery and responsibility for our natural and cultural worlds. One of NHM’s goals is to grow attendance to record levels during these years of expansion and sustain a higher attendance level for future years.", "ProFun has conducted several assignments for the Natural History Museum to assist with their expansion plans. ProFun began with a complete analysis of the museum’s history, market, attendance, and comparables, and developed design day and supply side models resulting in an operational business plan. All these elements were considered with review and input for the master plan. Work was also done on visitor segments, marketing, and sales programs to maximize attendance. ProFun also developed a tour and travel group sales program for the Museum. A separate study focused on special exhibit opportunities, while yet another developed and implemented a Visitor Services Training program.", "The Page Museum is an L.A. icon located in Hancock Park at the famous La Brea Tar Pits. After the bones of the Ice Age creatures are excavated from the Tar Pits outside, they are brought inside the Page Museum, where the best fossils are on display. ProFun assisted the Page with a historical review of their attendance, visitor experience observations and a capacity analysis of the current museum and programming."],
  },
  {
    title: 'Dubai Parks & Resorts',
    about: "The region's largest integrated leisure destination, with theme parks, a waterpark and a resort.",
    category: 'Commercial Attraction',
    location: 'Dubai, UAE',
    image: './dubai-parks-resorts-card.jpg',
    caseSlug: 'dubai-parks-and-resorts-2',
    body: ["Dubai Parks and Resorts is the Middle East’s largest integrated leisure and theme park destination. The development consists of three theme parks and one waterpark. The entire resort is located on an area of over 25 million square feet and features more than one hundred rides and attractions.", "During the initial development of the resort, ProFun was asked to report on the current options relating to admission and access control systems. The study discussed the current admissions, food & beverage, and retail systems available in local Middle Eastern markets. ProFun was also asked to research and discuss options for having the final adopted system able to integrate with the surrounding resort hotel properties and allow visitors to make purchases in the parks using their room accounts.", "ProFun delivered a comprehensive analysis report relating to the admission, retail and food & beverage systems available at the resort along with a discussion of each system, highlighting their strengths and weaknesses. In addition to scrutinizing the potential POS systems that could be implemented, ProFun also assessed the additional support and back-of-house needs of any system that was adopted."],
  },
]

export const PARTNERS: { name: string; logo: string; color: string; big?: boolean }[] = [
  { name: 'Ellis & Associates', logo: './partner-ellis-sst.png', color: '#00AFDC' },
  { name: 'IAAPA', logo: './partner-iaapa-v2.png', color: '#3985FD' },
  { name: 'IBCCES', logo: './partner-ibcces-v2.png', color: '#15D2A4' },
  { name: 'American Alliance of Museums', logo: './partner-aam-v2.png', color: '#000050' },
  { name: 'World Waterpark Association', logo: './partner-wwa-hd.png', color: '#F85707', big: true },
  { name: 'Themed Entertainment Association', logo: './partner-tea-v2.png', color: '#8238EB', big: true },
]

export const STATS: { numeric: number; suffix: string; label: string; color: string; ink: string }[] = [
  { numeric: 45, suffix: '+', label: 'Years in the industry, since 1980', color: '#3985FD', ink: '#2F6FE0' },
  { numeric: 500, suffix: '+', label: 'Clients & projects across six continents', color: '#15D2A4', ink: '#0E9F7C' },
  { numeric: 50, suffix: '+', label: 'Countries served globally', color: '#FFCA03', ink: '#C99A00' },
  { numeric: 10, suffix: 'K+', label: 'Trainees developed, and growing', color: '#FC026F', ink: '#E0025F' },
]


export const VALUES: { title: string; desc: string; color: string }[] = [
  { title: 'Innovative, interactive and experiential delivery methods', desc: 'Scenarios, simulations, and hands-on activities that make learning active and memorable, and connect every session to the realities of the workplace.', color: '#F85707' },
  { title: 'Culturally aware, multilingual learning', desc: 'Learning shaped around local cultures and workplace expectations, delivered in Arabic, English, and other languages to suit your workforce.', color: '#3985FD' },
  { title: 'Tailored, role-based learning solutions', desc: 'Programs built around specific responsibilities and career stages, so every learner gains the skills their role actually needs.', color: '#99CA32' },
  { title: 'On-site coaching and train-the-trainer development', desc: 'We coach your teams on site and train your trainers, so your own people can deliver and sustain standards over time.', color: '#FFCA03' },
  { title: 'Developing talent at every level, from frontline staff to senior leadership', desc: 'Development that builds capability across the organization, helping you prepare teams, strengthen managers, and grow future leaders.', color: '#00AFDC' },
  { title: 'Training for operators, by operators', desc: 'Learning designed by attractions professionals who understand the realities of opening, operating, and leading visitor experiences.', color: '#15D2A4' },
]

export const SERVICES: { short: string; title: string; desc: string; color: string }[] = [
  {
    short: 'Learning Strategy',
    title: 'Learning Strategy and Management',
    desc: 'Align learning with business priorities through needs analysis, planning, governance, and performance measurement.',
    color: '#000050',
  },
  {
    short: 'Workforce Capability',
    title: 'Workforce Capability Development',
    desc: 'Define role competencies, career pathways, and leadership development priorities to build a capable workforce.',
    color: '#3985FD',
  },
  {
    short: 'Program Design',
    title: 'Program Design and Content Development',
    desc: 'Create customized programs, materials, and assessments shaped around your operations, culture, and workforce needs.',
    color: '#8238EB',
  },
  {
    short: 'Training Delivery',
    title: 'Training Delivery and Facilitation',
    desc: 'Build practical skills through facilitated training, on-site coaching, and train-the-trainer programs tailored to your teams.',
    color: '#FC026F',
  },
  {
    short: 'Operational Readiness',
    title: 'Pre-Opening and Operational Readiness Training',
    desc: 'Prepare teams for opening through role-specific training, operational simulations, and readiness assessments.',
    color: '#F85707',
  },
  {
    short: 'Certification',
    title: 'Accredited Training and Certification',
    desc: 'Industry-recognized certification through accredited partners such as Ellis & Associates, from first aid and CPR to ride and aquatic operations.',
    color: '#15D2A4',
  },
]

export const FORMATS: { id: string; color: string; label: string; title: string; desc: string; tags: string[]; image: string; pos: string }[] = [
  {
    id: 'in-person',
    color: '#3985FD',
    label: 'In-Person',
    title: 'In-Person Learning.',
    desc: 'Practical sessions led by experienced facilitators at your workplace or a dedicated venue, using discussion, activities, and realistic scenarios to build skills and confidence.',
    tags: ['Workshops', 'Seminars', 'Site Visits', 'Role-Play Simulations', 'Train-the-Trainer'],
    image: './learning-in-person.jpg',
    pos: '60% 22%',
  },
  {
    id: 'virtual',
    color: '#FC026F',
    label: 'Virtual',
    title: 'Virtual Learning.',
    desc: 'Live, facilitator-led online sessions that bring teams together through interactive discussions, group activities, and guided practice.',
    tags: ['Live Webinars', 'Virtual Cohorts', 'Remote Coaching', 'Group Breakouts'],
    image: './academy-virtual.jpg',
    pos: '50% 38%',
  },
  {
    id: 'elearning',
    color: '#00AFDC',
    label: 'eLearning',
    title: 'eLearning.',
    desc: 'Self-paced digital learning that helps employees build knowledge and reinforce skills, with language options and progress tracking based on program requirements.',
    tags: ['Video-Based Learning', 'Knowledge Assessments'],
    image: './academy-elearning.jpg',
    pos: '50% 45%',
  },
  {
    id: 'blended',
    color: '#15D2A4',
    label: 'Blended',
    title: 'Blended Learning.',
    desc: 'A tailored combination of in-person, virtual, and self-paced learning, supported by workplace practice to reinforce application over time.',
    tags: ['Pre-Work', 'Live Session', 'Sustained Follow-Through', 'Spaced Learning Design'],
    image: './learning-virtual.jpg',
    pos: '50% 26%',
  },
]

export type Area = { name: string; color: string; subs: string[] }
export type Program = { category: string; title: string; desc: string; image: string; color: string; pos?: string; label: string; items: (string | Area)[] }

export const TAILORED: Program[] = [
  {
    category: 'Tailored Training Programs',
    title: 'The ProFun Academy',
    desc: 'Featured topics from our tailored training. Every program is built around your people, culture and operations, so these are examples, not a fixed list.',
    image: './training-programs-v2.jpg',
    pos: '50% 35%',
    color: '#8238EB',
    label: 'Explore Featured Topics',
    items: [
      { name: 'Leadership & Management', color: '#3985FD', subs: ['Policy & Procedure Development Across All Departments', 'Leadership Development & Capability Building', 'Keynote Speakers', 'Revenue & Financial Management'] },
      { name: 'Industry Experience', color: '#E0A800', subs: ['Global Benchmarking', 'Facility Tours', 'Industry Networking & Association', 'International Study & Exposure Trips'] },
      { name: 'Safety & Security', color: '#15D2A4', subs: ['Facility Audits and Reviews', 'First Aid, CPR & AED Certification', 'Risk Assessment Overview', 'Emergency Action Planning', 'Incident Reporting and Follow-up', 'Regulatory Compliance Best Practices'] },
      { name: 'Rides & Attractions', color: '#00AFDC', subs: ['Ride Operator Certification', 'Lifeguard Certification', 'Ride Scripts, Spiels and Safety Announcements', 'Throughput & Queue-line Management', 'Guest Management and Accessibility'] },
      { name: 'Frontline Colleagues', color: '#F85707', subs: ['Introduction and History of Attractions', 'Effective Communication', 'Conflict Resolution & Service Recovery', 'Point of Sale Operations', 'Admission & Ticketing Operations'] },
      { name: 'Human Resources', color: '#7FB01F', subs: ['Motivation & Incentive Programs', 'Colleague Engagement Programs', 'Coaching & Mentorship', 'Train-the-Trainer Programs', 'Onboarding and Induction', 'Performance Management', 'Facilitator Guides & Assessment Tools'] },
      { name: 'Guest Service Excellence', color: '#8238EB', subs: ['Guest Interaction Scripts and Best Practices', 'Entertainment in Attractions', 'Audits and Secret Shoppers', 'KPI Recommendations', 'Role-play Simulations & Coaching', 'Guided Experiences'] },
      { name: 'Sales & Marketing', color: '#FC026F', subs: ['Current Trends and Best Practices', 'Brand Positioning', 'Industry Strategies and Tactics', 'Social Media Engagement', 'Sales Channel Management'] },
      { name: 'Food & Beverage', color: '#3985FD', subs: ['Outlet Setup & Layout', 'Upselling Techniques', 'Food Hygiene Best Practices', 'Kitchen Operation Efficiency', 'Attractions Menu Overview'] },
      { name: 'Retail', color: '#15D2A4', subs: ['Merchandising & Store Layout', 'Inventory & Stock Management', 'Sales Strategies', 'Loss Prevention & Shrinkage', 'Cashiering Overview'] },
      { name: 'Engineering & Technical Services', color: '#7FB01F', subs: ['Technical Regulations & Industry Best Practices', 'Inspection Protocols', 'Preventive & Predictive Maintenance'] },
      { name: 'Information Technology', color: '#8238EB', subs: ['Technology in Attractions', 'Applications and Digital Experience', 'Guest Analytics'] },
      { name: 'Housekeeping', color: '#F85707', subs: ['Chemical Handling Procedures', 'Inspection Protocols', 'Cleaning Standards'] },
    ],
  },
]

export const ACCREDITED: Program[] = [
  {
    category: 'Accredited and Certified Programs',
    title: 'Ellis & Associates',
    desc: 'The gold standard in first aid, CPR and safety certification for attractions teams, plus lifeguard and aquatic programs.',
    image: './ellis-first-aid.jpg',
    color: '#00AFDC',
    label: 'Explore Courses',
    items: ['CPR & First Aid', 'Preventing Bloodborne & Airborne Pathogens', 'Supplemental Oxygen Support', 'Active Shooter Assailant Safety', 'Attraction Operator', 'Ride Operator Training', 'Water Slide Dispatch Operator', 'International Lifeguard Training Program', 'vanGUARD Aquatics Leadership', 'Water Safety Plus', 'Jeff Ellis Swimming', 'Train the Trainer'],
  },
]
