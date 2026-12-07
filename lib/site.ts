// Saari business details ek jagah. Kisi bhi text ko yahin se badlein.
export const SITE = {
  name: "Officers Defence Academy",
  city: "Rohtak",
  tagline: ["Discipline", "Dedication", "Destination"],
  phones: [
    { label: "Director", number: "9317800931" },
    { label: "Co-Director", number: "9996585155" },
  ],
  whatsapp: "919317800931", // country code 91 + number (bina + ke)
  email: "officersacademy.rohtak@gmail.com",
  address:
    "Jakhar Complex, Second Floor, Silver Bell School, Model Town, Near Power House, Rohtak - 124001",
  mapQuery: "Jakhar Complex Silver Bell School Model Town Rohtak",
  leadership: [
    { role: "Director", name: "Surender Sharma" },
    { role: "Co-Director", name: "Shubham Atri" },
  ],
  courses: [
    "HSSC",
    "CET",
    "RPF",
    "Railway",
    "Army",
    "Navy",
    "Air Force",
    "SSC GD",
    "SSC Clerk",
    "All Types of Police",
  ],
  facilities: [
    { key: "coaching", title: "Expert Coaching", desc: "Experienced faculty ke saath structured classes." },
    { key: "target", title: "Target Focused Training", desc: "Har exam ke syllabus par seedha focus." },
    { key: "hostel", title: "AC / Non-AC Hostel", desc: "Bahar se aane walon ke liye safe rehne ki suvidha." },
    { key: "mock", title: "Mock Test & Guidance", desc: "Regular mock tests aur performance review." },
    { key: "mentorship", title: "Personal Mentorship", desc: "Har student par individual dhyan." },
    { key: "written", title: "Written Test Preparation", desc: "Written exam ke liye practice aur strategy." },
  ],
} as const;
