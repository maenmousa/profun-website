/*
  ProFun content, taken from profun.com.
  Images are served from profun.com's media library (PF) until final files are supplied.
*/
import { wpLocal } from '../../shared/wp'
export const PF = 'https://profun.com/wp-content/uploads/'
export const pf = (p: string) => wpLocal(/^(https?:|\.\/|\.\.\/)/.test(p) ? p : PF + p)

/* ── Sectors (the four approved tags) ─────────────────────────── */
export type SectorId = 'commercial' | 'science' | 'brand' | 'expos' | 'surf'

export const SECTORS: {
  id: SectorId
  tag: string
  name: string
  color: string
  title: string
  lead: string
  body: string[]
  cover: string
  projects: [string, string, string][]
}[] = [
  {
    id: 'commercial',
    tag: 'Commercial Attraction',
    name: 'Commercial Attractions',
    color: '#F85707',
    title: 'Where guest experience meets the bottom line.',
    lead: 'We align unforgettable visitor moments with robust financial outcomes.',
    body: [
      'The leisure market is crowded and evolving. Guests measure theme parks against not only each other but also movies, gaming, esports and digital entertainment. Competing means creating operations that are lean, scalable and resilient.',
      'ProFun brings nearly 45 years of experience guiding commercial attractions to outperform expectations. We advise on capacity planning, pricing and ticketing strategy, workforce design, operational readiness and ongoing management. The outcome: attractions that deliver memorable guest experiences and strong, repeatable financial returns.',
    ],
    cover: './projects/ferrari-world.jpg',
    projects: [
      ['Ferrari World', 'Yas Island, Abu Dhabi', './projects/ferrari-world.jpg'],
      ['Ain Dubai', 'Dubai, UAE', './projects/ain-dubai.jpg'],
      ['QUEST', 'Doha, Qatar', './projects/quest.jpg'],
      ['The Vessel', 'New York, USA', './projects/the-vessel.jpg'],
      ['Dubai Parks and Resorts', 'Dubai, UAE', './projects/dubai-parks.jpg'],
      ['The Making of Harry Potter', 'London, UK', './projects/harry-potter.jpg'],
      ['One Vanderbilt', 'New York, USA', './projects/one-vanderbilt.jpg'],
      ['Mahanakhon Skywalk', 'Bangkok, Thailand', './projects/mahanakhon.jpg'],
      ['The Park at OWA', 'Foley, USA', './projects/owa.jpg'],
      ['The Crayola Experience', 'Easton, USA', './projects/crayola.jpg'],
      ['Space Center Houston', 'Houston, USA', './projects/space-center-houston.jpg'],
      ['Yas Waterworld', 'Abu Dhabi, UAE', './projects/yas-waterworld.jpg'],
      ['Kennedy Space Center', 'Merritt Island, USA', './projects/kennedy.jpg'],
      ['New York Botanical Garden', 'New York, USA', './projects/ny-botanical.jpg'],
      ['Everland Resort', 'Yongin, South Korea', './projects/everland.jpg'],
    ],
  },
  {
    id: 'science',
    tag: 'Science & Culture',
    name: 'Science & Culture',
    color: '#15D2A4',
    title: 'Keeping culture vibrant, and viable.',
    lead: 'We help cultural institutions innovate while protecting their long-term sustainability.',
    body: [
      'Cultural institutions face rising expectations: visitors want interactive, personalized experiences, while funders demand financial responsibility. ProFun helps museums, aquariums and science centers innovate without losing sight of economic sustainability.',
      'We have supported leading institutions, from New York’s American Museum of Natural History to Philadelphia’s Please Touch Museum, in rethinking pricing, streamlining operations and building attendance strategies. Our work enables cultural organizations to remain relevant, accessible and financially secure.',
    ],
    cover: './projects/amnh.jpg',
    projects: [
      ['The Henry Ford Museum', 'Dearborn, USA', './projects/henry-ford.jpg'],
      ['California Academy of Sciences', 'San Francisco, USA', './projects/cal-academy.jpg'],
      ['Makkah Royal Clock Tower', 'Makkah, Saudi Arabia', './projects/makkah-clock.jpg'],
      ['Aquarium of the Pacific', 'Long Beach, USA', './projects/aquarium-pacific.jpg'],
      ['American Museum of Natural History', 'New York, USA', './projects/amnh.jpg'],
      ['9/11 Memorial and Museum', 'New York, USA', './projects/911-memorial.jpg'],
      ['uShaka Marine World', 'Durban, South Africa', './projects/ushaka.jpg'],
      ['Longwood Gardens', 'Kennett Square, USA', './projects/longwood.jpg'],
      ['The Maryland Zoo', 'Baltimore, USA', './projects/maryland-zoo.jpg'],
      ['Georgia Aquarium', 'Atlanta, USA', './projects/georgia-aquarium.jpg'],
      ['The Smithsonian Museum', 'Washington, DC', './projects/smithsonian.jpg'],
      ['Brookfield Zoo', 'Brookfield, USA', './projects/brookfield-zoo.jpg'],
      ['Chicago Botanic Garden', 'Chicago, USA', './projects/chicago-botanic.jpg'],
      ['Academy of Motion Picture Arts and Sciences', 'Los Angeles, USA', './projects/motion-picture-academy.jpg'],
    ],
  },
  {
    id: 'brand',
    tag: 'Brand Centers',
    name: 'Brand Centers',
    color: '#8238EB',
    title: 'From products to places, flawlessly run.',
    lead: 'We turn corporate identity into destinations that operate efficiently and profitably.',
    body: [
      'Today’s leading brands understand that engagement goes beyond product: it’s about immersive experiences. ProFun helps corporations translate brand identity into operationally viable destinations: visitor centers, tours, exhibitions and brand lands that extend loyalty and drive revenue.',
      'Our role is not design but commercial and operational discipline. We bring financial modeling, operational planning and management expertise to ensure brand destinations run efficiently, profitably and in alignment with brand values.',
    ],
    cover: './projects/coca-cola.jpg',
    projects: [
      ['Absolut Home Experience', 'Åhus, Sweden', './projects/absolut.jpg'],
      ['The Heineken Experience', 'Amsterdam, Netherlands', './projects/heineken.jpg'],
      ['Autostadt', 'Wolfsburg, Germany', './projects/autostadt.jpg'],
      ['CNN Studio Tours', 'Atlanta, USA', './projects/cnn.jpg'],
      ['Ford Rouge Factory Tour', 'Dearborn, USA', './projects/ford-rouge.jpg'],
      ['World of Coca-Cola', 'Atlanta, USA', './projects/coca-cola.jpg'],
      ['The Jameson Experience', 'Midleton, Ireland', './projects/jameson.jpg'],
      ['The Johnnie Walker Experience', 'Edinburgh, UK', './projects/johnnie-walker.jpg'],
      ['Hershey’s Chocolate World', 'Hershey, USA', './projects/hershey.jpg'],
    ],
  },
  {
    id: 'expos',
    tag: 'Expositions & Mega-Events',
    name: 'Expositions & Mega-Events',
    color: '#3985FD',
    title: 'Planned with precision. Managed to perfection.',
    lead: 'From financial planning to day-to-day management, we ensure the world’s biggest events deliver.',
    body: [
      'World expos and Olympiads combine scale, complexity and global visibility. They demand flawless planning, cross-sector collaboration and operational control under extreme scrutiny.',
      'ProFun has been involved in every dimension of exposition operations since Knoxville 1982. We develop sound financial frameworks, create staffing and concession strategies, implement operational systems and manage day-to-day execution. Our goal: ensure each event delivers on its promise while running efficiently and profitably.',
    ],
    cover: './projects/expo-2020.jpg',
    projects: [
      ['Expo 2020', 'Dubai, UAE', './projects/expo-2020.jpg'],
      ['2012 Summer Olympics', 'London, UK', './projects/london-2012.jpg'],
      ['Expo 2010', 'Shanghai, China', './projects/expo-2010.jpg'],
      ['Pacific National Exhibition', 'Vancouver, Canada', './projects/pne.jpg'],
      ['Del Mar Fair', 'Del Mar, USA', './projects/del-mar.jpg'],
      ['Expo 2000', 'Hannover, Germany', './projects/expo-2000.jpg'],
      ['The Calgary Exhibition and Stampede', 'Calgary, Canada', './projects/calgary-stampede.jpg'],
      ['Expo 1992', 'Seville, Spain', './projects/expo-1992.jpg'],
      ['Expo 1986', 'Vancouver, Canada', './projects/expo-1986.jpg'],
      ['1984 Summer Olympics', 'Los Angeles, USA', './projects/la-1984.jpg'],
    ],
  },
  {
    id: 'surf',
    tag: 'Surf Parks & Resorts',
    name: 'Surf Parks & Resorts',
    color: '#00AFDC',
    title: 'Surf parks, built to operate.',
    lead: 'Through Pro Swell, we bring 45+ years of attractions operations to surf parks, wave lagoons and surf resorts.',
    body: [
      'Concepts inspire and waves excite, but a surf park’s success is decided on the ground: session flow, staffing, water quality and revenue per wave.',
      'Through Pro Swell, our joint venture with Swell International, ProFun supports surf parks, surf resorts and beach clubs from business planning and development through pre-opening and daily operations. We act for the owner, working alongside the design team, so each venue is designed, procured and commissioned around how it will be run.',
    ],
    cover: './projects/surf-cover.jpg',
    projects: [
      ['Neptune Beach Surf Club', 'Alameda, USA', './projects/neptune-beach.jpg'],
      ['PHX Surf', 'Maricopa, USA', './projects/phx-surf.jpg'],
      ['Los Vientos Resort', 'Punta Cana, Dominican Republic', './projects/los-vientos.jpg'],
      ['Pegasus Lodges & Resorts', 'Worldwide', './projects/pegasus-lodges.jpg'],
      ['La Vague Grand Paris', 'Paris, France', './projects/la-vague-grand-paris.jpg'],
    ],
  },
]
export const sectorById = (id: SectorId) => SECTORS.find(s => s.id === id)!

