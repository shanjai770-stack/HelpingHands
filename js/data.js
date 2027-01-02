
// HelpingHands - Volunteer Drive Data

const drives = [
  // 1. Education
  {
    id: "D001",
    title: "Teaching for Everyone",
    cause: "Education",
    date: "2027-01-15",
    location: "Coimbatore",
    minAge: 18,
    skills: ["Teaching", "Communication"],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    description: "Help school students improve their basic learning skills.",
    bring: ["Notebook", "Pen", "Water bottle"],
    shifts: [
      { id: "S001", start: "09:00", end: "12:00", capacity: 20, volunteers: [] },
      { id: "S002", start: "14:00", end: "17:00", capacity: 15, volunteers: [] }
    ]
  },
  {
    id: "D002",
    title: "Digital Literacy Camp",
    cause: "Education",
    date: "2027-01-20",
    location: "Chennai",
    minAge: 18,
    skills: ["Technical", "Teaching"],
    image: "https://th.bing.com/th/id/OIP.SNLMv3227sjiqGxbEVWFaQHaFE?w=235&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Teach basic computer and internet skills to students.",
    bring: ["Laptop", "Notebook"],
    shifts: [
      { id: "S003", start: "09:00", end: "12:00", capacity: 15, volunteers: [] }
    ]
  },
  {
    id: "D003",
    title: "Community Library Support",
    cause: "Education",
    date: "2027-02-05",
    location: "Coimbatore",
    minAge: 18,
    skills: ["Management", "Communication"],
    image: "https://wellington.govt.nz/-/media/your-council/careers/images/johnsonville-library-inside-waitohi-hub.jpg?mw=540://images.unsplash.com/photo-1509062522246-3755977927d7",
    description: "Help organise books and support library activities.",
    bring: ["Notebook", "ID card"],
    shifts: [
      { id: "S004", start: "10:00", end: "13:00", capacity: 12, volunteers: [] },
      { id: "S005", start: "14:00", end: "17:00", capacity: 12, volunteers: [] }
    ]
  },

  // 2. Environment
  {
    id: "D004",
    title: "Tree Plantation Drive",
    cause: "Environment",
    date: "2027-01-18",
    location: "Coimbatore",
    minAge: 18,
    skills: ["Management", "Communication"],
    image: "https://th.bing.com/th/id/OIP.6tE1tfkKsPUicSF865U21wHaE8?w=272&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    description: "Plant trees and encourage a greener environment.",
    bring: ["Gloves", "Water bottle", "Cap"],
    shifts: [
      { id: "S006", start: "07:00", end: "10:00", capacity: 25, volunteers: [] },
      { id: "S007", start: "10:30", end: "13:30", capacity: 20, volunteers: [] }
    ]
  },
  {
    id: "D005",
    title: "Beach Clean-up",
    cause: "Environment",
    date: "2027-01-25",
    location: "Chennai",
    minAge: 18,
    skills: ["Management"],
    image: "https://th.bing.com/th/id/OIP.7Z9r92wcY_6VCxDHfYoicAHaDt?w=289&h=174&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    description: "Help remove waste and keep the beach clean.",
    bring: ["Gloves", "Reusable water bottle"],
    shifts: [
      { id: "S008", start: "07:00", end: "10:00", capacity: 30, volunteers: [] }
    ]
  },
  {
    id: "D006",
    title: "Campus Green Project",
    cause: "Environment",
    date: "2027-02-10",
    location: "Tiruppur",
    minAge: 18,
    skills: ["Management", "Communication"],
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    description: "Support environmental activities in a local campus.",
    bring: ["Gloves", "Notebook"],
    shifts: [
      { id: "S009", start: "09:00", end: "12:00", capacity: 18, volunteers: [] },
      { id: "S010", start: "13:00", end: "16:00", capacity: 18, volunteers: [] }
    ]
  },

  // 3. Health
  {
    id: "D007",
    title: "Community Health Awareness",
    cause: "Health",
    date: "2027-01-22",
    location: "Chennai",
    minAge: 18,
    skills: ["Communication", "Management"],
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528",
    description: "Support a community health awareness programme.",
    bring: ["Notebook", "Pen", "ID card"],
    shifts: [
      { id: "S011", start: "09:00", end: "12:00", capacity: 20, volunteers: [] }
    ]
  },
  {
    id: "D008",
    title: "Blood Donation Camp Support",
    cause: "Health",
    date: "2027-02-02",
    location: "Coimbatore",
    minAge: 18,
    skills: ["Communication", "Management"],
    image: "https://th.bing.com/th/id/OIP.GvD54o5qd-SpNwRMrkWOLQHaE8?w=285&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Assist with registration and visitor guidance.",
    bring: ["ID card", "Notebook"],
    shifts: [
      { id: "S012", start: "08:00", end: "11:00", capacity: 15, volunteers: [] },
      { id: "S013", start: "11:30", end: "14:30", capacity: 15, volunteers: [] }
    ]
  },
  {
    id: "D009",
    title: "Senior Citizen Wellness Support",
    cause: "Health",
    date: "2027-02-15",
    location: "Salem",
    minAge: 18,
    skills: ["Communication", "Management"],
    image: "https://th.bing.com/th/id/OIP.Kvt04-QpyvhThMspkRGVHwAAAA?w=262&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Spend time with senior citizens and assist with activities.",
    bring: ["Notebook", "Water bottle"],
    shifts: [
      { id: "S014", start: "09:00", end: "12:00", capacity: 10, volunteers: [] }
    ]
  },

  // 4. Animal Welfare
  {
    id: "D010",
    title: "Animal Shelter Assistance",
    cause: "Animal Welfare",
    date: "2027-01-28",
    location: "Coimbatore",
    minAge: 18,
    skills: ["Management", "Communication"],
    image: "https://th.bing.com/th/id/OIP.nwQrFWt0bNRwsXXcjxWiLQHaE5?w=271&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Help with basic activities at an animal shelter.",
    bring: ["Comfortable clothes", "Water bottle"],
    shifts: [
      { id: "S015", start: "09:00", end: "12:00", capacity: 12, volunteers: [] },
      { id: "S016", start: "13:00", end: "16:00", capacity: 12, volunteers: [] }
    ]
  },
  {
    id: "D011",
    title: "Pet Care Awareness",
    cause: "Animal Welfare",
    date: "2027-02-08",
    location: "Chennai",
    minAge: 18,
    skills: ["Communication"],
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e",
    description: "Help spread awareness about responsible pet care.",
    bring: ["Notebook", "Pen"],
    shifts: [
      { id: "S017", start: "10:00", end: "13:00", capacity: 15, volunteers: [] }
    ]
  },
  {
    id: "D012",
    title: "Animal Shelter Clean-up",
    cause: "Animal Welfare",
    date: "2027-02-20",
    location: "Erode",
    minAge: 18,
    skills: ["Management"],
    image: "https://th.bing.com/th/id/OIP.ZuDoKr8WWlPIkWeY_vll4gHaE8?w=298&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Assist with cleaning and organising shelter spaces.",
    bring: ["Gloves", "Comfortable clothes"],
    shifts: [
      { id: "S018", start: "08:00", end: "11:00", capacity: 10, volunteers: [] },
      { id: "S019", start: "12:00", end: "15:00", capacity: 10, volunteers: [] }
    ]
  },

  // 5. Community Service
  {
    id: "D013",
    title: "Food Distribution Drive",
    cause: "Community Service",
    date: "2027-01-30",
    location: "Coimbatore",
    minAge: 18,
    skills: ["Management", "Communication"],
    image: "https://th.bing.com/th/id/OIP.NqYVDZmnBx_eMPox-WvOTQHaE8?w=253&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Help organise and distribute food to the community.",
    bring: ["Gloves", "Water bottle"],
    shifts: [
      { id: "S020", start: "09:00", end: "12:00", capacity: 25, volunteers: [] }
    ]
  },
  {
    id: "D014",
    title: "Community Support Programme",
    cause: "Community Service",
    date: "2027-02-12",
    location: "Chennai",
    minAge: 18,
    skills: ["Communication", "Management"],
    image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8",
    description: "Support local community activities and coordination.",
    bring: ["Notebook", "ID card"],
    shifts: [
      { id: "S021", start: "09:00", end: "12:00", capacity: 20, volunteers: [] },
      { id: "S022", start: "13:00", end: "16:00", capacity: 20, volunteers: [] }
    ]
  },
  {
    id: "D015",
    title: "Public Space Clean-up",
    cause: "Community Service",
    date: "2027-02-25",
    location: "Tiruppur",
    minAge: 18,
    skills: ["Management"],
    image: "https://th.bing.com/th/id/OIP.JVNUlROWtBEin0VdZLh0_wHaEO?w=287&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Work together to keep shared public spaces clean.",
    bring: ["Gloves", "Reusable water bottle"],
    shifts: [
      { id: "S023", start: "07:00", end: "10:00", capacity: 20, volunteers: [] }
    ]
  }
];
