/* Key answers, Unit V (sessions 49 to 58). Written to the Unit V schedule topics, the question bank and the three Anna University papers. Session 58 content is Supporting. Thanglish lines are new and wait for faculty review. */
window.KA5=[
 {
  "n": 49,
  "topic": "Economics of power generation; load curve and load duration curve",
  "two": [
   {
    "q": "Define load curve and state two uses.",
    "a": "A load curve is a graph of the load (kW or MW) against time, for a day or a year. Uses: it shows the peak, average and minimum load; the area under it is the energy supplied; it helps to choose the number and size of generating units.",
    "ta": "Load curve = நேரத்துக்கு எதிரான load graph; area = energy."
   },
   {
    "q": "How does a load duration curve differ from a load curve?",
    "a": "A load duration curve arranges the same loads in descending order against the number of hours they last. The area under it equals the area under the load curve (the same energy), but the time of day is lost.",
    "ta": "LDC: loads பெரியதிலிருந்து சிறியதாக; area அதே; நேரம் தெரியாது."
   }
  ],
  "bs": [
   {
    "q": "A station carries 20 MW for 6 h, 40 MW for 6 h, 60 MW for 6 h and 30 MW for 6 h in a day. Draw the load curve and the load duration curve and find the energy supplied, the average load and the load factor.",
    "diagram": "Load curve: four steps against 24 h (20, 40, 60, 30 MW). Load duration curve: 60 MW for 6 h, 40 MW to 12 h, 30 MW to 18 h, 20 MW to 24 h. Mark the peak and draw the average load line at 37.5 MW. Both areas are 900 MWh.",
    "parts": [
     {
      "h": "Introduction",
      "m": 2,
      "pts": [
       "Load curve: load against time. Load duration curve: the same loads arranged in descending order against hours."
      ]
     },
     {
      "h": "Diagrams",
      "m": 4,
      "pts": [
       "Draw the load curve as four steps on a 24 h axis.",
       "Draw the load duration curve as a falling staircase and show that the two areas are equal."
      ]
     },
     {
      "h": "Calculation",
      "m": 6,
      "pts": [
       "Energy = 6 × (20 + 40 + 60 + 30) = 900 MWh.",
       "Average load = 900 / 24 = 37.5 MW.",
       "Load factor = average / peak = 37.5 / 60 = 0.625."
      ]
     },
     {
      "h": "Interpretation",
      "m": 1,
      "pts": [
       "A load factor of 0.625 means the plant is used at 62.5 % of its peak, on average."
      ]
     }
    ],
    "close": "The load duration curve keeps the energy but hides the time of day.",
    "key": [
     "Defined both curves",
     "Drew both curves with equal areas",
     "Energy 900 MWh",
     "Average load 37.5 MW",
     "Load factor 0.625"
    ],
    "ta": "Load curve-ல் time இருக்கும்; LDC-ல் loads வரிசைப்படுத்தப்படும். Energy 900 MWh, LF = 0.625."
   }
  ]
 },
 {
  "n": 50,
  "topic": "Load curve terms: demand, load, diversity, capacity and plant use factors",
  "two": [
   {
    "q": "Define demand factor and diversity factor.",
    "a": "Demand factor = maximum demand ÷ connected load, and is at most 1. Diversity factor = sum of the individual maximum demands ÷ maximum demand of the whole system, and is at least 1.",
    "ta": "Demand factor ≤ 1; diversity factor ≥ 1."
   },
   {
    "q": "Distinguish capacity factor and plant use factor.",
    "a": "Capacity factor = actual energy ÷ (capacity × total hours in the period). Plant use factor = actual energy ÷ (capacity × hours the plant was in operation). The plant use factor is the larger whenever the plant was idle for some hours. Some books call the plant use factor the utility factor.",
    "ta": "Capacity factor: மொத்த நேரம்; plant use factor: இயங்கிய நேரம் மட்டும்."
   }
  ],
  "bs": [
   {
    "q": "Define load factor, demand factor, diversity factor, plant capacity factor, plant use factor and utilisation factor. State the importance of each.",
    "diagram": "Draw a daily load curve and mark the peak load, the average load and the connected load line.",
    "parts": [
     {
      "h": "Definitions",
      "m": 6,
      "pts": [
       "Load factor = average load ÷ peak load.",
       "Demand factor = maximum demand ÷ connected load.",
       "Diversity factor = sum of individual maximum demands ÷ system maximum demand.",
       "Plant capacity factor = actual energy ÷ (capacity × time).",
       "Plant use factor = actual energy ÷ (capacity × hours of operation).",
       "Utilisation factor = maximum demand ÷ rated capacity."
      ]
     },
     {
      "h": "Diagram",
      "m": 3,
      "pts": [
       "Load curve with peak, average and connected load marked."
      ]
     },
     {
      "h": "Importance",
      "m": 4,
      "pts": [
       "A high load factor lowers the cost per kWh because the fixed cost is spread over more units.",
       "A diversity factor above 1 means the plant capacity needed is less than the sum of the individual peaks.",
       "Capacity and plant use factors show how well the plant is used; the utilisation factor shows how much of the capacity is needed at peak."
      ]
     }
    ],
    "close": "These factors link the load to the cost of generating electricity.",
    "key": [
     "Six definitions",
     "Peak and average on a diagram",
     "Why a high load factor is good",
     "Why diversity matters"
    ],
    "ta": "Load factor = avg/peak; demand factor = MD/connected; diversity ≥ 1."
   },
{
 "q": "A 30 MW station has a maximum annual demand of 25 MW and supplies loads with maximum demands of 10, 8.5, 5 and 4.5 MW. The annual load factor is 45 %. Find the average load, the energy supplied per year, the diversity factor and the demand factor. (Asked in Apr/May 2024 and Nov/Dec 2026.)",
 "diagram": "Draw (conceptual) a small block: four loads (10, 8.5, 5, 4.5 MW) feeding the station bus, with the station maximum demand 25 MW marked.",
 "parts": [
  {
   "h": "Average load",
   "m": 3,
   "pts": [
    "Load factor = average load / maximum demand, so average load = 0.45 × 25 = 11.25 MW."
   ]
  },
  {
   "h": "Energy per year",
   "m": 4,
   "pts": [
    "Energy = average load × hours = 11.25 × 8760 = 98 550 MWh (98.55 million kWh)."
   ]
  },
  {
   "h": "Diversity factor",
   "m": 3,
   "pts": [
    "Diversity factor = sum of the individual maximum demands / station maximum demand = (10 + 8.5 + 5 + 4.5) / 25 = 28 / 25 = 1.12."
   ]
  },
  {
   "h": "Demand factor",
   "m": 3,
   "pts": [
    "Demand factor = maximum demand / connected load. The connected load is not given; taking it as the sum of the four loads (28 MW), the demand factor = 25 / 28 = 0.893.",
    "If the station capacity is used as the base, 25 / 30 = 0.833, but that is the ratio of the maximum demand to the installed capacity, not the demand factor. State the base you use."
   ]
  }
 ],
 "close": "State the assumption for the connected load.",
 "key": [
  "Average load from the load factor",
  "Energy with units",
  "Diversity factor above 1",
  "Demand factor with the base stated"
 ],
 "ta": "Average load = LF × maximum demand; diversity factor = 28 / 25 = 1.12; demand factor-க்கு base சொல்லணும்."
}
  ]
 },
 {
  "n": 51,
  "topic": "Fixed and operating costs; depreciation",
  "two": [
   {
    "q": "Name four fixed costs and four operating costs of a power plant.",
    "a": "Fixed: interest on capital, depreciation, taxes, insurance. Operating: fuel, water, lubricating oil, repairs and maintenance in proportion to output. (Staff pay is grouped as fixed in some books and as operating in others; state the grouping you follow.)",
    "ta": "Fixed: output-ஐ சார்ந்ததல்ல; operating: output-உடன் ஏறும்."
   },
   {
    "q": "Why is depreciation charged?",
    "a": "The plant loses value through wear, age and obsolescence. The depreciation charge recovers the cost less the scrap value over the plant life, so the money is ready to replace it.",
    "ta": "Plant மதிப்பு குறையும்; அதை ஆயுளில் திரும்ப பெற depreciation."
   },
{
 "q": "Define the payback period and the return on investment. (Supporting; asked in Apr/May 2026.)",
 "a": "Payback period is the time in which the net yearly gain repays the first cost: payback = investment ÷ net yearly gain. Return on investment = net yearly gain ÷ investment × 100 %. A shorter payback and a higher return are better.",
 "ta": "முதலீட்டை திரும்ப பெற ஆகும் ஆண்டுகள் = முதலீடு ÷ ஆண்டு net லாபம்."
}
  ],
  "bs": [
   {
    "q": "Explain the methods of finding depreciation. A plant costs Rs 25 crore, has a scrap value of Rs 1 crore and a life of 30 years. Find the yearly charge by the straight-line method and the sinking-fund deposit at 6 % interest, and the rate for the diminishing-value method.",
    "diagram": "Draw two graphs against years: the yearly charge (flat for straight line, falling for diminishing value) and the plant book value (a straight line falling and a curve falling).",
    "parts": [
     {
      "h": "Introduction",
      "m": 1,
      "pts": [
       "Depreciation is the yearly charge that recovers the plant's value over its life."
      ]
     },
     {
      "h": "Straight line",
      "m": 3,
      "pts": [
       "Charge = (P − S) / n = (25 − 1) crore / 30 = Rs 80 lakh a year."
      ]
     },
     {
      "h": "Sinking fund",
      "m": 3,
      "pts": [
       "A = (P − S) r / ((1 + r)ⁿ − 1) = 24 crore × 0.06 / (1.06³⁰ − 1) = about Rs 30.4 lakh a year (Rs 30,35,739)."
      ]
     },
     {
      "h": "Diminishing value",
      "m": 4,
      "pts": [
       "Charge each year = k × book value, with k = 1 − (S / P)^(1/n) = 1 − (1/25)^(1/30) = 0.1017, about 10.17 %.",
       "Year 1 charge = 0.1017 × 25 crore = about Rs 254 lakh; later charges fall."
      ]
     },
     {
      "h": "Comparison",
      "m": 2,
      "pts": [
       "Straight line is the simplest and equal each year; the sinking fund needs the least yearly deposit because it earns interest; diminishing value charges most in the early years."
      ]
     }
    ],
    "close": "Every method recovers P − S over n years; they differ in how the charge is spread.",
    "key": [
     "Three methods named",
     "Straight line Rs 80 lakh",
     "Sinking fund about Rs 30.4 lakh",
     "k about 10.17 %",
     "Comparison of the methods"
    ],
    "ta": "SL = (P−S)/n; sinking fund-ல் வட்டி சேரும்; diminishing value-ல் முதல் ஆண்டு அதிகம்."
   }
  ]
 },
 {
  "n": 52,
  "topic": "Cost per unit generated; effect of load factor",
  "two": [
   {
    "q": "Write the expression for the cost of generation per kWh.",
    "a": "Cost per kWh = (annual fixed cost + annual operating cost) ÷ annual energy generated in kWh.",
    "ta": "Cost per kWh = (fixed + operating) ÷ energy."
   },
   {
    "q": "How does the load factor affect the cost per kWh?",
    "a": "Annual energy = capacity × load factor × 8760 h. A higher load factor gives more kWh to share the fixed cost, so the fixed cost per kWh falls; the operating cost per kWh stays about the same.",
    "ta": "Load factor ஏறினால் fixed cost per kWh குறையும்."
   }
  ],
  "bs": [
   {
    "q": "A 100 MW plant at a load factor of 0.6 has a fixed cost of Rs 120 crore a year and an operating cost of Rs 3.20 per kWh. Find the cost per kWh. Find it again if the load factor rises to 0.8, and comment.",
    "diagram": "Plot cost per kWh against load factor: a falling curve that flattens toward the operating cost.",
    "parts": [
     {
      "h": "Introduction",
      "m": 1,
      "pts": [
       "Cost per kWh = fixed cost per kWh + operating cost per kWh."
      ]
     },
     {
      "h": "Data and relation",
      "m": 3,
      "pts": [
       "Annual energy = capacity × load factor × 8760 = 100,000 kW × LF × 8760.",
       "Fixed cost per kWh = annual fixed cost ÷ annual energy."
      ]
     },
     {
      "h": "Load factor 0.6",
      "m": 4,
      "pts": [
       "Energy = 100,000 × 0.6 × 8760 = 525.6 million kWh.",
       "Fixed per kWh = 120 crore ÷ 525.6 million = Rs 2.28.",
       "Total = 2.28 + 3.20 = Rs 5.48 per kWh."
      ]
     },
     {
      "h": "Load factor 0.8",
      "m": 3,
      "pts": [
       "Energy = 700.8 million kWh; fixed per kWh = Rs 1.71.",
       "Total = 1.71 + 3.20 = Rs 4.91 per kWh."
      ]
     },
     {
      "h": "Comment",
      "m": 2,
      "pts": [
       "A higher load factor spreads the fixed cost over more units, so the cost per kWh falls by about Rs 0.57."
      ]
     }
    ],
    "close": "Running the plant harder makes each unit cheaper.",
    "key": [
     "Energy at LF 0.6 = 525.6 million kWh",
     "Rs 5.48",
     "Rs 4.91",
     "Comment on load factor"
    ],
    "ta": "Load factor ஏறினால் cost per kWh குறையும்: Rs 5.48 → Rs 4.91."
   }
  ]
 },
 {
  "n": 53,
  "topic": "Tariff methods: flat, straight meter, block, two-part and three-part",
  "two": [
   {
    "q": "Write the general tariff equation and name its terms.",
    "a": "Z = a x + b y + c, where Z is the charge, x the maximum demand (kW), y the energy (kWh), a the rate per kW, b the rate per kWh and c a fixed charge.",
    "ta": "Z = a x + b y + c."
   },
   {
    "q": "What is a block-rate tariff?",
    "a": "The energy is charged in blocks, each at its own rate: Z = b₁y₁ + b₂y₂ + …, usually with a lower rate for each later block.",
    "ta": "Block rate: block-க்கு block வேறு rate."
   }
  ],
  "bs": [
   {
    "q": "Explain with graphs and equations the flat demand, straight meter, block-rate, two-part and three-part tariffs.",
    "diagram": "Draw five small graphs of the bill Z against the energy y: a horizontal line at height a x (flat demand); a straight line through the origin of slope b (straight meter); a line whose slope falls at each block limit (block rate); a straight line with intercept a x and slope b (two-part); a straight line with intercept a x + c and slope b (three-part).",
    "parts": [
     {
      "h": "General form",
      "m": 2,
      "pts": [
       "Z = a x + b y + c; each tariff keeps some of these terms."
      ]
     },
     {
      "h": "Flat, straight and block",
      "m": 4,
      "pts": [
       "Flat demand: Z = a x; the bill does not depend on the energy.",
       "Straight meter: Z = b y; a line through the origin with slope b.",
       "Block rate: Z = b₁y₁ + b₂y₂ + …; slope falls from block to block."
      ]
     },
     {
      "h": "Two-part and three-part",
      "m": 4,
      "pts": [
       "Two-part (Hopkinson): Z = a x + b y; intercept a x, slope b.",
       "Three-part (Doherty): Z = a x + b y + c; intercept a x + c, slope b.",
       "Example: 1000 kW, 3 million kWh, Rs 4800 per kW and Rs 4.00 per kWh gives Rs 48 lakh + Rs 120 lakh = Rs 168 lakh."
      ]
     },
     {
      "h": "Comparison",
      "m": 3,
      "pts": [
       "The average rate Z / y falls as y rises in the two-part and three-part tariffs.",
       "The two-part tariff charges for the capacity kept ready (a x) and the energy used (b y)."
      ]
     }
    ],
    "close": "Choose the tariff that matches how the plant's cost is made up.",
    "key": [
     "General equation",
     "Five graphs",
     "Two-part example Rs 168 lakh",
     "Average rate falls with energy"
    ],
    "ta": "Z = ax + by + c; two-part-ல் intercept = ax, slope = b."
   }
  ]
 },
 {
  "n": 54,
  "topic": "Peak and variable load operation; base-load and peak-load plants",
  "two": [
   {
    "q": "Distinguish base-load and peak-load plants.",
    "a": "A base-load plant runs nearly all day: high capital cost, low running cost (large steam, nuclear, hydro). A peak-load plant runs a few hours: low capital cost, quick starting, higher running cost (diesel, gas turbine, pumped storage).",
    "ta": "Base: நாள் முழுவதும்; peak: சில மணி நேரம்."
   },
   {
    "q": "Why is the load duration curve useful in choosing plants?",
    "a": "Its area can be divided into a base part (long hours), an intermediate part and a peak part (few hours). Each plant type is matched to the part that suits its cost pattern.",
    "ta": "LDC-ஐ base, intermediate, peak என பிரித்து plant பொருத்தலாம்."
   },
{
 "q": "What is incremental heat rate? (Supporting; asked in Apr/May 2024.)",
 "a": "Incremental heat rate is the extra heat input needed to raise the output of a unit by one kWh, that is, the slope of the heat input against output curve, dH/dP (kJ/kWh). It is used to share load between units: the unit with the lower incremental heat rate takes the extra load first.",
 "ta": "Output ஒரு kWh கூட்ட தேவையான extra heat = incremental heat rate. குறைவான IHR உள்ள unit-க்கு முதலில் load."
}
  ],
  "bs": [
   {
    "q": "Explain how base-load and peak-load plants share a variable load, using the load duration curve, and name suitable plants for each part.",
    "diagram": "Draw the load duration curve and split it into three horizontal bands: base at the bottom (long hours), intermediate, peak at the top (few hours). Label suitable plants on each band.",
    "parts": [
     {
      "h": "Introduction",
      "m": 2,
      "pts": [
       "The load varies through the day, so no single plant is best for all of it."
      ]
     },
     {
      "h": "Diagram",
      "m": 4,
      "pts": [
       "Load duration curve divided into base, intermediate and peak bands, with MW on one axis and hours on the other."
      ]
     },
     {
      "h": "Base-load plants",
      "m": 3,
      "pts": [
       "Run all day at high load factor: nuclear, large coal, run-of-river hydro.",
       "High capital cost but low running cost, so a long running time suits them."
      ]
     },
     {
      "h": "Peak-load plants",
      "m": 3,
      "pts": [
       "Run a few hours at low load factor: diesel, gas turbine, pumped storage.",
       "Low capital cost and quick start; the high running cost is paid for few hours."
      ]
     },
     {
      "h": "Conclusion",
      "m": 1,
      "pts": [
       "Matching each plant to its band lowers the overall cost per kWh."
      ]
     }
    ],
    "close": "Long hours for the plant that is cheap to run, short hours for the one that is cheap to buy.",
    "key": [
     "Three bands on the LDC",
     "Base plants and why",
     "Peak plants and why",
     "Conclusion on cost"
    ],
    "ta": "Base plant: capital அதிகம், running குறைவு. Peak plant: எதிர்."
   }
  ]
 },
 {
  "n": 55,
  "topic": "Selection of the type of generation and general equipment",
  "two": [
   {
    "q": "List four factors that govern the selection of a power plant.",
    "a": "The load curve (base or peak), capital cost, fuel cost and availability, water availability, site and transport, reliability and the effect on the environment.",
    "ta": "Load, cost, fuel, water, site, environment."
   },
   {
    "q": "Why is the installed capacity chosen higher than the peak demand?",
    "a": "To allow for the maintenance and breakdown of units and for growth in load; the extra capacity is the reserve, usually 15 to 20 % of the peak.",
    "ta": "Maintenance, breakdown, growth-க்காக reserve."
   }
  ],
  "bs": [
   {
    "q": "Compare steam, hydro and nuclear stations of 500 MW at a load factor of 0.7 from the data below, find the cost per kWh at a load factor of 0.4 and state the factors for selection. Data (paise per kWh at LF 0.7): fixed 58.7, 58.7, 81.5 and total 168.7, 103.7, 136.5 for steam, hydro, nuclear.",
    "diagram": "Draw a bar chart of the total cost per kWh of the three plants at load factor 0.7 and at load factor 0.4, with the fixed part shaded.",
    "parts": [
     {
      "h": "Introduction",
      "m": 1,
      "pts": [
       "The three plants differ in fixed and operating cost."
      ]
     },
     {
      "h": "Table",
      "m": 3,
      "pts": [
       "Operating per kWh = total − fixed: steam 110.0, hydro 45.0, nuclear 55.0 paise."
      ]
     },
     {
      "h": "Load factor 0.4",
      "m": 4,
      "pts": [
       "Fixed per kWh scales by 0.7 / 0.4 = 1.75: steam 102.7, hydro 102.7, nuclear 142.6 paise.",
       "Totals: steam 212.7, hydro 147.7, nuclear 197.6 paise per kWh."
      ]
     },
     {
      "h": "Selection factors",
      "m": 3,
      "pts": [
       "Load curve, capital and running cost, fuel and water, site, construction time, reliability and environment."
      ]
     },
     {
      "h": "Conclusion",
      "m": 2,
      "pts": [
       "Hydro is cheapest but needs a river and a dam site; nuclear has the largest fixed part and is the most sensitive to a fall in load factor."
      ]
     }
    ],
    "close": "Cost per kWh is only one of the factors in choosing a plant.",
    "key": [
     "Operating costs found",
     "Totals at LF 0.4",
     "Hydro cheapest, nuclear most sensitive",
     "Selection factors listed"
    ],
    "ta": "LF 0.7 → 0.4: fixed part ×1.75; nuclear அதிகம் பாதிக்கப்படும்."
   }
  ]
 },
 {
  "n": 56,
  "topic": "Safety aspects of power plants (introduction)",
  "two": [
   {
    "q": "State the hierarchy of controls.",
    "a": "From the strongest to the weakest: elimination, substitution, engineering controls, administrative controls and, last, personal protective equipment.",
    "ta": "Eliminate முதலில்; PPE கடைசி."
   },
   {
    "q": "State three safety devices of a boiler.",
    "a": "Safety valves, water-level gauges with low-water alarm and cut-off, a pressure gauge, and furnace purge with a fuel trip (flame-failure protection).",
    "ta": "Safety valve, water-level device, furnace purge + fuel trip."
   }
  ],
  "bs": [
   {
    "q": "Explain the safety aspects of a thermal power plant and the basic safety functions of a nuclear plant.",
    "diagram": "Draw the layers of protection of a nuclear plant: fuel pellet, cladding, primary circuit, containment. Beside it, draw the hierarchy of controls as a downward arrow from elimination to personal protective equipment.",
    "parts": [
     {
      "h": "Introduction",
      "m": 1,
      "pts": [
       "Power plants hold high pressure, high temperature, electricity, fuel and, in nuclear plants, radioactive material."
      ]
     },
     {
      "h": "Thermal plant hazards and controls",
      "m": 5,
      "pts": [
       "Boiler explosion: safety valves, water-level control, furnace purge and fuel trip.",
       "Fire and coal dust explosion: housekeeping, dust control, fire fighting systems.",
       "High-pressure steam and hot surfaces: insulation, guards, permits to work.",
       "Electrical and rotating machinery: isolation and lock-out, earthing, guards."
      ]
     },
     {
      "h": "Hierarchy of controls",
      "m": 2,
      "pts": [
       "Eliminate, substitute, engineering, administrative, PPE last."
      ]
     },
     {
      "h": "Nuclear plant",
      "m": 3,
      "pts": [
       "Three safety functions: control the reactivity, remove the heat, confine the radioactive material.",
       "Layers of protection: fuel pellet, cladding, primary circuit and containment."
      ]
     },
     {
      "h": "Radiation protection",
      "m": 2,
      "pts": [
       "Time, distance and shielding; ALARA (as low as reasonably achievable); dose limits are set by AERB."
      ]
     }
    ],
    "close": "Safety is built in layers, and the strongest layers do not depend on people remembering.",
    "key": [
     "Thermal hazards and controls",
     "Hierarchy of controls",
     "Three safety functions",
     "Layers of protection",
     "Time, distance, shielding"
    ],
    "ta": "Safety layer-layer ஆக இருக்கும்; Eliminate தான் வலுவானது."
   }
  ]
 },
 {
  "n": 57,
  "topic": "Environmental impact and impact assessment of a thermal power plant",
  "two": [
   {
    "q": "What is an environmental impact assessment?",
    "a": "A study made before a project starts that predicts its effects on air, water, noise, land, ecology and people and plans how to reduce them.",
    "ta": "EIA: plant கட்டும் முன் சுற்றுச்சூழல் தாக்கத்தை ஆய்வு செய்வது."
   },
   {
    "q": "Name four pollutants from a coal-fired plant.",
    "a": "Sulphur dioxide (SO₂), oxides of nitrogen (NOₓ), particulate matter (fly ash) and carbon dioxide (CO₂); hot-water discharge and ash are other effects.",
    "ta": "SO₂, NOₓ, fly ash, CO₂."
   }
  ],
  "bs": [
   {
    "q": "Explain the environmental impact assessment of a thermal power plant. State the points special to a nuclear plant.",
    "diagram": "Draw the stages of an EIA as a flow: screening, scoping, baseline study and impact prediction, public consultation, appraisal and decision, monitoring after clearance.",
    "parts": [
     {
      "h": "Introduction",
      "m": 1,
      "pts": [
       "An EIA finds the effect of a plant on its surroundings before it is built."
      ]
     },
     {
      "h": "Stages",
      "m": 4,
      "pts": [
       "Screening, scoping, baseline data and impact prediction, public consultation, appraisal and decision, monitoring after clearance."
      ]
     },
     {
      "h": "Thermal plant impacts and measures",
      "m": 5,
      "pts": [
       "Air: SO₂, NOₓ and dust; use an electrostatic precipitator, flue gas desulphurisation, a tall stack and low-NOₓ burners.",
       "Water: hot water and effluent; use cooling towers and treatment.",
       "Ash: ash ponds and use of fly ash in cement and bricks.",
       "Noise, land use and ecology: buffer zone and green belt."
      ]
     },
     {
      "h": "Nuclear plant specials",
      "m": 3,
      "pts": [
       "Site clearance by AERB, with an exclusion zone, a sterilised zone and an emergency planning zone (MoEF manual, 2010: 1.5 km, 5 km and 16 km).",
       "Double-walled containment and handling of radioactive waste by its level.",
       "Radiological monitoring from 2 to 3 years before operation and public consultation."
      ]
     }
    ],
    "close": "An EIA is done before the plant is built, and monitoring continues after it runs.",
    "key": [
     "EIA stages",
     "Air, water and ash measures",
     "Nuclear siting and zones",
     "Waste and monitoring"
    ],
    "ta": "EIA: முன்னதாக ஆய்வு; thermal-க்கு ESP, FGD; nuclear-க்கு AERB site clearance."
   }
  ]
 },
 {
  "n": 58,
  "topic": "Techno-economics of a solar thermal plant; course wrap-up (supporting)",
  "two": [
   {
    "q": "Why is the capacity factor of a solar thermal plant lower than that of a coal plant?",
    "a": "Sunshine is available only part of the day and year. Storage can raise the capacity factor but adds cost.",
    "ta": "Sunshine எல்லா நேரமும் இல்லை, அதனால் capacity factor குறைவு."
   },
   {
    "q": "Write the relation used to compare the cost per kWh of any two plants.",
    "a": "Cost per kWh = (annual fixed cost + annual operating cost) ÷ annual energy generated, with energy = capacity × load factor × 8760 h.",
    "ta": "Cost per kWh = (fixed + operating) ÷ energy."
   }
  ],
  "bs": [
   {
    "q": "Compare a solar thermal plant with a coal plant in capital cost, running cost, capacity factor and cost per kWh. (Supporting; confirm the data against the reference named in the syllabus.)",
    "diagram": "Draw a two-column table: solar thermal against coal for the four items, using qualitative words (higher, lower).",
    "parts": [
     {
      "h": "Introduction",
      "m": 2,
      "pts": [
       "Both plants raise steam for a turbine; the heat source and the costs differ."
      ]
     },
     {
      "h": "Comparison",
      "m": 5,
      "pts": [
       "Capital cost per kW is higher for solar thermal because of the collector field.",
       "Running cost is very low for solar thermal because there is no fuel.",
       "Capacity factor is lower for solar thermal because of the limited sunshine hours, unless storage is added.",
       "Cost per kWh follows from the fixed cost spread over the energy generated."
      ]
     },
     {
      "h": "Discussion",
      "m": 4,
      "pts": [
       "A high fixed cost spread over a low energy output raises the cost per kWh; storage and a larger capacity factor lower it.",
       "Environmental effect: no flue gas, but a large land area."
      ]
     },
     {
      "h": "Conclusion",
      "m": 2,
      "pts": [
       "Use the same cost per kWh method for every plant, then add the site, fuel and environmental factors."
      ]
     }
    ],
    "close": "The same cost method compares every kind of plant.",
    "key": [
     "Four items compared",
     "Reason for lower capacity factor",
     "Role of storage",
     "Cost per kWh method"
    ],
    "ta": "Capital அதிகம், fuel இல்லை, capacity factor குறைவு."
   }
  ]
 }
];