/* ── Featured projects (home page rail) ───────────────────────── */
export const FEATURED: { title: string; location: string; sector: SectorId; image: string; about: string; link?: string; linkLabel?: string }[] = [
  { title: 'Qiddiya', location: 'Riyadh, Saudi Arabia', sector: 'commercial', image: './projects/qiddiya.jpg', about: 'Saudi Arabia’s entertainment, sports and cultural capital, with theme parks, waterparks, motorsports and more.'  },
  { title: 'Saudi Entertainment Ventures (SEVEN)', location: 'Riyadh, Saudi Arabia', sector: 'commercial', image: './projects/seven.jpg', about: 'Entertainment complexes across the Kingdom that combine family entertainment, cinema, attractions, dining and retail.' },
  { title: 'QUEST', location: 'Doha, Qatar', sector: 'commercial', image: './projects/quest-hero.jpg', about: 'Qatar’s first indoor theme park, at Doha Oasis, with record-breaking rides and themed zones.', link: 'https://www.dohaquest.com/en' },
  { title: 'King Power Mahanakhon Skywalk', location: 'Bangkok, Thailand', sector: 'commercial', image: './projects/mahanakhon.jpg', about: 'A rooftop observation deck with a glass floor, high above one of Bangkok’s tallest towers.', link: 'https://edition.cnn.com/videos/travel/2018/11/19/bangkok-tallest-building-new-skywalk-lon-orig.cnn', linkLabel: 'Watch the CNN Video' },
  { title: 'Ferrari World', location: 'Yas Island, Abu Dhabi', sector: 'commercial', image: './projects/ferrari-world.jpg', about: 'The world’s first Ferrari-branded theme park, home to one of the fastest roller coasters.' },
  { title: 'American Museum of Natural History', location: 'New York, USA', sector: 'science', image: './projects/amnh-rose.jpg', about: 'One of the world’s great natural history museums, on Manhattan’s Upper West Side.', link: 'https://www.amnh.org/' },
  { title: 'Makkah Royal Clock Tower', location: 'Makkah, Saudi Arabia', sector: 'science', image: './projects/makkah-royal.jpg', about: 'A landmark tower beside the Grand Mosque, crowned by its iconic clock and museum.' },
  { title: 'Aquarium of the Pacific', location: 'Long Beach, USA', sector: 'science', image: './projects/aquarium-pacific.jpg', about: 'A leading public aquarium on the Long Beach waterfront, focused on the Pacific Ocean.', link: 'https://www.aquariumofpacific.org/' },
  { title: 'Smithsonian Museum of Natural History', location: 'Washington, DC', sector: 'science', image: './projects/smithsonian.jpg', about: 'One of the most visited museums in the world, on the National Mall.', link: 'https://naturalhistory.si.edu/' },
  { title: 'Autostadt', location: 'Wolfsburg, Germany', sector: 'brand', image: './projects/autostadt.jpg', about: 'Volkswagen’s brand destination beside its home factory, with pavilions for each of its marques.', link: 'https://www.motortrend.com/news/volkswagen-autostadt-visual-tour-photos/', linkLabel: 'See the MotorTrend Article' },
  { title: 'Edge', location: 'New York, USA', sector: 'commercial', image: './projects/the-edge.jpg', about: 'The highest outdoor sky deck in the Western Hemisphere, at Hudson Yards.', link: 'https://www.edgenyc.com/en' },
  { title: 'Georgia Aquarium', location: 'Atlanta, USA', sector: 'science', image: './projects/georgia-aquarium.jpg', about: 'One of the largest aquariums in the world, in downtown Atlanta.', link: 'https://www.georgiaaquarium.org/' },
]

