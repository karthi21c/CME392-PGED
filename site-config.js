/* CME392 site settings. EACH NEW COHORT: edit only this file and schedule.js (see README.md). */
window.SITE = {
  course: "CME392", title: "Power Generation Equipment Design",
  siteUrl: "https://karthi21c.github.io/CME392-PGED/",
  cohort: "2026–27", startDate: "2026-12-21",
  updated: "17 Dec 2026",
  units: [
    {n:1, r:"I",   name:"Introduction",                       ta:"அறிமுகம்",                  c:"#c43d52", t:"#fbe9ec", ready:true},
    {n:2, r:"II",  name:"Combustion System",                  ta:"எரிப்பு அமைப்பு",           c:"#2f7d46", t:"#e6f3ea", ready:true},
    {n:3, r:"III", name:"Steam Power Plant",                  ta:"நீராவி மின் நிலையம்",        c:"#6a4c93", t:"#efe9f6", ready:true},
    {n:4, r:"IV",  name:"Nuclear Power Plant",                ta:"அணு மின் நிலையம்",          c:"#14877c", t:"#e0f3f1", ready:true},
    {n:5, r:"V",   name:"Techno Economics of Power Plant",    ta:"மின் நிலையப் பொருளாதாரம்",   c:"#c98512", t:"#fbf0da", ready:true}
  ],
  readyDates: {2:"20 Jan 2027", 3:"8 Feb 2027", 4:"22 Feb 2027", 5:"10 Mar 2027"},
  analytics: { endpoint: "https://script.google.com/macros/s/AKfycbw_OMhXvx9yhg6yen8RDPN3qnJNngQkO5G2mbpFRtsv5VrSr5P80RYtByci-qqC37Se/exec" /* Apps Script web app URL; leave blank until the Sheet is set up */, showCounter:false },
  leaderboard: { optIn:true, top:10 },
  ask: { faculty:false }  /* Ask the class: true shows the "Ask my faculty" button (needs Ask.gs pasted and the web app redeployed) */
};