/* ── Services ─────────────────────────────────────────────────── */
export const SERVICES: { id: string; short: string; title: string; lead: string; desc: string; items?: string[]; color: string; cases: string[] }[] = [
  {
    id: 'planning', short: 'Planning', title: 'Strategies designed to operate.', color: '#3985FD',
    lead: 'We create plans that are executable, resilient and commercially grounded.',
    desc: 'Ensure projects have realistic and achievable goals to acquire and maintain long-term success. This includes formulated analysis and development of revenue opportunities, capacity and sizing requirements, organizational structure, and operating budgets.',
    items: ['Strategic, Business and Operational Planning', 'Facility Programming and Operational Input into Design', 'Market Analysis and Ticketing Strategy', 'Staffing and Workforce Planning', 'Owner Representation and Operational Readiness'],
    cases: ['Osaka World Expo 2025', 'Dubai World Expo 2020', '2012 London Olympics', 'Absolut Home Experience', 'The Johnnie Walker Experience', 'Newfields', 'Newport Mansions', 'Dubai Parks and Resorts', 'Ain Dubai', 'Baha Mar Bay'],
  },
  {
    id: 'advisory', short: 'Advisory', title: 'Insight that powers operations.', color: '#15D2A4',
    lead: 'We combine sharp analysis with practical recommendations, at every stage of a project, to drive measurable impact.',
    desc: 'Deliver expert advice and consultation to achieve operational efficiencies that maximize attendance and revenues and minimize costs. This includes development of a detailed roadmap on how to reach, measure, and sustain success metrics.',
    items: ['Operations, Marketing and Organizational Audits', 'Revenue Growth Strategies (Pricing, Promotions, Ticketing)', 'Employee Engagement and Leadership Training', 'Service Excellence Improvement Programs', 'Destination Travel and Relationship Marketing Strategies'],
    cases: ['Osaka World Expo 2025', 'Dubai World Expo 2020', 'Absolut Home Experience', 'The Johnnie Walker Experience', 'Dubai Parks and Resorts', 'Baha Mar Bay', 'Desert Falls Water & Adventure Park', 'Qiddiya', 'Please Touch Museum', 'QUEST'],
  },
  {
    id: 'training', short: 'Training', title: 'Developing and training teams that deliver.', color: '#FC026F',
    lead: 'We equip staff and leaders with the skills to improve guest experience, operations, safety, service and profitability.',
    desc: 'Design, develop and deliver training programs across the full range of attraction departments. This includes standard operating procedure development, certification programs, and tailored, role-specific learning programs, delivered through ProFun Academy, our training arm, by operators, for operators. Many of our programs have been recognized with IAAPA Brass Ring Awards for innovation and impact.',
    cases: ['Ferrari World', 'Paisley Park', 'The Strat', 'Qiddiya', 'Rock & Roll Hall of Fame', 'Natural History Museum LA', 'Expo 2010 Shanghai', 'Exploratorium', 'QUEST', 'The Crayola Experience'],
  },
  {
    id: 'implementation', short: 'Implementation', title: 'From strategy to opening day.', color: '#FFCA03',
    lead: 'We close the gap between planning and reality with hands-on execution.',
    desc: 'Execute a strategy to ensure clients achieve fixed and measurable goals, mitigate arising challenges, and favorably position the operation for success. This includes full venue opening, training, and management to achieve an efficient, profitable long-term operation.',
    cases: ['Paisley Park', 'The Park at OWA', 'One Vanderbilt', 'Desert Falls Water & Adventure Park', 'The Strat', 'Qiddiya', 'Please Touch Museum', 'Natural History Museum LA', 'Expo 2010 Shanghai', 'Warner Bros. Studio Tour, The Making of Harry Potter', 'World of Coca-Cola', 'Mystic Seaport Museum', 'The Henry Ford', 'Exploratorium', 'QUEST', 'CNN Studio Tour', 'American Museum of Natural History', 'The Crayola Experience', 'Aquarium of the Pacific', 'Hershey’s Chocolate World'],
  },
  {
    id: 'management', short: 'Management', title: 'Operational excellence, sustained.', color: '#8238EB',
    lead: 'We manage attractions day-to-day so they run efficiently, profitably and consistently.',
    desc: 'Deploy on-site teams to address all critical operations, including pre-opening and ongoing management, guest services, front gate and ticketing, ride and show systems, food and beverage, retail, maintenance, safety, finance, marketing, and human resources.',
    cases: ['2012 London Olympics', 'The Park at OWA', 'Desert Falls Water & Adventure Park', 'Qiddiya', 'Sky Deck Chicago', 'Rock & Roll Hall of Fame', 'uShaka Marine World', 'Mystic Seaport Museum', 'QUEST', 'CNN Studio Tour', 'College Football Hall of Fame', 'Mahanakhon Skywalk', 'Hershey’s Chocolate World'],
  },
]

/* ── Case studies (with the services involved) ────────────────── */
export const CASE_STUDIES: [string, string[], string][] = [
  ["Qiddiya", ["Advisory", "Planning", "Training"], "2024/03/Qiddiya-logo.jpg"],
  ["Saudi Entertainment Ventures (SEVEN)", ["Advisory", "Planning", "Implementation", "Training"], "./logos/seven.png"],
  ["The Mukaab", ["Advisory", "Planning"], "./logos/the-mukaab.png"],
  ["The Rig", ["Advisory", "Planning"], "./logos/the-rig.png"],
  ["Pro Swell", ["Advisory", "Planning", "Implementation", "Management", "Training"], "./logos/pro-swell.png"],
  ["Grand Hyatt Dubai Waterpark", ["Planning", "Implementation", "Management", "Training"], "./logos/grand-hyatt-dubai-waterpark.png"],
  ["Ferrari World", ["Planning", "Implementation", "Management", "Training"], "2024/05/200x150-1.jpg"],
  ["Yas Waterworld", ["Planning", "Implementation", "Training"], "./profun-symbol-color.svg"],
  ["Doha Oasis Quest", ["Advisory", "Planning", "Implementation", "Management", "Training"], "2023/10/Doha-Oasis.png"],
  ["Warner Bros. Studio Tour, The Making of Harry Potter", ["Implementation", "Planning"], "2023/10/Warner-Bros.jpg"],
  ["American Museum of Natural History", ["Advisory", "Implementation", "Planning"], "2023/10/Amer-Museum-of-Nat-History.jpg"],
  ["Longwood Gardens", ["Advisory", "Implementation", "Planning"], "./logos/longwood-gardens.png"],
  ["Guggenheim Abu Dhabi", ["Advisory", "Implementation"], "./logos/guggenheim-abu-dhabi.png"],
  ["Islamic Civilization Village", ["Advisory", "Planning", "Management"], "./logos/islamic-civilization-village.png"],
  ["World Expos and Olympic Games", ["Planning", "Implementation", "Management", "Training"], "./logos/global-events.png"],
  ['Osaka World Expo 2025', ['Advisory', 'Planning'], '2026/02/expo-2025.jpg'],
  ['Dubai World Expo 2020', ['Advisory', 'Planning'], '2026/02/Expo-2020.png'],
  ['2012 London Olympics', ['Management', 'Planning'], '2026/02/London-2012-Logo-375x284.png'],
  ['Absolut Home Experience', ['Advisory', 'Planning'], '2024/03/Absolut-Home-Experience-logo.jpg'],
  ['The Johnnie Walker Experience', ['Advisory', 'Planning'], '2024/03/Johnnie-Walker-Logo.jpg'],
  ['Newfields', ['Planning'], '2024/03/Newfields-logo.jpg'],
  ['Newport Mansions', ['Planning'], '2024/03/200x150.png'],
  ['Paisley Park', ['Implementation', 'Training'], '2024/03/Paisley-Park-logo.jpg'],
  ['Dubai Parks and Resorts', ['Advisory', 'Planning'], '2023/10/Dubai-Parks.jpg'],
  ['Ain Dubai', ['Planning'], '2024/03/blue-waters-logo.jpg'],
  ['Baha Mar Bay', ['Advisory', 'Planning'], '2024/03/Baha-Bay-Logo.jpg'],
  ['The Park at OWA', ['Implementation', 'Management', 'Planning'], '2024/03/park-owa-logo.jpg'],
  ['One Vanderbilt', ['Implementation', 'Planning'], '2024/03/One-Vanderbilt-Logo.jpg'],
  ['Hudson Yards', ['Planning'], '2024/03/Hudson-Yards-logo.jpg'],
  ['Desert Falls Water & Adventure Park', ['Advisory', 'Implementation', 'Management', 'Planning'], '2024/03/Salwa.png'],
  ['The Strat', ['Implementation', 'Planning', 'Training'], '2024/03/Strat-logo.jpg'],
  ['Sky Deck Chicago', ['Management'], '2024/03/Sky-Deck-logo.jpg'],
  ['Rock & Roll Hall of Fame', ['Management', 'Planning', 'Training'], '2023/10/Rock-N-Rol-Hall.jpg'],
  ['Please Touch Museum', ['Advisory', 'Implementation', 'Planning'], '2024/03/Please-Touch-Museum-Logo.jpg'],
  ['Natural History Museum LA', ['Implementation', 'Planning', 'Training'], '2023/10/Nat-History-Museum-of-LAC.jpg'],
  ['Expo 2010 Shanghai', ['Implementation', 'Planning', 'Training'], '2023/10/003.png'],
  ['uShaka Marine World', ['Management', 'Planning'], '2023/10/Ushaka.png'],
  ['World of Coca-Cola', ['Implementation', 'Planning'], '2023/10/Coca-Cola.jpg'],
  ['Mystic Seaport Museum', ['Implementation', 'Management', 'Planning'], '2023/10/Mystic-Seaport.jpg'],
  ['The Field Museum', ['Planning'], '2023/10/Field-Museum.jpg'],
  ['The Henry Ford', ['Implementation', 'Planning'], '2023/10/Ford.jpg'],
  ['Exploratorium', ['Implementation', 'Planning', 'Training'], '2023/10/Exploratorium.jpg'],
  ['9/11 Memorial and Museum', ['Planning'], '2023/10/9-11-Memorial.jpg'],
  ['CNN Studio Tour', ['Implementation', 'Management', 'Planning'], '2023/10/CNN-tour.jpg'],
  ['California Academy of Sciences', ['Planning'], '2023/10/CA-Academy-of-Sciences.jpg'],
  ['College Football Hall of Fame', ['Management', 'Planning'], '2023/10/College-Football-Hall.jpg'],
  ['The Crayola Experience', ['Implementation', 'Planning', 'Training'], '2023/10/Crayola.jpg'],
  ['Aquarium of the Pacific', ['Implementation', 'Planning'], '2023/10/Aquarium-of-the-Pacific.jpg'],
  ['Mahanakhon Skywalk', ['Management', 'Training'], '2024/03/Mahanakhon.png'],
  ['Hershey’s Chocolate World', ['Advisory', 'Implementation', 'Management', 'Planning', 'Training'], '2023/10/Hersheys.jpg'],
  ['Makkah Royal Clock Tower', ['Implementation', 'Planning'], './logos/makkah-clock-towers-emblem.png'],
]

/* ── Clients & projects (logo wall with Sector / Region / Sort) ─ */
export type RegionId = 'na' | 'eu' | 'ap' | 'mea'
export const REGIONS: { id: RegionId; name: string }[] = [
  { id: 'na', name: 'North & Central America' },
  { id: 'eu', name: 'Europe' },
  { id: 'ap', name: 'Asia Pacific' },
  { id: 'mea', name: 'Middle East & Africa' },
]
// [name, sectors, region, logo]
export const CLIENTS: [string, SectorId[], RegionId, string][] = [
  ['Pro Swell', ['surf'], 'na', './logos/pro-swell.png'],
  ['1984 Louisiana World Exposition', ['expos'], 'na', '2023/10/002.png'],
  ['Expo 2010 Shanghai', ['expos'], 'ap', '2023/10/003.png'],
  ['1988 Winter Olympics, Calgary', ['expos'], 'na', '2023/10/004.png'],
  ['1982 World’s Fair, Knoxville', ['expos'], 'na', '2023/10/005.png'],
  ['Expo ’86 Vancouver', ['expos'], 'na', '2023/10/008.png'],
  ['AmeriFlora ’92, Columbus', ['expos'], 'na', '2023/10/006.png'],
  ['1984 Summer Olympics, Los Angeles', ['expos'], 'na', '2023/10/007.png'],
  ['Expo 2000 Hannover', ['expos'], 'eu', '2023/10/009.png'],
  ['9/11 Memorial & Museum', ['science'], 'na', '2023/10/9-11-Memorial.jpg'],
  ['2012 Summer Olympics, London', ['expos'], 'eu', '2023/10/010.png'],
  ['Expo ’98 Lisbon', ['expos'], 'eu', '2023/10/011.png'],
  ['Expo ’92 Seville', ['expos'], 'eu', '2023/10/012.png'],
  ['Absolut Home', ['brand', 'commercial'], 'eu', '2023/10/Absolut.jpg'],
  ['American Airlines', ['brand'], 'na', '2023/10/American-Airlines.jpg'],
  ['American Girl', ['brand', 'commercial'], 'na', '2023/10/American-Girl.jpg'],
  ['Museum of the American Revolution', ['science'], 'na', '2023/10/American-Revolution.jpg'],
  ['American Museum of Natural History', ['science'], 'na', '2023/10/Amer-Museum-of-Nat-History.jpg'],
  ['Aquarium of the Pacific', ['commercial', 'science'], 'na', '2023/10/Aquarium-of-the-Pacific.jpg'],
  ['Audubon Nature Institute', ['science'], 'na', '2023/10/Audobon-Nature.jpg'],
  ['Bacardi', ['brand', 'commercial'], 'na', '2023/10/Bacardi.jpg'],
  ['Boeing', ['brand'], 'na', '2023/10/Boeing.jpg'],
  ['BBC', ['brand'], 'eu', '2023/10/BBC.jpg'],
  ['California Academy of Sciences', ['science'], 'na', '2023/10/CA-Academy-of-Sciences.jpg'],
  ['Cartoon Network', ['commercial'], 'na', '2023/10/Cartoon-Network.jpg'],
  ['Cirque du Soleil', ['commercial'], 'na', '2023/10/Cirque.jpg'],
  ['CNN Studio Tours', ['brand'], 'na', '2023/10/CNN-tour.jpg'],
  ['World of Coca-Cola', ['brand'], 'na', '2023/10/Coca-Cola.jpg'],
  ['College Football Hall of Fame', ['science'], 'na', '2023/10/College-Football-Hall.jpg'],
  ['Crayola Experience', ['brand', 'commercial'], 'na', '2023/10/Crayola.jpg'],
  ['Danfoss Universe', ['brand'], 'eu', '2023/10/Danfoss.jpg'],
  ['Delaware Children’s Museum', ['science'], 'na', '2023/10/Delaware-Childrens-Museum.jpg'],
  ['Doha Quest', ['commercial'], 'mea', '2023/10/Doha-Oasis.png'],
  ['Qiddiya', ['commercial'], 'mea', '2024/03/Qiddiya-logo.jpg'],
  ['Saudi Entertainment Ventures (SEVEN)', ['commercial'], 'mea', './logos/seven.png'],
  ['The Rig', ['commercial'], 'mea', './logos/the-rig.png'],
  ['Ferrari World Abu Dhabi', ['commercial'], 'mea', '2024/05/200x150-1.jpg'],
  ['Yas Waterworld Abu Dhabi', ['commercial'], 'mea', './profun-symbol-color.svg'],
  ['DreamWorks', ['commercial'], 'na', '2023/10/Dreamworks.jpg'],
  ['Dubai Parks', ['commercial'], 'mea', '2023/10/Dubai-Parks.jpg'],
  ['Everland Resort', ['commercial'], 'ap', '2023/10/Everland.jpg'],
  ['Exploratorium', ['science'], 'na', '2023/10/Exploratorium.jpg'],
  ['Field Museum', ['science'], 'na', '2023/10/Field-Museum.jpg'],
  ['Ford', ['brand'], 'na', '2023/10/Ford.jpg'],
  ['The Franklin Institute', ['science'], 'na', '2023/10/Franklin-Institute.jpg'],
  ['Genting', ['commercial'], 'ap', '2023/10/Genting.jpg'],
  ['Georgia Aquarium', ['science'], 'na', '2023/10/Georgia-Aquarium.jpg'],
  ['Hasbro', ['brand'], 'na', '2023/10/Hasbro.jpg'],
  ['Heineken', ['brand'], 'eu', '2023/10/Heineken.jpg'],
  ['Herschend Family Entertainment', ['commercial'], 'na', '2023/10/Herschend.jpg'],
  ['Hershey’s Chocolate World', ['brand'], 'na', '2023/10/Hersheys.jpg'],
  ['Intrepid Museum', ['science'], 'na', '2023/10/Intrepid.jpg'],
  ['Jameson', ['brand'], 'eu', '2023/10/Jameson.jpg'],
  ['LEGO', ['brand'], 'na', '2023/10/LEGO.jpg'],
  ['Liberty Science Center', ['science'], 'na', '2023/10/Library-Science-Center.jpg'],
  ['KidZania', ['commercial'], 'na', '2023/10/Kidzania.jpg'],
  ['Longwood Gardens', ['science'], 'na', '2023/10/Longwood-Gardens.jpg'],
  ['Metro Goldwyn Mayer', ['commercial'], 'na', '2023/10/MGM.jpg'],
  ['MoMA', ['science'], 'na', '2023/10/MoMA.jpg'],
  ['Mystic Seaport Museum', ['science'], 'na', '2023/10/Mystic-Seaport.jpg'],
  ['Natural History Museum LA', ['science'], 'na', '2023/10/Nat-History-Museum-of-LAC.jpg'],
  ['National Aquarium', ['science'], 'na', '2023/10/National-Aquarium.jpg'],
  ['National Children’s Museum', ['science'], 'na', '2023/10/Natl-Childrens-Museum.jpg'],
  ['NBA', ['brand'], 'na', '2023/10/NBA.jpg'],
  ['Newseum', ['science'], 'na', '2023/10/Newseum.jpg'],
  ['Natural History Museum of Utah', ['science'], 'na', '2023/10/NHMO-Utah.jpg'],
  ['Ocean Park Hong Kong', ['commercial'], 'ap', '2023/10/Ocean-Park-Hong-Kong.jpg'],
  ['Omaha Children’s Museum', ['science'], 'na', '2023/10/Omaha-Childrens-Museum.jpg'],
  ['Paramount', ['commercial'], 'na', '2023/10/Paramount.jpg'],
  ['Pretend City Children’s Museum', ['science'], 'na', '2023/10/Pretend-City.jpg'],
  ['Rock & Roll Hall of Fame', ['science'], 'na', '2023/10/Rock-N-Rol-Hall.jpg'],
  ['SeaWorld', ['commercial'], 'na', '2023/10/Seaworld.jpg'],
  ['SFMOMA', ['science'], 'na', '2023/10/SFMO.jpg'],
  ['Shedd Aquarium', ['science'], 'na', '2023/10/Shedd.jpg'],
  ['Thanksgiving Point', ['science'], 'na', '2023/10/Thanksgiving-Point.jpg'],
  ['The DoSeum', ['science'], 'na', '2023/10/The-Do-Seum.jpg'],
  ['Titanic Belfast', ['science'], 'eu', '2023/10/Titanic-Belfast.jpg'],
  ['uShaka Marine World', ['commercial', 'science'], 'mea', '2023/10/Ushaka.png'],
  ['Warner Bros.', ['brand'], 'na', '2023/10/Warner-Bros.jpg'],
  ['Wet’n’Wild Sydney', ['commercial'], 'ap', '2023/10/Wet-n-Wild.jpg'],
  ['The National WWII Museum', ['science'], 'na', '2023/10/WWII-Museum.jpg'],
  ['HBO', ['brand', 'commercial'], 'na', '2024/01/HBO-logo-1.png'],
  ['Universal', ['commercial'], 'na', '2023/10/Universal-e1555098134622.jpg'],
]

/* Rotating photos behind the Home headline (desktop + lighter phone version). Editable in the dashboard. */
/* Full client list by sector, as in the capabilities deck (shown under the logo wall) */
export const CLIENT_GROUPS: { name: string; color: string; clients: string[] }[] = [
  { name: "Commercial Attractions", color: "#F85707", clients: ["20th Century Fox World Malaysia", "Ain Dubai", "Angry Birds World - Doha", "Baha Mar", "Cartoon Network Water Park – Bali", "Cartoon Network Water Park – Orlando", "Chimelong Forest Kingdom", "Cirque Du Soleil", "City of Irvine, California", "City of Mammoth, California", "City of Miami, Florida", "Desert Falls Water & Adventure Park", "Doha Quest", "Dubai Parks and Resorts", "Electric Playhouse", "Ferrari World Abu Dhabi", "Grand Hyatt Dubai Waterpark", "Hudson Yards", "Katara Hospitality", "Lionsgate", "MahaNakhon Tower Bangkok", "Makkah Royal Clock Tower", "Meow Wolf", "MGM", "Nakheel - Palm Jumeirah", "New Murabba", "Ocean Park Waterpark", "One Vanderbilt", "Paramount Studios", "The Park at OWA", "Qiddiya", "The RIG", "Salwa Resort Qatar", "Saudi Entertainment Ventures (SEVEN)", "Sky Deck Chicago (Willis Tower)", "Sony Pictures", "The STRAT", "Takamol", "Toro Verde Urban Park", "uShaka Marine World", "Warner Bros. Abu Dhabi", "Warner Bros. Studio Tour Hollywood", "Warner Bros. Studio Tour London", "Yas Waterworld Abu Dhabi"] },
  { name: "Brand Centers", color: "#8238EB", clients: ["Absolut Home Experience", "Autostadt", "The Boeing Company", "Crayola Experience", "Diageo", "HASBRO", "Heineken", "Hershey’s Chocolate World", "Johnnie Walker Experience", "Las Vegas Raiders (NFL)", "National Basketball Association (NBA)", "National Football League (NFL)", "World of Coca-Cola"] },
  { name: "Expositions & Events", color: "#3985FD", clients: ["British Columbia Tourism", "1982 World’s Fair, Knoxville", "1984 World’s Fair, New Orleans", "Expo 1986 Vancouver", "Expo 1988 Brisbane", "1992 AmeriFlora, Columbus", "Expo 1992 Seville", "1995 World’s Fair, Vienna/Budapest", "1998 Philippine National Exposition", "Expo 1998 Lisbon", "Expo 2000 Hanover", "Expo 2010 Shanghai", "Expo 2015 Canada", "Expo 2020 Dubai", "Expo 2025 Osaka", "Olympics (Multiple Summer and Winter)"] },
  { name: "Cultural Experiences", color: "#15D2A4", clients: ["Academy of Motion Picture Arts & Sciences", "Alliance for Downtown New York", "American Museum of Natural History", "Aquarium of the Pacific", "Audubon Nature Institute", "Baltimore Zoo", "Bill & Melinda Gates Foundation", "Brookfield Zoo", "Brooklyn Botanic Garden", "Buffalo Bill Museum", "California Academy of Sciences", "Children’s Museum of Los Angeles", "Children’s Museum of Manhattan", "Clinton Presidential Center and Park", "College Football Hall of Fame", "Dallas Holocaust & Human Rights Museum", "Delaware Children’s Museum", "EdVenture", "ExpERIEnce Children’s Museum", "Exploratorium", "Federal Hall National Memorial", "Field Museum", "Ford Foundation", "Franklin D. Roosevelt Visitor Center", "Franklin Institute", "Georgia Aquarium", "Grand Ole Opry", "Guggenheim – Abu Dhabi", "The Henry Ford Museum", "Hershey Museum", "Independence Visitor Center", "Indianapolis Museum of Art", "Intrepid Sea, Air, & Space Museum", "Islamic Civilization Village", "Kennedy Space Center", "Liberty Science Center", "Lights of Liberty", "Long Beach Museum of Art", "Longwood Gardens", "Madison Square Garden", "The Mercer Museum", "MoMA", "Museum of Exploration and Innovation", "Museum of the American Revolution", "Mystic Seaport", "National Aquarium", "National Children’s Museum", "National Civil and Human Rights Museum", "National D-Day Museum/ WWII Museum", "National Museum of the US Army", "National Sept. 11th Memorial & Museum", "National Space Park", "Natural History Museum of L.A. County", "New York Botanical Garden", "Newport Mansions", "Obama Foundation", "Omaha Children’s Museum", "Orange County Marine Institute", "Paisley Park", "Philadelphia Zoo", "Please Touch Museum", "Powerhouse Science Center", "Pretend City", "Radio City Music Hall", "Rock & Roll Hall of Fame and Museum", "Ronald O. Perelman Performing Arts Ctr.", "San Antonio Children’s Museum", "SF MoMA", "The Shed", "Shedd Aquarium", "Smithsonian", "Space Center Houston", "Sports Museum of America", "Texas Rangers Hall of Fame", "Tubman African American Museum", "United Nations (UN) Live", "Whitney Museum of American Art", "Zayed National Museum Abu Dhabi"] },
  { name: "Surf Pools", color: "#FC026F", clients: ["Cactus Surf", "Florida Surf Reserve", "La Vague Grand Paris", "Los Vientos Resort", "Neptune Beach Surf Club", "Pegasus Lodges & Resorts", "PHX Surf", "Shell Point Beach & Surf Club", "South Britannia Surf", "Wave House Rancho Mission Viejo"] },
  { name: "Surf Parks & Resorts", color: "#00AFDC", clients: ["Cactus Surf", "Florida Surf Reserve", "La Vague Grand Paris", "Los Vientos at Macao Beach", "Neptune Beach Surf Club", "Pegasus Lodges & Resorts", "PHX Surf", "Shell Point Beach & Surf Club", "Wave House Rancho Mission Viejo"] },
]

export const HERO_SLIDES: { desktop: string; mobile: string; pos?: string }[] = ['ferrari-world', 'the-edge', 'quest-hero', 'amnh-rose', 'makkah-royal', 'mahanakhon']
  .map(n => ({ desktop: `./projects/${n}-hero.jpg`, mobile: `./projects/${n}-hero-720.jpg` }))

/* Clients shown in the moving logo strip on Home */
export const HOME_CLIENTS: string[] = ['Universal', 'LEGO', 'Warner Bros.', 'Paramount', 'HBO', 'Cartoon Network', 'NBA', 'Ford', 'Metro Goldwyn Mayer', 'Everland Resort', 'Exploratorium', 'Doha Quest', 'World of Coca-Cola', 'American Museum of Natural History', 'Georgia Aquarium', 'Hershey’s Chocolate World']

/* ── Team ─────────────────────────────────────────────────────── */
export type Office = 'KSA' | 'USA' | 'MENA'
export const TEAM: { name: string; role: string; office: Office; photo: string; bio: string }[] = [
  { name: 'Brad Merriman', role: 'Partner', office: 'USA', photo: '2024/03/Brad_Merriman_Headshot-1000x-1000-640x640.png', bio: 'A partner with the firm, Brad has been at ProFun since 1996. In addition to his general company leadership responsibilities, Brad’s focus is on business development and strategy. With a broad background in finance and operations, as well as first-hand experience in theme park mergers and acquisitions, Brad has represented ProFun on six continents and led company efforts in China, UAE, Qatar and the Pacific Rim, on projects ranging from small museums to large, multi-component developments like Yas Island, Resorts World Genting and Doha Oasis. Brad is a frequent speaker at industry events and was a 12-year member and former Chairman of the THEA Awards Nominating Committee.' },
  { name: 'Michael Oswald', role: 'Partner', office: 'KSA', photo: '2026/02/Mike-Oswald-Headshot-1000x1000-1-640x640.png', bio: 'Mike is the head of ProFun’s global attraction management and the Saudi Arabian office, where he oversees the planning, pre-opening and operations of a variety of innovative and record-breaking theme and water park projects. His career with ProFun began in 2008 in Abu Dhabi, where he set up Ferrari World Abu Dhabi as its General Manager. During six years in Abu Dhabi, Mike led Yas Waterworld and Ferrari World to record attendance and revenue, with Yas Waterworld named the World’s #2 Waterpark by the LA Times and the Middle East’s Leading Tourist Attraction in 2013. After returning to the U.S. in 2014, Mike became a Partner and has since spearheaded the planning and opening of numerous groundbreaking projects worldwide, and in 2022 he set up ProFun’s Riyadh office. His passion for theme and water parks dates back to his early career as a lifeguard at Raging Waters Los Angeles in 1991.' },
  { name: 'Salah Elatrash', role: 'Partner', office: 'KSA', photo: '2026/02/Salah_Elatrash_Headshot-1000x1000-1-640x640.png', bio: 'A Partner at ProFun since 2021, Salah’s background spans attraction design, production and development, coupled with expertise in general management, finance and budgeting. Focused on projects in Saudi Arabia, Salah has played a crucial role in overseeing operational design and operations planning for multiple iconic entertainment projects in the Kingdom. As a project sponsor, he supervised the design and construction of entertainment and cultural attractions in the UAE, including The Shindagha Museum and At The Top Burj Khalifa. Beyond ProFun, he contributes to several entertainment and tech companies as a board member.' },
  { name: 'Ray Giang', role: 'Partner', office: 'USA', photo: './team-ray-giang-v5.jpg', bio: 'Since joining ProFun in 2007, Ray has risen to Partner. His strategic vision has been pivotal in the expansion and rollout of projects such as Crayola Experience and Electric Playhouse, alongside other ventures tied to intellectual property, and in shaping long-term growth strategies. He has directed pricing and packaging strategies for numerous clients, delivering substantial revenue gains while balancing brand and access goals. Clients include Space Center Houston, Meow Wolf, Liberty Science Center, Hershey’s Chocolate World, Georgia Aquarium, Philadelphia Zoo and Longwood Gardens.' },
  { name: 'Jim Higashi', role: 'Partner', office: 'USA', photo: './team-jim-higashi-v5.jpg', bio: 'Jim has been with ProFun since 1995 and is a Partner. With a background in Information Systems Management from the University of San Francisco, his expertise spans museums, cultural experiences, brand centers and location-based entertainment. Jim has led operational and business planning for brand centers including World of Coca-Cola, Jameson, Raiders, Johnnie Walker, Warner Bros. Studio Tour The Making of Harry Potter, Absolut, Jeep and CNN, and revenue enhancement, expansion and capacity planning for the Aquarium of the Pacific, Shedd Aquarium, National Aquarium and Seattle Aquarium.' },
  { name: 'Ron Merriman', role: 'Senior Vice President', office: 'USA', photo: '2024/03/Ron_Merriman_Headshot-1000-x-1000-640x640.png', bio: 'Ron has been with ProFun since 2010 and is Senior Vice President of Strategy, having previously led ProFun’s China office as General Manager. He holds an MBA from UC Berkeley’s Haas School of Business and was a Strategy Senior Manager at Accenture. Ron led the team that opened and operated the China Mobile / China Telecom pavilion at Expo 2010 Shanghai, and has delivered strategic and operational planning for Qiddiya, Chimelong Ocean Kingdom, OCT’s Happy Valley parks and Ocean Park Hong Kong, as well as IP projects with Hasbro, the NBA and SONY. He is a founding Asia-Pacific Board Member of the Themed Entertainment Association and a faculty instructor for IAAPA’s Institute for Attraction Managers.' },
  { name: 'Joel Ward', role: 'Senior Vice President', office: 'KSA', photo: '2026/02/Joel_Ward_Headshot-1000x1000-1-640x640.png', bio: 'With over 30 years in attraction and resort development, Joel has brought operations, marketing and strategic planning expertise to ProFun since 2011, overseeing operations planning, development and management for large-scale projects across China, Vietnam, Malaysia and Qatar. Before ProFun, Joel spent 18 years at Universal Studios Hollywood in operations and marketing leadership, then joined DreamWorks Animation to establish and lead its location-based entertainment department.' },
  { name: 'Chris van der Merwe', role: 'Vice President', office: 'KSA', photo: '2026/02/Chris_VanDerMerwe_Headshot-1000x1000-1-640x640.png', bio: 'Joining ProFun in 2018, Chris brings more than two decades in the theme park and hospitality industry, beginning in 1998 on the pre-opening team of Disney’s Animal Kingdom at Walt Disney World. His projects include operational input and business planning for large-scale theme and waterpark projects at Qiddiya.' },
  { name: 'Lester Silverio', role: 'Revenue Director', office: 'KSA', photo: '2026/02/Lester_Silverio_Headshot-1000x1000-1-640x640.png', bio: 'A Director at ProFun since 2023, Lester has provided operational input and business planning for large-scale theme and waterpark projects at Qiddiya, and led operational design for an iconic entertainment project at Rua Al Madinah. He was Director of Operations for Meryal Waterpark in Doha during pre-opening, and contributed to pre-opening planning for F&B, Retail and Operations at Doha QUEST.' },
  { name: 'Peter Stapp', role: 'Operations Director', office: 'USA', photo: '2024/03/Peter-Stapp-Headshot-1-640x640.png', bio: 'A Director at ProFun since 2013, Peter has provided operational input and business planning for large theme and waterpark projects at Qiddiya, led operations planning for Rua Al Madinah, and contributed to a new major theme park in Oklahoma, The RIG and Doha QUEST. He previously served as a General Manager for Qiddiya.' },
  { name: 'John MacDonald', role: 'Vice President', office: 'USA', photo: './team-john-macdonald-v5.jpg', bio: 'With ProFun since 2004, John began his career at Knott’s Berry Farm before working as an independent consultant on projects such as Yamay Resort in Thailand, Pacific Park in Santa Monica and engagements with the U.S. Navy. He provides operational input and business planning for multiple large theme and waterpark projects in Saudi Arabia, from development through pre-opening, training and beyond.' },
  { name: 'Amber Watson', role: 'Vice President', office: 'USA', photo: './team-amber-watson-v5.jpg', bio: 'Amber has been with ProFun since 2018 and brings more than 30 years of business strategy and leadership experience across waterparks, theme parks, surf parks, cultural attractions, family entertainment centers and large-scale events. She began her career at Raging Waters in California in 1994 and served as Director and General Manager of several attractions before joining ProFun. Amber guides attractions from concept and development through opening, operations and expansion, building full business plans and putting best practices in place that control costs and grow revenue. Her portfolio includes Prince’s Paisley Park, NFL Raiders tours at Allegiant Stadium, the Obama Presidential Center, Doha Quest and Mahanakhon Skywalk.' },
  { name: 'Kenny Wagener', role: 'Vice President', office: 'USA', photo: './team-kenny-wagener-v5.jpg', bio: 'Kenny brings over 40 years in the theme park and attractions industry and has been with ProFun since 2003. He advised on the launch of the $450 million Gilder Center expansion at the American Museum of Natural History, served as marketing and operations advisor to Space Center Houston, joined the opening team for Kiewit Luminarium and advised on pricing for the National WWII Museum.' },
  { name: 'Jami Thomas', role: 'Senior Associate', office: 'USA', photo: './team-jami-thomas-v5.jpg', bio: 'Joining in 2015, Jami specializes in data analytics, business and operating plans, financial reports, capacity studies, attendance projections and pricing strategies. Projects include data tracking and projections for the Natural History Museum of Utah and the Field Museum, operating analyses for the Aquarium of the Pacific’s expansion, and planning for the Johnnie Walker Princes Street Experience and Jameson Bow St. Distillery.' },
  { name: 'Joey Secard', role: 'Associate', office: 'USA', photo: './team-joey-secard-v5.jpg', bio: 'Joey joined ProFun in 2022, bringing a foundation in financial management and business analytics across pricing, operational planning, financial modeling and capacity studies. He delivered the operating and business plan for Pretend City Children’s Museum’s relocation and built a real-time Power BI dashboard for the Natural History Museum of Utah.' },
  { name: 'Allie Friedman', role: 'Associate', office: 'USA', photo: './team-allie-friedman-v5.jpg', bio: 'Allie joined ProFun as an Associate in 2023, bringing experience in business planning and operations from several General Management roles. At ProFun she has supported internal projects, including the ProFun rebrand.' },
  { name: 'Samir Bubic', role: 'Director', office: 'MENA', photo: '2026/02/Samir_Bubic_Headshot-1000x1000-1-640x640.png', bio: 'Samir has extensive experience in the waterpark and entertainment sector. He served as Pre-opening Director of Guest Services for Meryal Waterpark in Doha and Commercial Manager for Saraya Aqaba Waterpark, and contributed to the openings of Yas Waterworld and Ferrari World Abu Dhabi, with management roles at Miral Experiences and Jumeirah Group.' },
  { name: 'Steven Fulton', role: 'Director of Attraction Operations Advisory', office: 'KSA', photo: './team-steven-fulton-v5.jpg', bio: 'Steven brings over a decade of international attraction and theme park operations, with senior roles at Snow Abu Dhabi, Ferrari World Abu Dhabi and Global Village Dubai, including the launch of Snow Abu Dhabi. A Glasgow University graduate in Leisure Management, he combines operational excellence with strategic planning and team leadership.' },
  { name: 'Alistair Rawlings', role: 'Director of Attraction Operations Advisory', office: 'KSA', photo: './team-alistair-rawlings-v5.jpg', bio: 'Alistair brings over 15 years in theme park and attraction operations, with senior roles at Miral Experiences, Majid Al Futtaim Entertainment, Merlin Entertainments and The Escapade Group. He has delivered launches including Warner Bros. World Abu Dhabi, Ferrari World Abu Dhabi and Magic Planet. He is PMP-certified with Lean Six Sigma credentials.' },
  { name: 'Ludwig Louw', role: 'Director of Learning and Development', office: 'KSA', photo: '2026/02/Ludwig-Louw-640x640.png', bio: 'Ludwig is a strategic operations and learning leader with experience across aviation, hospitality, healthcare and retail, including Co-Founder of a CX consultancy and Manager of International Lounges at Etihad Airways. He has designed national customer experience strategies and embedded leadership and service excellence programs across diverse sectors.' },
  { name: 'Abdulelah Khoshaim', role: 'Associate', office: 'KSA', photo: './team-abdulelah-khoshaim-v5.jpg', bio: 'Abdulelah brings experience in event operations and hospitality, supporting major international events including Formula 1 and the FIFA Club World Cup across guest services, wayfinding and VIP operations.' },
  { name: 'John Hawkins', role: 'Technical Specialist', office: 'KSA', photo: './team-john-hawkins-v5.jpg', bio: 'John holds a BEng (Hons) from the University of Sunderland and brings extensive experience in ride installation, maintenance and project delivery, previously as a Project Engineer at Interlink LG.' },
  { name: 'Raju Lama', role: 'Delivery Excellence Manager', office: 'KSA', photo: '2026/02/Raju_Lama_Headshot-1000x1000-1-640x640.png', bio: 'Raju joined ProFun in 2024 with over a decade in the theme park industry, starting on the pre-opening team at Ferrari World Abu Dhabi and later as Business Performance Manager across Ferrari World, Yas Waterworld, Warner Bros. World Abu Dhabi, CLYMB and Qasr Al Watan.' },
  { name: 'Jhumur Jha', role: 'QHSE Senior Associate', office: 'KSA', photo: '2026/02/Jhumur_Jha_Headshot-1000x1000-1-640x640.png', bio: 'Jhumur is a safety, security and sustainability specialist with a Master’s in Microbiology. Before joining ProFun in 2024, she held safety and security leadership roles at The Suryaa New Delhi, Rixos Qetaifan Island North and Hilton Salwa Beach Resort & Villas. Her work includes establishing HSE, security, medical and food safety systems on the pre-opening team at Meryal Waterpark, supporting the opening of Desert Falls Water & Adventure Park, and coordinating security for the G20 Summit 2023 at The Suryaa New Delhi.' },
  { name: 'Burhan Hanif', role: 'Finance Director', office: 'KSA', photo: '2026/02/Burhan_Hanif_Headshot-1000x1000-1-640x640.png', bio: 'Burhan is a Chartered Accountant with over a decade of international experience in financial leadership, with senior roles at Canon Saudi Arabia, Alstom Transport, Samsung C&T and Ernst & Young.' },
  { name: 'Ibtisam Alotaibi', role: 'Senior Finance Associate', office: 'KSA', photo: '2026/02/Ibtisam_Alotaibi_Headshot-1000x1000-1-640x640.png', bio: 'Ibtisam holds a BBA in Finance from Shaqra University and supports accurate financial reporting, reconciliation and internal controls across ProFun.' },
  { name: 'Joann Reyes', role: 'Office Manager', office: 'KSA', photo: '2026/02/Joann_Reyes_Headshot-1000x1000-1-640x640.png', bio: 'Joann is a skilled Document Controller with experience across Saad Al Kaabi Steel and Aluminum, Boom Construction and Hyundai Engineering & Construction.' },
  { name: 'Robert Baldwin', role: 'Vice President', office: 'USA', photo: './team-robert-baldwin-v5.jpg', bio: 'Bob spent 30 years at The Walt Disney Company in marketing, sales and operations, including two decades leading Disney’s direct marketing programs and international teams for the openings of Tokyo Disneyland and Disneyland Paris. At ProFun since 2000, he audits clients’ marketing, sales and ticketing and recommends improvements.' },
]

/* ── Offices ──────────────────────────────────────────────────── */
export const OFFICES: { name: string; lines: string[]; phone: string; email: string }[] = [
  { name: 'Corporate Headquarters', lines: ['210 W Main St #201', 'Tustin, CA 92780', 'United States'], phone: '+1 714 832 1201', email: 'info@profun.com' },
  { name: 'Kingdom of Saudi Arabia', lines: ['RRMA4936, 4936 Anas Ibn Malik', '7336 Al Malqa Dist.', 'Riyadh 13525, Saudi Arabia'], phone: '+966 50 061 1174', email: 'info@profun.sa' },
]

/* ── Affiliations ─────────────────────────────────────────────── */
export const AFFILIATIONS = [
  { name: 'IAAPA', logo: './partner-iaapa-v2.png', color: '#3985FD' },
  { name: 'Themed Entertainment Association', logo: './partner-tea-v2.png', color: '#8238EB', big: true },
  { name: 'World Waterpark Association', logo: './partner-wwa-hd.png', color: '#F85707', big: true },
  { name: 'American Alliance of Museums', logo: './partner-aam-v2.png', color: '#000050' },
  { name: 'AIMS International', logo: pf('2024/05/3.png'), color: '#15D2A4', big: true },
  { name: 'Ellis & Associates', logo: './partner-ellis.png', color: '#00AFDC', big: true },
]

/* ── Key numbers ─────────────────────────────────────────────── */
export const STATS: { numeric: number; suffix: string; label: string; color: string; ink: string }[] = [
  { numeric: 45, suffix: '+', label: 'Years in Business, Since 1980', color: '#3985FD', ink: '#2F6FE0' },
  { numeric: 500, suffix: '+', label: 'Clients & Projects on Every Continent', color: '#15D2A4', ink: '#0E9F7C' },
  { numeric: 50, suffix: '+', label: 'Countries Served Worldwide', color: '#99CA32', ink: '#7DA621' },
  { numeric: 17, suffix: '', label: 'World Expos & Olympiads', color: '#FC026F', ink: '#E0025F' },
  { numeric: 10, suffix: 'K+', label: 'Professionals Trained', color: '#8238EB', ink: '#6B2AC9' },
]

export const ACADEMY_URL = '/academy/'
