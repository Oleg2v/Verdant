# 14. City fact sheet, verified (gap-fill for doc 04 section 7.5)

Research date: 2026-12-03. Scope: the 14 city pages in doc 04 section 6.4/7.5, with the merged sub-areas named in the task. Every number below carries a source tag; the tags resolve in the Sources section at the end. Machine-readable version (one object per city, same numbers, same tags): `docs/research/data/14-city-facts.json`. Raw downloads and scripts are in the session scratchpad (listed under Method).

Nothing here is a business fact about the client. No jobs, reviews, prices or client details are stated or implied. The "unique angle" sentences are public-record facts about each place, written so that swapping the city name makes them false.

## 1. What changed versus doc 04 section 7.5 (errors and unverifiable items)

Errors (doc 04 says X, primary source says Y):

| # | Page | Doc 04 says | Verified | Source |
|---|---|---|---|---|
| E1 | All City of San Diego pages (La Jolla, Carmel Valley, Rancho Bernardo, Rancho Penasquitos) | Hardness '~16 gr/gal (276 ppm), range 16-18 gr/gal (verified)' | 2025 CCR: Miramar plant 242 ppm, range 200-285 (14.1 gpg, 11.7-16.6); Alvarado 237 ppm (13.8 gpg). The doc 04 figure is the evergreen sandiego.gov web text [W1b], which is internally inconsistent and above every 2025 plant average. | W1, W1b |
| E2 | Del Mar | Supplier 'City of Del Mar / Santa Fe Irrigation District' | Del Mar is not SFID water. It buys untreated SDCWA water and the City of San Diego treats it at Miramar: 242 ppm (200-285), TDS 533 (2025). SFID serves Solana Beach. | W2, W3b |
| E3 | Del Mar + Solana Beach merged row | One supplier for both | Two suppliers and two plants: Del Mar = Miramar (242 ppm); Solana Beach = SFID R.E. Badger plant (235 ppm, TDS 545). | W2, W3 |
| E4 | Rancho Bernardo page (incl. 4S Ranch) | 'City of San Diego PUD (confirm RB is served by it)' | RB, Carmel Mountain Ranch and Sabre Springs: confirmed City of San Diego (Miramar treatment area on the CCR map). 4S Ranch: Olivenhain MWD (2025 UWMP), 200 ppm. | W1, W5c |
| E5 | Vista | CZ '10 (likely)' | CZ7 for 92081, 92083 and 92084 on the official CEC ZIP list (92084 is 62.3% CZ10 by area on the CEC map). | S6, S8 |
| E6 | Oceanside | CZ '7 / 10' | CZ7 for all four ZIPs (92054, 92056, 92057, 92058). | S6 |
| E7 | Rancho Penasquitos | CZ 'verify' | CZ7 on the official list, although 47.6% of ZCTA 92129 (59.5% of the Penasquitos community plan area) is CZ10 on the CEC map. | S6, S8, S9 |
| E8 | Rancho Santa Fe | Santaluz listed as an RSF gated enclave | Santaluz is inside the City of San Diego: it is the first-stage development of the Black Mountain Ranch community plan area, which is 95.9% in ZIP 92127 (CZ10 by ZIP list), not Rancho Santa Fe. | S10, S9, S6 |
| E9 | Encinitas | OMWD 'up to ~250 ppm (~15 gpg) (verified)' | 250 ppm is OMWD's dishwasher guidance on its web page; the 2025 CCR reports 200 ppm (11.7 gpg). 250 ppm converts to 14.6 gpg. | W5, W5b |
| E10 | Carlsbad | ZIPs 92008-92011, CZ '7 (verify)' | 92010 and 92011 do not appear on the CEC ZIP list at all (CEC polygons: 100% CZ7). 92008 and 92009 are CZ7. | S6, S8 |

Confirmed as written (doc 04 marked "verify"): CZ7 for La Jolla, Carmel Valley, Encinitas, Del Mar, Solana Beach, Rancho Santa Fe (92067, 92091), Carlsbad 92008/92009; CZ10 for Rancho Bernardo (92127, 92128), Poway, San Marcos (92069, 92078) and Escondido (92025, 92026, 92027, 92029); suppliers City of Poway, Vallecitos WD (San Marcos), City of Escondido plus Rincon del Diablo MWD, City of Oceanside, Vista ID, SFID plus OMWD in Rancho Santa Fe, CMWD plus OMWD plus VWD in Carlsbad. San Diego County ZIPs on the CEC list fall in zones 7, 10, 14 and 15, as doc 04 says [S6].

Additions doc 04 missed: San Dieguito WD hardness (235 ppm, 200-280) [W4]; Vista ID and OMWD also serve parts of San Marcos [W8b, W5c]; VID and Vallecitos also serve parts of Escondido [W8b, W7]; OMWD also serves part of Solana Beach [W5c]; the Bosch/Thermador US manuals give hardness in Clark degrees, not US grains (section 3).

Not verifiable from this environment, or not verified:

- USPS ZIP-to-city names: the USPS lookup could not be run here. ZIP lists rest on 2020 Census ZCTAs (all 29 exist) plus the CEC list. PO-box ZIPs appear in the CEC list (e.g. 92013, 92018, 92023, 92049, 92051, 92052, 92074, 92079, 92085, 92030, 92033, 92046, 92150, 92198) but their city attribution is unverified.
- Doc 04 statement "Zone 7 is the coastal zone (reference station San Diego-Lindbergh)": not checked against the CEC Joint Appendix.
- Doc 04 hypothesis angles with no public dataset: La Jolla 'Sub-Zero/Wolf built-ins' and 'condo HOA/elevator rules'; Del Mar 'small lots and parking'; Poway 'larger lots and garage appliances'; San Marcos 'San Elijo Hills' (ZIP 92078 age profile confirmed, neighbourhood ZIP not). Keep these out of copy until the job log supports them.
- Street-level boundaries between water districts inside Encinitas (SDWD/OMWD), Carlsbad (CMWD/OMWD/VWD), San Marcos (VWD/VID/OMWD), Escondido (City/Rincon ID1/ID A/VID/VWD/Valley Center MWD), Rancho Santa Fe (SFID/OMWD) and 92127 (City of SD/OMWD).
- Santaluz potable water supplier (City of San Diego or OMWD; not checked against a service-area map).
- Rancho Santa Fe Covenant construction hours: the Association handout refers to "limits on the hours of construction" but the hours were not found in the October 2023 Regulatory Code text.
- Gate/contractor rules for La Jolla Farms, Aviara, La Costa enclaves, 4S Ranch and Del Mar: none published that could be found.

## 2. Water suppliers, 2025 data (all published in 2026)

Hardness in mg/L (ppm) as CaCO3; gpg = mg/L / 17.12. Bosch/Thermador and Miele settings are computed from each manual's own table (section 3). "Edge" marks a value within 0.5 Clark degree of a setting boundary.

| Supplier (PWS) | Serves (within study area) | Hardness avg (range), mg/L | gpg avg (range) | TDS avg (range), mg/L | Bosch/Thermador at avg / max | Miele dH at avg / max | Source |
|---|---|---|---|---|---|---|---|
| City of San Diego Public Utilities Department (Miramar treatment area) (CA3710020) | La Jolla, Carmel Valley, Torrey Hills, Pacific Highlands Ranch, Rancho Bernardo, Carmel Mountain Ranch, Sabre Springs, Rancho Penasquitos (Miramar area; La Jolla also Alvarado) | 242 (200-285) | 14.1 (11.7-16.6) | 533 (474-611) | H:04 / H:04 (edge) | 14 / 16 | [W1] |
| Olivenhain Municipal Water District (CA3710029) | 4S Ranch, Olivenhain and part of New Encinitas, parts of RSF/Fairbanks Ranch/Santa Fe Valley, parts of Carlsbad, Solana Beach, San Marcos | 200 (-) | 11.7 (-) | 470 (-) | H:03 | 12 | [W5] [W5b] [W5c] |
| San Dieguito Water District (R.E. Badger Filtration Plant) (not looked up) | Leucadia, Old Encinitas, Cardiff, portions of New Encinitas | 235 (200-280) | 13.7 (11.7-16.4) | 545 (490-640) | H:04 / H:04 | 14 / 16 | [W4] [W4b] |
| City of Del Mar (treated by City of San Diego at Miramar) (CA3710004) | City of Del Mar | 242 (200-285) | 14.1 (11.7-16.6) | 533 (474-611) | H:04 / H:04 (edge) | 14 / 16 | [W2] [W2b] |
| Santa Fe Irrigation District (R.E. Badger Filtration Plant) (CA3710023) | Solana Beach, portions of Rancho Santa Fe and Fairbanks Ranch | 235 (200-280) | 13.7 (11.7-16.4) | 545 (490-640) | H:04 / H:04 | 14 / 16 | [W3] [W3b] |
| Carlsbad Municipal Water District (CA3710005) | Most of Carlsbad (OMWD and VWD serve the rest) | by source: Skinner (imported) 230 (228-232) -> H:04; Carlsbad Desalination Plant 60.5 (54.4-69) -> H:00 | - | see note | per source | - | [W6] [W6b] [W6c] |
| City of Poway (Lester J. Berglund WTP) (CA3710015) | City of Poway | 218 (214-223) | 12.7 (12.5-13) | 485 (470-500) | H:03 (edge) / H:04 (edge) | 13 / 13 | [W12] |
| Vallecitos Water District (not looked up) | San Marcos, Lake San Marcos; portions of Escondido, Carlsbad, Vista | by source: Skinner 230 -> H:04; Carlsbad Desal 61 (54-69) -> H:00; Olivenhain (DCMWTP) 200 -> H:03; R.A. Weese 226 (160-310) -> H:04 (max H:05) | - | see note | per source | - | [W7] |
| Vista Irrigation District (avg = Escondido-Vista WTP value; range = systemwide) (not looked up) | City of Vista; portions of San Marcos, Escondido, Oceanside; unincorporated county | 215 (54-310) | 12.6 (3.2-18.1) | 527 (463-631) | H:03 (edge) / H:05 | 13 / 18 | [W8] [W8b] |
| City of Escondido (Escondido-Vista WTP) (not looked up) | City of Escondido water service area | 215 (210-230) | 12.6 (12.3-13.4) | 527 (463-631) | H:03 (edge) / H:04 | 13 / 13 | [W9] [W9b] |
| Rincon del Diablo MWD, Improvement District 1 (not looked up) | Parts of Escondido and unincorporated area (ID boundaries not checked) | 230 (-) | 13.4 (-) | - (-) | H:04 | 13 | [W10] |
| Rincon del Diablo MWD, Improvement District A (not looked up) | Parts of Escondido (ID boundaries not checked) | 215 (210-230) | 12.6 (12.3-13.4) | 527 (463-631) | H:03 (edge) / H:04 | 13 / 13 | [W10b] |
| City of Oceanside (CA3710014) | City of Oceanside | by source: R.A. Weese 226 (160-310) -> H:04 (max H:05); Mission Basin GPF 244 -> H:04; SDCWA Skinner 230 -> H:04; SDCWA Desal 61 -> H:00 | - | see note | per source | - | [W11] |

Supplier notes (verbatim or close paraphrase of the source):

- **City of San Diego PUD** [W1]: Plant averages 2025: Alvarado 237 (203-270), Miramar 242 (200-285), Otay 243 (201-271), purchased treated water 145 (54.4-232). The report map (p.3) shows the Miramar treatment area covering everything north of the SR-52 band, including Carmel Valley, Penasquitos and Rancho Bernardo up to Lake Hodges; La Jolla sits in the Miramar/Alvarado overlap band.
- **City of Del Mar** [W2, W2b]: "The City of Del Mar purchases untreated water from the San Diego County Water Authority... The City of San Diego treats the water for the City of Del Mar at the Miramar Water Treatment Plant." The city's own CCR page still lists only the 2024 report (229 ppm, 13.4 gpg, TDS 526); the 2025 report is on the State eAR viewer.
- **SFID** [W3, W3b]: R.E. Badger Filtration Plant, jointly owned with SDWD; about 20,000 residents; "Since 2022, supplies from Lake Hodges have been unreliable due to a mandate from the California Division of Safety of Dams". Banner: "Serving Solana Beach, and portions of Rancho Santa Fe and Fairbanks Ranch."
- **SDWD** [W4, W4b]: Same Badger plant. Serves Old Encinitas, Leucadia, Cardiff and portions of New Encinitas. "Our system is confirmed to be lead-free, as there are no lead service lines in our distribution system." TDS range in the extracted SDWD text was garbled; 490-640 is the SFID figure for the same plant.
- **OMWD** [W5, W5b, W5c]: 2025 CCR single values: hardness 200, TDS 470. "In 2025, approximately 78.07% of the water delivered to OMWD customers was treated locally at DCMWTP"; the rest was SDCWA-treated (Twin Oaks, Carlsbad desal or Skinner). Web page: hardness "run[s] up to about 250 PPM ... approximately 15 GPG", values to use when setting up a dishwasher. 2025 UWMP: serves "portions of the cities of Encinitas, Carlsbad, San Diego, Solana Beach, and San Marcos, as well as all or portions of the unincorporated county communities of Elfin Forest, Rancho Santa Fe, Fairbanks Ranch, Santa Fe Valley, and 4S Ranch"; 48 sq mi; about 87,000 customers.
- **Carlsbad MWD** [W6, W6b, W6c]: "imports 82%"; "Desalination Plant produces 18% of Carlsbad's water"; more than 90,000 people. By source: Skinner 230 (228-232), TDS 507; Desal 60.5 (54.4-69.0), TDS 239; Twin Oaks hardness not reported, TDS 337. City water page: Carlsbad "is served by three water districts".
- **Vallecitos WD** [W7]: "a 45-square-mile area that includes San Marcos; Lake San Marcos; portions of Escondido, Carlsbad, and Vista"; about 100,000 residents; "in 2016, Vallecitos began receiving water directly from the local desalination plant". By source: Skinner 230, Desal 61 (54-69), Olivenhain 200, Weese 226 (160-310); TDS Twin Oaks 337, Skinner 507, Desal 239, OMWD 470, Weese 574. No blended value.
- **Vista ID** [W8, W8b]: "hardness of Vista Irrigation District water ranged from 54 - 310 mg/L in 2025 ... 3.2 - 18.1 grains per gallon", noted for dishwasher settings. Local Lake Henshaw water treated at the Escondido-Vista WTP (215, 210-230; TDS 527). Serves "over 132,000 people in the city of Vista, and portions of San Marcos, Escondido, Oceanside" and unincorporated county.
- **City of Escondido** [W9, W9b]: Lake Henshaw/Lake Wohlford local water plus SDCWA imported water stored in Dixon Lake, treated at the Escondido-Vista WTP. 2025: 215 (210-230), TDS 527 (463-631). 2024 report: 188 (160-210).
- **Rincon del Diablo MWD** [W10, W10b]: ID1: 100% imported; "your water hardness average for 2025 was: 230 mg/L or 13.5 grains". ID A: Escondido-Vista WTP water, "215 mg/L or 12.6 grains". ID boundaries not checked.
- **City of Oceanside** [W11]: About 72% imported raw water treated at R.A. Weese, about 18% bought fully treated from SDCWA, the final 10% Mission Basin brackish groundwater (reverse osmosis). "The area south of Oceanside Blvd. usually receives this [SDCWA] fluoridated water" (0.60 ppm vs 0.22 ppm elsewhere). Hardness: Weese 226 (160-310), TDS 574; MBGPF 244 (range printed as 200-990 mg/L, i.e. 11.7-57.8 gpg; not explained in the report), TDS 457; SDCWA Skinner 230, Desal 61.
- **City of Poway** [W12]: Imported water is 99.5% of raw supply; treated at the Lester J. Berglund WTP; Lake Poway storage. Hardness: Lake Poway 237; imported 218 (214-223). TDS: Lake Poway 560; imported 485 (470-500).

Rancho Bernardo and 4S Ranch, as asked: Rancho Bernardo (with Carmel Mountain Ranch and Sabre Springs) is on City of San Diego water from the Miramar plant [W1]; 4S Ranch is in Olivenhain MWD's service area [W5c].

## 3. Dishwasher hardness settings (Bosch, Thermador, Miele)

- Bosch SHV78B73UC (US 800 Series) section 9.1 and Thermador DWHD661EFM: the table is in Clark degrees (E) and mmol/L, not US grains: 0-8 E H:00; 9-10 H:01; 11-12 H:02; 13-15 H:03; 16-20 H:04; 21-26 H:05; 27-38 H:06; 39-62 H:07. "The value H:00 is set at the factory." "To avoid damage to the appliance, water with a hardness above 9 E must be softened." [D1, D2]
- Consequence for copy: a US grains-per-gallon figure read against the E column under-sets the machine. 242 mg/L is 14.1 gpg but 17.0 E, which is H:04, not H:03. Conversions used: E = mg/L / 14.25; mmol/L = mg/L / 100.09.
- Miele G 6830/6835 (US): "The dishwasher is programmed at the factory for a water hardness level of 1 gr/gal (1 d)"; water above 4 gr/gal (4 d) needs softening; the softener handles up to 73 gr/gal (70 d); "Where the water hardness fluctuates ... always program the dishwasher to the higher value." [D3]. Miele G 7106 (en-CA) table: 1 dH = 1.04 gr/gal = 0.18 mmol = 1.78 fH [D4]. Values here: dH = mg/L / 17.85, rounded up.
- Settings for every supplier figure are in the table in section 2 and in the JSON (`dishwasher_at_avg`, `dishwasher_at_max`, `by_treatment_source`).

## 4. NOAA 1991-2020 normals stations used

| Station (ID) | Miles to coast | Elev. m | Days >=90 F per year (flag) | July mean max F | Aug mean max F | Cooling degree days (flag) | Heating degree days |
|---|---|---|---|---|---|---|---|
| San Diego Seaworld (USC00047741) | 1.3 | 4.3 | 0.3 (R) | 72.2 | 73.8 | 452.4 (E) | 1643.1 |
| Oceanside Marina (USC00046377) | 0.2 | 3.0 | 0.5 (S) | 69.9 | 71.3 | 341.6 (S) | 1826.9 |
| San Diego Lindbergh Fld (USW00023188) | 3.3 | 4.6 | 3.0 (R) | 75.3 | 77.3 | 893.2 (R) | 989.9 |
| Carlsbad Palomar Ap (USW00003177) | 2.8 | 100.0 | 3.0 (R) | 74.2 | 75.8 | 607.3 (R) | 1509.5 |
| Oceanside Muni Ap (USW00053121) | 2.7 | 8.5 | 4.7 (R) | 76.5 | 78.3 | 508.7 (R) | 1959.7 |
| San Diego Montgomery Fld (USW00003131) | 7.0 | 127.1 | 16.0 (R) | 79.8 | 82.0 | 1018.7 (R) | 1320.3 |
| Camp Pendleton Mcas (USW00003154) | 5.8 | 22.9 | 18.4 (R) | 79.7 | 82.7 | 726.5 (R) | 1717.7 |
| Vista (USC00049378) | 8.8 | 131.1 | 18.7 (R) | 78.9 | 80.7 | 786.4 (R) | 1592.9 |
| San Diego Miramar Nas (USW00093107) | 6.9 | 145.4 | 20.4 (R) | 80.0 | 82.4 | 1032.5 (R) | 1310.9 |
| Rancho Bernardo (USC00047248) | 11.4 | 210.3 | 21.0 (E) | 81.5 | 82.8 | 924.4 (E) | 1474.0 |
| Escondido #2 (USC00042863) | 13.1 | 182.9 | 53.9 (R) | 87.2 | 89.0 | 1517.0 (R) | 1213.5 |
| Ramona Fire Dept (USC00047228) | 21.2 | 448.1 | 74.9 (R) | 90.3 | 92.3 | 1099.9 (E) | 2036.1 |
| San Pasqual Animal Pk (USC00047874) | 17.4 | 128.0 | 78.2 (R) | 89.7 | 92.8 | 1355.9 (R) | 1326.8 |

Flags [N2]: S = standard (24+ years), R = representative (10+ years), E = estimated (2+ years, filled from nearby stations). Source files per station: `https://www.ncei.noaa.gov/data/normals-annualseasonal/1991-2020/access/{ID}.csv` and `.../normals-monthly/1991-2020/access/{ID}.csv` [N1]. Poway Valley (USC00047111) has no temperature normals; CoCoRaHS stations (US1CASD*) are precipitation-only.

## 5. Per-city verified tables

Column key for ZIP tables: CZ = official CEC zone [S6]; CZ map share = share of ZCTA area in each zone on the CEC polygons [S8] (can total under 100% where a coastal ZCTA extends past the CEC polygons); Coast = miles from the ZCTA internal point / nearest ZCTA edge to the Pacific coastline [S4, S5]; Median = ACS 2020-2024 median year built +/- MOE [S1]; Pre-1980 and 2000+ = share of housing units [S2]; Places = land share of the 2020 ZCTA by Census place [S3]; NOAA = nearest temperature-normals station and miles [N1].

### 5.1 La Jolla

Jurisdiction: City of San Diego community (La Jolla community plan area, 99.5% inside ZCTA 92037) [S9]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92037 | 7 [S6] | CZ7 86.3% [S8] | 0.4 / 0.0 [S5] | 1975 +/-1 [S1] | 65.6% [S2] | 11.9% [S2] | 19,688 | San Diego 100.0% [S3] | San Diego Seaworld 6.3 mi [N1] |

| Community plan area (City of SD) | Share in each ZCTA | CEC zone share | Source |
|---|---|---|---|
| La Jolla | 92037 99.5% | CZ7 99.7% | [S9] [S4] [S8] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| City of San Diego Public Utilities Department (Miramar treatment area) | All of La Jolla; CCR map places La Jolla in the band where Miramar and Alvarado treatment areas overlap | 242 (200-285) | 14.1 (11.7-16.6) | 533 (474-611) | H:04 / H:04 at max | 14 / 16 at max | [W1] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| San Diego Seaworld (USC00047741) | 6.3 | 1.3 | 0.3 (R) | 72.2 | [N1] |
| San Diego Miramar Nas (USW00093107) | 6.9 | 6.9 | 20.4 (R) | 80.0 | [N1] |

Contractor access and work-hour rules (published):

- City construction-noise hours: work that creates disturbing noise is prohibited 7 p.m.-7 a.m., on Sundays and on listed legal holidays without a noise permit (SDMC 59.5.0404); one-hour average sound limit at a single-family property line 50 dB (7 a.m.-7 p.m.), 45 dB (7-10 p.m.), 40 dB (10 p.m.-7 a.m.) (SDMC 59.5.0401). [H6]

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. The City of San Diego's 2025 water quality report maps La Jolla into the strip where the Miramar and Alvarado treatment-plant service areas overlap; Miramar water averaged 242 ppm total hardness (14.1 grains per gallon) in 2025 and Alvarado water 237 ppm (13.8 gpg). [W1]
2. In ZIP 92037, 65.6% of homes were built before 1980 and 5.4% before 1940; the median build year is 1975 (ACS 2020-2024). [S1] [S2]
3. The geographic center of 92037 sits 0.4 miles from the Pacific. The nearest NOAA 1991-2020 normals station, SeaWorld (6.3 miles south, 1.3 miles from the coast), averages 0.3 days a year at or above 90 F and a July mean high of 72.2 F. [S4] [S5] [N1]
4. At 242 ppm, Bosch's and Thermador's own hardness table (which is in Clark degrees and mmol/L, not US grains) puts the water at setting H:04 and Miele's table at 14 dH; the Bosch and Thermador models checked leave the factory at H:00. [W1] [D1] [D2] [D4]

Doc 04 check: Doc 04 hardness '~16 gr/gal (276 ppm), range 16-18 gr/gal (verified)' is outdated: it comes from the evergreen sandiego.gov water-quality text. The 2025 CCR gives Miramar 242 ppm (200-285) = 14.1 gpg (11.7-16.6) and Alvarado 237 ppm (203-270) = 13.8 gpg. CZ7 confirmed (official CEC ZIP list).

Open items: 'Remodelled kitchens with Sub-Zero/Wolf built-ins' and 'condo HOA/elevator rules' have no public dataset behind them; keep as job-log hypotheses only. La Jolla Farms or other private enclaves: no published contractor-access rules found.

### 5.2 Carmel Valley (incl. Torrey Hills, Pacific Highlands Ranch)

Jurisdiction: City of San Diego communities [S9]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92130 | 7 [S6] | CZ7 100.0% [S8] | 3.3 / 1.1 [S5] | 2001 +/-2 [S1] | 5.1% [S2] | 52.2% [S2] | 23,735 | San Diego 100.0% [S3] | San Diego Miramar Nas 7.0 mi [N1] |

| Community plan area (City of SD) | Share in each ZCTA | CEC zone share | Source |
|---|---|---|---|
| Carmel Valley | 92130 99.9% | CZ7 100.0% | [S9] [S4] [S8] |
| Torrey Hills | 92130 99.0% | CZ7 100.0% | [S9] [S4] [S8] |
| Pacific Highlands Ranch | 92130 100.0% | CZ7 100.0% | [S9] [S4] [S8] |
| Del Mar Mesa | 92130 78.0%, 92129 22.0% | CZ7 100.0% | [S9] [S4] [S8] |
| Torrey Highlands | 92129 55.6%, 92130 43.2%, 92127 1.2% | CZ7 100.0% | [S9] [S4] [S8] |
| Ncfua Subarea Ii | 92130 68.8%, 92014 31.1% | CZ7 100.0% | [S9] [S4] [S8] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| City of San Diego Public Utilities Department (Miramar treatment area) | All of Carmel Valley, Torrey Hills, Pacific Highlands Ranch (inside the Miramar treatment area on the 2025 CCR map) | 242 (200-285) | 14.1 (11.7-16.6) | 533 (474-611) | H:04 / H:04 at max | 14 / 16 at max | [W1] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| San Diego Miramar Nas (USW00093107) | 7.0 | 6.9 | 20.4 (R) | 80.0 | [N1] |
| Rancho Bernardo (USC00047248) | 8.8 | 11.4 | 21.0 (E) | 81.5 | [N1] |

Contractor access and work-hour rules (published):

- City of San Diego noise code applies (see La Jolla entry: SDMC 59.5.0404 and 59.5.0401). [H6]

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Only 5.1% of homes in ZIP 92130 were built before 1980, the lowest share of the 29 ZIP areas in this study; the median build year is 2001 and 52.2% of homes date from 2000 or later (ACS 2020-2024). [S1] [S2]
2. City of San Diego planning maps put 99.9% of the Carmel Valley community plan area, 99.0% of Torrey Hills and 100% of Pacific Highlands Ranch inside ZIP 92130. [S9] [S4]
3. The center of 92130 is 3.3 miles from the ocean and its western edge 1.1 miles; the CEC assigns it to climate zone 7, the coastal zone. [S4] [S5] [S6]
4. No NOAA 1991-2020 temperature normals station lies within 7 miles of the ZIP center; the nearest, Miramar NAS, records 20.4 days a year at or above 90 F but sits farther inland. [N1]
5. Carmel Valley is in the City of San Diego's Miramar treatment-plant area, which averaged 242 ppm hardness (range 200-285) and 533 ppm total dissolved solids in 2025. [W1]

Doc 04 check: Doc 04 '~16 gr/gal (verified)' is outdated; 2025 Miramar average is 14.1 gpg (242 ppm). CZ7 confirmed.

Open items: Fairbanks Ranch Country Club (a City of San Diego community plan area) lies partly in 92130 (25.4%); its gate rules were not found separately from Fairbanks Ranch HOA.

### 5.3 Rancho Bernardo (incl. 4S Ranch, Carmel Mountain Ranch, Sabre Springs)

Jurisdiction: Rancho Bernardo, Carmel Mountain Ranch, Sabre Springs: City of San Diego communities [S9]. 4S Ranch: unincorporated San Diego County (no 2020 Census place; 47.5% of ZCTA 92127 land is outside any place) [S3].

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92127 | 10 [S6] | CZ10 76.4%, CZ7 23.6% [S8] | 9.0 / 5.8 [S5] | 2003 +/-1 [S1] | 13.1% [S2] | 62.4% [S2] | 16,996 | San Diego 52.4%; no place 47.5% [S3] | Rancho Bernardo 2.5 mi [N1] |
| 92128 | 10 [S6] | CZ10 99.1%, CZ7 0.9% [S8] | 11.6 / 8.7 [S5] | 1986 +/-1 [S1] | 27.0% [S2] | 8.8% [S2] | 21,284 | San Diego 100.0% [S3] | Rancho Bernardo 1.8 mi [N1] |

| Community plan area (City of SD) | Share in each ZCTA | CEC zone share | Source |
|---|---|---|---|
| Rancho Bernardo | 92128 61.9%, 92127 38.0% | CZ10 100.0% | [S9] [S4] [S8] |
| Carmel Mountain Ranch | 92128 100.0% | CZ10 100.0% | [S9] [S4] [S8] |
| Sabre Springs | 92128 99.8% | CZ10 100.0% | [S9] [S4] [S8] |
| Black Mountain Ranch | 92127 95.9%, 92129 4.1% | CZ10 51.9%, CZ7 48.1% | [S9] [S4] [S8] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| City of San Diego Public Utilities Department (Miramar treatment area) | Rancho Bernardo, Carmel Mountain Ranch, Sabre Springs (Miramar treatment area on the 2025 CCR map, including the Rancho Bernardo area north to Lake Hodges) | 242 (200-285) | 14.1 (11.7-16.6) | 533 (474-611) | H:04 / H:04 at max | 14 / 16 at max | [W1] |
| Olivenhain Municipal Water District | 4S Ranch (OMWD 2025 UWMP lists 4S Ranch in its service area) | 200 (-) | 11.7 (-) | 470 (-) | H:03 | 12 | [W5] [W5b] [W5c] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Rancho Bernardo (USC00047248) | 1.8 | 11.4 | 21.0 (E) | 81.5 | [N1] |
| Escondido #2 (USC00042863) | 8.6 | 13.1 | 53.9 (R) | 87.2 | [N1] |

Contractor access and work-hour rules (published):

- City of San Diego noise code (SDMC 59.5.0401 property-line limits 50/45/40 dB for single-family; 59.5.0404 construction hours). 4S Ranch is unincorporated: County Code 36.408 applies (no construction equipment 7 p.m.-7 a.m., Sundays, six listed holidays). [H6] [H7]

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. The Rancho Bernardo community plan area splits 61.9% into ZIP 92128 and 38.0% into 92127, while Carmel Mountain Ranch (100%) and Sabre Springs (99.8%) lie in 92128. [S9] [S4]
2. Water differs inside 92127: 4S Ranch is in Olivenhain MWD's service area (2025 hardness 200 ppm, 11.7 gpg), while Rancho Bernardo, Carmel Mountain Ranch and Sabre Springs receive City of San Diego water from the Miramar plant (242 ppm, 14.1 gpg). [W5c] [W5] [W1]
3. NOAA's Rancho Bernardo station, 1.8 miles from the 92128 center and 11.4 miles from the coast, averages 21 days a year at or above 90 F and a July mean high of 81.5 F (1991-2020 normals, flagged as estimated from 7-8 years of data). [N1] [N2]
4. In ZIP 92127, 62.4% of homes were built in 2000 or later, including 23.7% in 2010-2019; in 92128, 39.0% date from the 1980s (ACS 2020-2024). [S2]
5. Inside the City of San Diego, the noise code caps sound from a single-family lot at a one-hour average of 50 dB from 7 a.m. to 7 p.m., 45 dB until 10 p.m. and 40 dB overnight, measured at the property line; both ZIPs are CEC climate zone 10. [H6] [S6]

Doc 04 check: Confirmed: Rancho Bernardo is City of San Diego water (Miramar area). Correction: 4S Ranch (merged into this page) is Olivenhain MWD, not City of San Diego. Doc 04 '~16 gr/gal' is outdated; Miramar 2025 = 14.1 gpg. CZ10 confirmed for 92127 and 92128 (official list); note 23.6% of 92127's area is CZ7 on the CEC map.

Open items: Exact OMWD/City of San Diego boundary inside 92127 not mapped. Rancho Bernardo NOAA normals carry completeness flag E (estimated); treat the 21-day figure as indicative.

### 5.4 Rancho Penasquitos

Jurisdiction: City of San Diego community [S9]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92129 | 7 [S6] | CZ7 52.4%, CZ10 47.6% [S8] | 8.1 / 5.3 [S5] | 1986 +/-1 [S1] | 30.0% [S2] | 18.1% [S2] | 19,346 | San Diego 100.0% [S3] | Rancho Bernardo 4.8 mi [N1] |

| Community plan area (City of SD) | Share in each ZCTA | CEC zone share | Source |
|---|---|---|---|
| Rancho Penasquitos | 92129 99.1%, 92128 0.6% | CZ10 59.5%, CZ7 40.5% | [S9] [S4] [S8] |
| Torrey Highlands | 92129 55.6%, 92130 43.2%, 92127 1.2% | CZ7 100.0% | [S9] [S4] [S8] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| City of San Diego Public Utilities Department (Miramar treatment area) | All of Rancho Penasquitos (Miramar treatment area on the 2025 CCR map) | 242 (200-285) | 14.1 (11.7-16.6) | 533 (474-611) | H:04 / H:04 at max | 14 / 16 at max | [W1] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Rancho Bernardo (USC00047248) | 4.8 | 11.4 | 21.0 (E) | 81.5 | [N1] |
| San Diego Miramar Nas (USW00093107) | 6.7 | 6.9 | 20.4 (R) | 80.0 | [N1] |

Contractor access and work-hour rules (published):

- City of San Diego noise code applies (SDMC 59.5.0404, 59.5.0401). [H6]

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. 99.1% of the Rancho Penasquitos community plan area lies in ZIP 92129, according to City of San Diego planning GIS. [S9] [S4]
2. The CEC's ZIP list assigns 92129 to climate zone 7, yet on the CEC's own zone map 59.5% of the Penasquitos community plan area falls in zone 10; the CEC says that where a ZIP spans zones, local jurisdictions may designate one zone for the whole ZIP. [S6] [S8] [S7] [S9]
3. 61.7% of homes in 92129 were built between 1970 and 1989 (27.3% in the 1970s, 34.4% in the 1980s); the median build year is 1986 (ACS 2020-2024). [S1] [S2]
4. The ZIP center is 8.1 miles from the coast; the nearest NOAA normals station, Rancho Bernardo (4.8 miles), averages 21 days a year at or above 90 F (estimated normals). [S5] [N1]

Doc 04 check: Doc 04 'City of San Diego PUD (verify)' confirmed. Doc 04 CZ 'verify': official CZ7, but polygon split 52.4% CZ7 / 47.6% CZ10 for the ZCTA.

### 5.5 Encinitas (incl. Leucadia, Cardiff, Olivenhain)

Jurisdiction: City of Encinitas (92007 is 100% Encinitas; 92024 is 90.0% Encinitas, 1.8% Carlsbad, 1.1% San Marcos) [S3]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92024 | 7 [S6] | CZ7 95.9%, CZ10 1.9% [S8] | 2.5 / 0.0 [S5] | 1981 +/-1 [S1] | 47.5% [S2] | 16.4% [S2] | 21,511 | Encinitas 90.0%; Carlsbad 1.8%; San Marcos 1.1%; no place 7.1% [S3] | Carlsbad Palomar Ap 5.1 mi [N1] |
| 92007 | 7 [S6] | CZ7 93.7% [S8] | 0.6 / 0.0 [S5] | 1977 +/-1 [S1] | 61.2% [S2] | 12.0% [S2] | 4,781 | Encinitas 100.0% [S3] | Carlsbad Palomar Ap 7.3 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| Encinitas city | 1980 +/-1 | 50.1% | 15.6% | 26,230 | [S1] [S2] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| San Dieguito Water District (R.E. Badger Filtration Plant) | Leucadia, Old Encinitas, Cardiff, portions of New Encinitas | 235 (200-280) | 13.7 (11.7-16.4) | 545 (490-640) | H:04 / H:04 at max | 14 / 16 at max | [W4] [W4b] |
| Olivenhain Municipal Water District | Olivenhain and the parts of New Encinitas not served by SDWD | 200 (-) | 11.7 (-) | 470 (-) | H:03 | 12 | [W5] [W5b] [W5c] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Carlsbad Palomar Ap (USW00003177) | 5.1 | 2.8 | 3.0 (R) | 74.2 | [N1] |

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Two water districts split Encinitas: San Dieguito Water District serves Leucadia, Old Encinitas, Cardiff and part of New Encinitas, and Olivenhain MWD serves the rest of the city, including Olivenhain. [W4b] [W5c]
2. San Dieguito's water from the R.E. Badger plant averaged 235 ppm hardness in 2025 (13.7 gpg; range 200-280). Olivenhain's 2025 report lists 200 ppm (11.7 gpg), while its website tells dishwasher owners to use values up to about 250 ppm (about 15 gpg). [W4] [W5] [W5b]
3. On Bosch and Thermador's published hardness table, Olivenhain's 2025 reported value (200 ppm) maps to setting H:03, while San Dieguito's 2025 average (235 ppm) and Olivenhain's own 250 ppm guidance both map to H:04. [D1] [D2] [W4] [W5] [W5b]
4. In Cardiff's ZIP, 92007, 61.2% of homes predate 1980 and the median build year is 1977; the ZIP center is 0.6 miles from the ocean. [S1] [S2] [S5]
5. About 78% of the water Olivenhain delivered in 2025 was treated at its own David C. McCollom plant; San Dieguito reports no lead service lines in its system. [W5] [W4]

Doc 04 check: SDWD hardness (doc 04 'verify') = 235 ppm (200-280), 2025. OMWD 'up to ~250 ppm (~15 gpg)' is OMWD's web guidance; the 2025 CCR value is 200 ppm (11.7 gpg). 250 ppm = 14.6 gpg. CZ7 confirmed for 92007 and 92024.

Open items: Street-level SDWD/OMWD boundary not mapped; ask the customer which bill they receive.

### 5.6 Del Mar

Jurisdiction: City of Del Mar; ZCTA 92014 is 49.5% City of San Diego, 27.2% Del Mar, 7.5% Solana Beach, 15.8% outside any place by land area [S3]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92014 | 7 [S6] | CZ7 93.8% [S8] | 1.0 / 0.0 [S5] | 1975 +/-2 [S1] | 68.0% [S2] | 8.3% [S2] | 6,670 | San Diego 49.5%; Del Mar 27.2%; Solana Beach 7.5%; no place 15.8% [S3] | San Diego Miramar Nas 9.5 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| Del Mar city | 1971 +/-4 | 75.4% | 9.7% | 2,550 | [S1] [S2] |

| Community plan area (City of SD) | Share in each ZCTA | CEC zone share | Source |
|---|---|---|---|
| Torrey Pines | 92014 50.5%, 92130 1.3%, 92037 1.0%, 92075 0.5% | CZ7 99.6% | [S9] [S4] [S8] |
| Via De La Valle | 92014 100.0% | CZ7 100.0% | [S9] [S4] [S8] |
| Ncfua Subarea Ii | 92130 68.8%, 92014 31.1% | CZ7 100.0% | [S9] [S4] [S8] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| City of Del Mar (treated by City of San Diego at Miramar) | City of Del Mar | 242 (200-285) | 14.1 (11.7-16.6) | 533 (474-611) | H:04 / H:04 at max | 14 / 16 at max | [W2] [W2b] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| San Diego Miramar Nas (USW00093107) | 9.5 | 6.9 | 20.4 (R) | 80.0 | [N1] |
| Carlsbad Palomar Ap (USW00003177) | 11.6 | 2.8 | 3.0 (R) | 74.2 | [N1] |

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Del Mar buys untreated water from the San Diego County Water Authority and has the City of San Diego treat it at the Miramar plant; Del Mar's 2025 report lists 242 ppm hardness (14.1 gpg; range 200-285) and 533 ppm total dissolved solids. [W2]
2. The city of Del Mar has a median build year of 1971 (margin of error +/-4 years) and 75.4% of its homes were built before 1980 (ACS 2020-2024). [S1] [S2]
3. ZIP 92014 is only 27.2% Del Mar by land area: 49.5% is City of San Diego land, including half of the Torrey Pines community plan area, and 7.5% is Solana Beach. [S3] [S9]
4. The ZIP center is 1.0 mile from the ocean, and no NOAA 1991-2020 temperature normals station lies within 9 miles; the CEC assigns 92014 to climate zone 7. [S5] [N1] [S6]

Doc 04 check: Doc 04 'City of Del Mar / Santa Fe Irrigation District' is wrong: Del Mar's water is SDCWA raw water treated by the City of San Diego at Miramar; SFID serves Solana Beach, not Del Mar. Doc 04 merges Del Mar with Solana Beach; they have different suppliers (Miramar 242 ppm vs Badger 235 ppm). CZ7 confirmed.

Open items: 'Small lots and parking' hypothesis not checked against any dataset. No published HOA contractor rules found for Del Mar.

### 5.7 Solana Beach

Jurisdiction: City of Solana Beach; ZCTA 92075 is 86.0% Solana Beach, 13.3% Encinitas by land area [S3]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92075 | 7 [S6] | CZ7 96.4% [S8] | 0.9 / 0.0 [S5] | 1976 +/-1 [S1] | 72.7% [S2] | 7.2% [S2] | 6,209 | Solana Beach 86.0%; Encinitas 13.3% [S3] | Carlsbad Palomar Ap 9.1 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| Solana Beach city | 1976 +/-1 | 68.8% | 7.2% | 6,624 | [S1] [S2] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| Santa Fe Irrigation District (R.E. Badger Filtration Plant) | Solana Beach (SFID banner); OMWD 2025 UWMP also lists portions of Solana Beach in its service area | 235 (200-280) | 13.7 (11.7-16.4) | 545 (490-640) | H:04 / H:04 at max | 14 / 16 at max | [W3] [W3b] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Carlsbad Palomar Ap (USW00003177) | 9.1 | 2.8 | 3.0 (R) | 74.2 | [N1] |

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Solana Beach is served by Santa Fe Irrigation District, whose 2025 report lists 235 ppm hardness (13.7 gpg; range 200-280) and 545 ppm total dissolved solids from the R.E. Badger plant it co-owns with San Dieguito Water District. [W3] [W3b]
2. 53.2% of homes in ZIP 92075 were built in the 1970s, far above any other ZIP in this study (the next highest is 39.5%), and 72.7% were built before 1980 (ACS 2020-2024). [S2]
3. Santa Fe Irrigation District says its Lake Hodges supply has been unreliable since 2022 because of a California Division of Safety of Dams mandate. [W3]
4. The center of 92075 is 0.9 miles from the ocean; the CEC assigns it to climate zone 7. [S5] [S6]

Doc 04 check: Doc 04 'Del Mar (+ Solana Beach) ... City of Del Mar / SFID' conflates two suppliers: Solana Beach = SFID (plus a small OMWD portion); Del Mar = City of Del Mar/Miramar.

Open items: OMWD's portion of Solana Beach not mapped.

### 5.8 Rancho Santa Fe (incl. Fairbanks Ranch, Santaluz (see jurisdiction note))

Jurisdiction: Unincorporated San Diego County. ZCTA 92067: Rancho Santa Fe CDP 30.0%, Fairbanks Ranch CDP 22.6%, City of San Diego 2.8%, outside any place 44.6% of land; 92091 about 99.7% outside any place [S3]. Santaluz is NOT in Rancho Santa Fe: it is the first-stage development of the City of San Diego's Black Mountain Ranch community plan area [S10], which is 95.9% in ZCTA 92127 (CEC zone 10 by ZIP list) [S9, S6].

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92067 | 7 [S6] | CZ7 82.5%, CZ10 17.5% [S8] | 5.2 / 2.1 [S5] | 1988 +/-3 [S1] | 33.8% [S2] | 28.2% [S2] | 3,831 | Rancho Santa Fe CDP 30.0%; Fairbanks Ranch CDP 22.6%; San Diego 2.8%; no place 44.6% [S3] | Rancho Bernardo 6.3 mi [N1] |
| 92091 | 7 [S6] | CZ7 99.3%, CZ10 0.7% [S8] | 6.3 / 3.2 [S5] | 1987 +/-6 [S1] | 34.6% [S2] | 33.0% [S2] | 748 | -; no place 99.7% [S3] | Rancho Bernardo 6.2 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| Rancho Santa Fe CDP | 1977 +/-7 | 55.1% | 15.9% | 1,204 | [S1] [S2] |
| Fairbanks Ranch CDP | 1992 +/-5 | 6.0% | 27.1% | 1,164 | [S1] [S2] |

| Community plan area (City of SD) | Share in each ZCTA | CEC zone share | Source |
|---|---|---|---|
| Fairbanks Ranch Country Club | 92067 51.9%, 92130 25.4%, 92014 22.7% | CZ7 100.0% | [S9] [S4] [S8] |
| Black Mountain Ranch | 92127 95.9%, 92129 4.1% | CZ10 51.9%, CZ7 48.1% | [S9] [S4] [S8] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| Santa Fe Irrigation District (R.E. Badger Filtration Plant) | Portions of Rancho Santa Fe and Fairbanks Ranch (SFID banner) | 235 (200-280) | 13.7 (11.7-16.4) | 545 (490-640) | H:04 / H:04 at max | 14 / 16 at max | [W3] [W3b] |
| Olivenhain Municipal Water District | All or portions of Rancho Santa Fe, Fairbanks Ranch, Santa Fe Valley, Elfin Forest (OMWD 2025 UWMP) | 200 (-) | 11.7 (-) | 470 (-) | H:03 | 12 | [W5] [W5b] [W5c] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Rancho Bernardo (USC00047248) | 6.3 | 11.4 | 21.0 (E) | 81.5 | [N1] |
| Carlsbad Palomar Ap (USW00003177) | 9.0 | 2.8 | 3.0 (R) | 74.2 | [N1] |

Contractor access and work-hour rules (published):

- Fairbanks Ranch: two main entrances (North and South Fairbanks Ranch); four other gates residents-only; residents schedule guests and vendors through an online system; private 24-hour armed security. [H1]
- Rancho Santa Fe Association Standard Conditions (owner and contractor sign before an Association building permit): workers asked "to respect the limits on the hours of construction"; "Any mechanical equipment and refuse containers must be screened from view"; construction parking may not be a nuisance and not on trails. The specific hours were not found in the October 2023 Regulatory Code text. [H2]
- The Crosby (gated; marketed as "The Crosby Estate at Rancho Santa Fe"; its 2013 guidelines name the County of San Diego as the permitting jurisdiction): nonresidents need a Visitor Pass; gate checks a per-home Authorized Contractor List kept by residents online; construction 7:00 a.m.-6:00 p.m. weekdays, 8:00 a.m.-5:00 p.m. Saturdays, none on Sundays and six holidays; all AC/heating equipment must be screened and sound-insulated, no AC units on roofs or in windows. Documents dated 2008/2013; a later board update relaxing vendor hours appeared in search results but the page now returns 404. [H3] [H4]
- Santaluz: North and South gates off Camino Del Sur; Santaluz Maintenance Association maintains gatehouses and enforces CC&Rs. No published vendor-hour rules found. [H8]
- Unincorporated County: Code 36.408 bars operating construction equipment 7 p.m.-7 a.m., on Sundays, and on Jan 1, last Monday in May, July 4, first Monday in September, fourth Thursday in November and Dec 25. [H7]

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Water around Rancho Santa Fe is split between two agencies: Santa Fe Irrigation District serves portions of Rancho Santa Fe and Fairbanks Ranch (235 ppm hardness in 2025), and Olivenhain MWD serves all or portions of Rancho Santa Fe, Fairbanks Ranch and Santa Fe Valley (200 ppm). [W3b] [W3] [W5c] [W5]
2. Fairbanks Ranch is entered through two main gates, North and South, with four further gates for residents only; residents book vendors in advance through the association's online system. [H1]
3. Before the Rancho Santa Fe Association issues a building permit, owner and contractor sign standard conditions that require mechanical equipment to be screened from view and ask crews to respect construction-hour limits. [H2]
4. Because Rancho Santa Fe is unincorporated, San Diego County Code 36.408 applies: no construction equipment between 7 p.m. and 7 a.m., on Sundays or on six listed holidays. [H7] [S3]
5. Housing age differs sharply between the two Census places: the Fairbanks Ranch CDP has a median build year of 1992 (+/-5) with 6.0% of homes built before 1980, against 1977 (+/-7) and 55.1% in the Rancho Santa Fe CDP (ACS 2020-2024). [S1] [S2]

Doc 04 check: Doc 04 'SFID; parts in OMWD (verify)' confirmed by SFID banner and OMWD UWMP; boundary not mapped. Doc 04 CZ 'verify' = CZ7 for both 92067 and 92091 (17.5% of 92067's area is CZ10 on the CEC map). Doc 04 lists Santaluz as an RSF gated enclave: Santaluz is in the City of San Diego (Black Mountain Ranch CPA), ZIP 92127, CEC zone 10 by ZIP list. Keep it on this page only as a marketing grouping, or move it to the Rancho Bernardo/4S page.

Open items: Santaluz potable water supplier not confirmed (City of San Diego or OMWD; not checked against a service-area map). RSF Covenant construction hours not located in the current Regulatory Code; a 2011 newspaper report cited 7 a.m.-7 p.m. Monday-Saturday, not used. ZIP of The Crosby not verified.

### 5.9 Carlsbad

Jurisdiction: City of Carlsbad (92008, 92009, 92011 essentially all Carlsbad; 92010 includes 0.5% Vista) [S3]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92008 | 7 [S6] | CZ7 93.5% [S8] | 1.5 / 0.0 [S5] | 1980 +/-2 [S1] | 50.9% [S2] | 18.1% [S2] | 13,056 | Carlsbad 99.9% [S3] | Carlsbad Palomar Ap 2.2 mi [N1] |
| 92009 | 7 [S6] | CZ7 100.0% [S8] | 3.9 / 1.9 [S5] | 1991 +/-3 [S1] | 26.5% [S2] | 39.3% [S2] | 17,014 | Carlsbad 99.5%; no place 0.1% [S3] | Carlsbad Palomar Ap 3.0 mi [N1] |
| 92010 | not on list [S6] | CZ7 100.0% [S8] | 3.9 / 1.8 [S5] | 1992 +/-8 [S1] | 16.8% [S2] | 45.7% [S2] | 7,219 | Carlsbad 99.5% [S3] | Carlsbad Palomar Ap 2.6 mi [N1] |
| 92011 | not on list [S6] | CZ7 100.0% [S8] | 1.4 / 0.0 [S5] | 1994 +/-2 [S1] | 17.1% [S2] | 32.5% [S2] | 10,025 | Carlsbad 100.0% [S3] | Carlsbad Palomar Ap 1.8 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| Carlsbad city | 1989 +/-2 | 29.8% | 33.0% | 47,314 | [S1] [S2] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| Carlsbad Municipal Water District: Skinner (imported) | Most of Carlsbad (city says three districts serve Carlsbad: CMWD, OMWD, Vallecitos WD) | 230 (228-232) | 13.4 | 507 | H:04 | 13 | [W6] [W6b] [W6c] |
| Carlsbad Municipal Water District: Carlsbad Desalination Plant | Most of Carlsbad (city says three districts serve Carlsbad: CMWD, OMWD, Vallecitos WD) | 60.5 (54.4-69) | 3.5 | 239 | H:00 | 4 | [W6] [W6b] [W6c] |
| Olivenhain Municipal Water District | Part of Carlsbad (southeast; boundary not mapped) | 200 (-) | 11.7 (-) | 470 (-) | H:03 | 12 | [W5] [W5b] [W5c] |
| Vallecitos Water District | Part of Carlsbad (boundary not mapped) | see San Marcos / Vista rows | - | - | - | - | [W7] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Carlsbad Palomar Ap (USW00003177) | 2.2 | 2.8 | 3.0 (R) | 74.2 | [N1] |

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Three water districts serve Carlsbad: Carlsbad Municipal Water District, Olivenhain MWD and Vallecitos Water District. [W6c]
2. Carlsbad MWD imported 82% of its water in 2025 and the Carlsbad Desalination Plant supplied 18%; the desalinated water averaged 60.5 ppm hardness (3.5 gpg), against 230 ppm (13.4 gpg) for imported water treated at the Skinner plant. [W6]
3. On Bosch and Thermador's hardness table, 60.5 ppm needs no softening (H:00) while 230 ppm calls for H:04, so the two ends of Carlsbad's supply need different dishwasher settings. [D1] [D2] [W6]
4. ZIPs 92010 and 92011 are missing from the CEC's ZIP-to-climate-zone list; the CEC's zone map puts both entirely in zone 7, as the list does for 92008 and 92009. [S6] [S8]
5. NOAA's station at McClellan-Palomar Airport, 2.8 miles from the coast, averages 3.0 days a year at or above 90 F and a July mean high of 74.2 F (1991-2020). [N1]

Doc 04 check: Doc 04 'CMWD; parts OMWD / VWD (verify)' confirmed by the city's water page. CZ7 confirmed for 92008/92009; 92010/92011 not on the CEC list (polygons 100% CZ7).

Open items: District boundaries inside Carlsbad not mapped; CMWD customers can receive Skinner, Twin Oaks or desal water and no blended hardness is published.

### 5.10 Poway

Jurisdiction: City of Poway (88.5% of ZCTA 92064 land) [S3]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92064 | 10 [S6] | CZ10 100.0% [S8] | 14.8 / 10.3 [S5] | 1978 +/-2 [S1] | 55.6% [S2] | 11.9% [S2] | 16,939 | Poway 88.5%; no place 11.4% [S3] | Rancho Bernardo 4.7 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| Poway city | 1978 +/-2 | 55.6% | 11.8% | 16,936 | [S1] [S2] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| City of Poway (Lester J. Berglund WTP) | City of Poway | 218 (214-223) | 12.7 (12.5-13) | 485 (470-500) | H:03 / H:04 at max | 13 / 13 at max | [W12] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Rancho Bernardo (USC00047248) | 4.7 | 11.4 | 21.0 (E) | 81.5 | [N1] |
| Ramona Fire Dept (USC00047228) | 6.3 | 21.2 | 74.9 (R) | 90.3 | [N1] |

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Poway's water is 99.5% imported raw water, treated at the city's Lester J. Berglund plant and stored in Lake Poway; in 2025 imported water averaged 218 ppm hardness (214-223) and Lake Poway water 237 ppm. [W12]
2. 36.6% of homes in ZIP 92064 were built in the 1970s and the median build year is 1978; the City of Poway's figures are similar (1978, 55.6% before 1980) (ACS 2020-2024). [S1] [S2]
3. NOAA's Poway Valley station publishes no temperature normals; the nearest stations that do are Rancho Bernardo (4.7 miles, about 21 days a year at or above 90 F, estimated) and Ramona Fire Department (6.3 miles, 74.9 days). [N1]
4. ZIP 92064 is CEC climate zone 10, and its center is 14.8 miles from the coast. [S6] [S5]

Doc 04 check: CZ10 confirmed (doc 04 'likely'). City of Poway supplier confirmed.

Open items: 'Larger lots and garage appliances' hypothesis not checked.

### 5.11 San Marcos

Jurisdiction: City of San Marcos (78.7% of 92078 and 55.9% of 92069 land; Lake San Marcos CDP 10.2% of 92078) [S3]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92069 | 10 [S6] | CZ10 100.0% [S8] | 10.6 / 7.4 [S5] | 1987 +/-2 [S1] | 37.4% [S2] | 30.6% [S2] | 15,711 | San Marcos 55.9%; no place 44.1% [S3] | Escondido #2 5.4 mi [N1] |
| 92078 | 10 [S6] | CZ10 85.3%, CZ7 14.7% [S8] | 7.9 / 5.2 [S5] | 2000 +/-2 [S1] | 22.6% [S2] | 49.2% [S2] | 19,339 | San Marcos 78.7%; Lake San Marcos CDP 10.2%; Harmony Grove CDP 6.2%; no place 4.8% [S3] | Escondido #2 5.3 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| San Marcos city | 1996 +/-2 | 27.3% | 42.9% | 32,557 | [S1] [S2] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| Vallecitos Water District: Skinner | Most of San Marcos and Lake San Marcos | 230 (-) | 13.4 | 507 | H:04 | 13 | [W7] |
| Vallecitos Water District: Carlsbad Desal | Most of San Marcos and Lake San Marcos | 61 (54-69) | 3.6 | 239 | H:00 | 4 | [W7] |
| Vallecitos Water District: Olivenhain (DCMWTP) | Most of San Marcos and Lake San Marcos | 200 (-) | 11.7 | 470 | H:03 | 12 | [W7] |
| Vallecitos Water District: R.A. Weese | Most of San Marcos and Lake San Marcos | 226 (160-310) | 13.2 | 574 | H:04 / H:05 at max | 13 | [W7] |
| Vista Irrigation District (avg = Escondido-Vista WTP value; range = systemwide) | Portions of San Marcos | 215 (54-310) | 12.6 (3.2-18.1) | 527 (463-631) | H:03 / H:05 at max | 13 / 18 at max | [W8] [W8b] |
| Olivenhain Municipal Water District | Portions of San Marcos (OMWD 2025 UWMP) | 200 (-) | 11.7 (-) | 470 (-) | H:03 | 12 | [W5] [W5b] [W5c] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Escondido #2 (USC00042863) | 5.3 | 13.1 | 53.9 (R) | 87.2 | [N1] |
| Carlsbad Palomar Ap (USW00003177) | 5.7 | 2.8 | 3.0 (R) | 74.2 | [N1] |

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Vallecitos Water District serves most of San Marcos and Lake San Marcos and has received water directly from the Carlsbad desalination plant since 2016; its 2025 report lists hardness by source from 61 ppm (desalinated) to 230 ppm (Skinner), with Weese-plant water ranging up to 310 ppm. [W7]
2. Vista Irrigation District and Olivenhain MWD also serve portions of San Marcos, so three districts' reports can apply within one city. [W8b] [W5c]
3. ZIP 92078 has a median build year of 2000 and 49.2% of homes built since 2000; in 92069 the median is 1987 (ACS 2020-2024). [S1] [S2]
4. San Marcos sits between two very different NOAA stations: Escondido #2, 5.3 miles from the 92078 center, averages 53.9 days a year at or above 90 F, while McClellan-Palomar Airport, 5.7 miles away, averages 3.0 days. [N1]
5. Both ZIPs are CEC climate zone 10, though 14.7% of 92078's area falls in zone 7 on the CEC map. [S6] [S8]

Doc 04 check: Doc 04 'Vallecitos WD (verify)' confirmed as primary; VID and OMWD also serve portions. CZ10 confirmed for 92069 and 92078.

Open items: 'Newer housing (San Elijo Hills)': ZIP-level age confirmed for 92078; San Elijo Hills' ZIP not verified.

### 5.12 Escondido

Jurisdiction: City of Escondido is a minority of each ZCTA by land (92025 35.4%, 92026 22.9%, 92027 20.4%, 92029 28.2%); large unincorporated and City of San Diego (San Pasqual) shares [S3,S9]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92025 | 10 [S6] | CZ10 100.0% [S8] | 15.0 / 12.4 [S5] | 1978 +/-2 [S1] | 56.1% [S2] | 15.8% [S2] | 17,205 | Escondido 35.4%; San Diego 23.3%; no place 40.6% [S3] | San Pasqual Animal Pk 2.5 mi [N1] |
| 92026 | 10 [S6] | CZ10 100.0% [S8] | 13.3 / 10.9 [S5] | 1984 +/-2 [S1] | 38.2% [S2] | 18.8% [S2] | 19,695 | Escondido 22.9%; Hidden Meadows CDP 18.3%; no place 58.4% [S3] | Vista 6.4 mi [N1] |
| 92027 | 10 [S6] | CZ10 100.0% [S8] | 19.4 / 14.1 [S5] | 1978 +/-1 [S1] | 55.6% [S2] | 13.8% [S2] | 17,623 | Escondido 20.4%; San Diego 13.8%; Valley Center CDP 3.8%; no place 62.0% [S3] | San Pasqual Animal Pk 2.7 mi [N1] |
| 92029 | 10 [S6] | CZ10 94.9%, CZ7 5.1% [S8] | 10.3 / 5.7 [S5] | 1985 +/-2 [S1] | 34.3% [S2] | 23.9% [S2] | 8,066 | Escondido 28.2%; Harmony Grove CDP 9.1%; Elfin Forest CDP 9.0%; San Diego 4.7%; Del Dios CDP 1.8%; no place 46.4% [S3] | Escondido #2 3.1 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| Escondido city | 1981 +/-1 | 46.9% | 15.8% | 52,239 | [S1] [S2] |

| Community plan area (City of SD) | Share in each ZCTA | CEC zone share | Source |
|---|---|---|---|
| San Pasqual | 92027 49.4%, 92025 33.6%, 92029 9.1%, 92127 5.2%, 92128 0.9% | CZ10 100.0% | [S9] [S4] [S8] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| City of Escondido (Escondido-Vista WTP) | City of Escondido water service area | 215 (210-230) | 12.6 (12.3-13.4) | 527 (463-631) | H:03 / H:04 at max | 13 / 13 at max | [W9] [W9b] |
| Rincon del Diablo MWD, Improvement District 1 | Parts of Escondido and unincorporated area (ID boundaries not checked) | 230 (-) | 13.4 (-) | - (-) | H:04 | 13 | [W10] |
| Rincon del Diablo MWD, Improvement District A | Parts of Escondido (ID boundaries not checked) | 215 (210-230) | 12.6 (12.3-13.4) | 527 (463-631) | H:03 / H:04 at max | 13 / 13 at max | [W10b] |
| Vista Irrigation District / Vallecitos WD | Portions of Escondido | see San Marcos / Vista rows | - | - | - | - | [W8b] [W7] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Escondido #2 (USC00042863) | 4.5 | 13.1 | 53.9 (R) | 87.2 | [N1] |
| San Pasqual Animal Pk (USC00047874) | 2.5 | 17.4 | 78.2 (R) | 89.7 | [N1] |

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Escondido treats local Lake Henshaw and Lake Wohlford water, plus imported water stored in Dixon Lake, at the Escondido-Vista Water Treatment Plant; hardness averaged 215 ppm in 2025 (210-230), up from 188 ppm (160-210) in 2024. [W9] [W9b]
2. Rincon del Diablo MWD runs two systems in the Escondido area: Improvement District 1 is 100% imported water at 230 ppm (13.5 gpg) and Improvement District A receives Escondido-Vista plant water at 215 ppm (12.6 gpg). [W10] [W10b]
3. NOAA's Escondido #2 station averages 53.9 days a year at or above 90 F, a July mean high of 87.2 F and 1,517 cooling degree days, about 2.5 times the 607 at McClellan-Palomar Airport near the coast (1991-2020). [N1]
4. All four Escondido ZIPs are CEC climate zone 10; the centers of 92025 and 92027 are 15.0 and 19.4 miles from the ocean. [S6] [S5]
5. In 92025 and 92027 the median build year is 1978, and 17.7% of 92027 homes date from the 1960s (ACS 2020-2024). [S1] [S2]

Doc 04 check: Doc 04 'City of Escondido / Rincon del Diablo (verify)' confirmed; also VID and Vallecitos serve portions. CZ10 confirmed for all four ZIPs.

Open items: Valley Center MWD (PWS CA3710026) likely serves unincorporated parts of 92026/92027; not analysed. Rincon ID1/IDA street boundaries not checked.

### 5.13 Oceanside

Jurisdiction: City of Oceanside (92054 99.3%; 92056, 92057 mostly Oceanside); 92058 is 18.7% Camp Pendleton Mainside CDP, 15.7% Camp Pendleton South CDP, 13.1% Oceanside by land [S3]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92054 | 7 [S6] | CZ7 91.0% [S8] | 1.1 / 0.0 [S5] | 1976 +/-1 [S1] | 60.0% [S2] | 13.9% [S2] | 18,472 | Oceanside 99.3% [S3] | Oceanside Muni Ap 1.9 mi [N1] |
| 92056 | 7 [S6] | CZ7 100.0% [S8] | 4.3 / 2.2 [S5] | 1986 +/-2 [S1] | 30.4% [S2] | 14.3% [S2] | 20,678 | Oceanside 100.0% [S3] | Oceanside Muni Ap 3.2 mi [N1] |
| 92057 | 7 [S6] | CZ7 94.1%, CZ10 5.9% [S8] | 7.1 / 3.0 [S5] | 1988 +/-1 [S1] | 25.4% [S2] | 22.8% [S2] | 19,502 | Oceanside 99.8%; no place 0.2% [S3] | Vista 3.4 mi [N1] |
| 92058 | 7 [S6] | CZ7 96.3%, CZ10 1.3% [S8] | 4.8 / 0.0 [S5] | 1994 +/-2 [S1] | 27.1% [S2] | 38.0% [S2] | 15,565 | Camp Pendleton Mainside CDP 18.7%; Camp Pendleton South CDP 15.7%; Oceanside 13.1%; no place 52.5% [S3] | Camp Pendleton Mcas 2.3 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| Oceanside city | 1984 +/-2 | 37.9% | 18.4% | 66,997 | [S1] [S2] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| City of Oceanside: R.A. Weese | City of Oceanside | 226 (160-310) | 13.2 | 574 | H:04 / H:05 at max | 13 | [W11] |
| City of Oceanside: Mission Basin GPF | City of Oceanside | 244 (-) | 14.3 | 457 | H:04 | 14 | [W11] |
| City of Oceanside: SDCWA Skinner | City of Oceanside | 230 (-) | 13.4 | 507 | H:04 | 13 | [W11] |
| City of Oceanside: SDCWA Desal | City of Oceanside | 61 (-) | 3.6 | 239 | H:00 | 4 | [W11] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Oceanside Marina (USC00046377) | 2.3 | 0.2 | 0.5 (S) | 69.9 | [N1] |
| Oceanside Muni Ap (USW00053121) | 1.9 | 2.7 | 4.7 (R) | 76.5 | [N1] |
| Vista (USC00049378) | 3.4 | 8.8 | 18.7 (R) | 78.9 | [N1] |

Contractor access and work-hour rules (published):

- Ocean Hills Country Club (55+): entry gate guarded 24 hours a day, seven days a week. No published contractor hours found. [H5]

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Oceanside draws on three supplies: about 72% is imported raw water treated at the R.A. Weese plant, 18% is bought fully treated from the San Diego County Water Authority, and 10% is brackish Mission Basin groundwater purified by reverse osmosis. [W11]
2. The city says the area south of Oceanside Boulevard usually receives the Water Authority's treated water; elsewhere Weese-plant water averaged 226 ppm hardness in 2025 (range 160-310) and Mission Basin water 244 ppm. [W11]
3. NOAA's Oceanside Marina station, 0.2 miles from the water, averages 0.5 days a year at or above 90 F and a 69.9 F July mean high, the coolest of the 13 stations checked; the Vista station, 3.4 miles from the 92057 center, averages 18.7 days. [N1] [N2]
4. All four Oceanside ZIPs are CEC climate zone 7. [S6]
5. In 92054, 60.0% of homes predate 1980 (median 1976); in 92058, about one-third Camp Pendleton land, 38.0% were built in 2000 or later (ACS 2020-2024). [S1] [S2] [S3]

Doc 04 check: Doc 04 CZ '7 / 10' is wrong: 92054, 92056, 92057 and 92058 are all CZ7 on the official list. City of Oceanside supplier confirmed.

Open items: Whether Rainbow MWD or VID serve fringe parts of Oceanside ZIPs not checked.

### 5.14 Vista

Jurisdiction: City of Vista (92081 85.5%, 92083 86.5%, 92084 22.1% of land; 92084 also 12.3% Bonsall CDP) [S3]

| ZIP | CZ | CZ map share | Coast mi (center / edge) | Median yr built | Pre-1980 | 2000+ | Units | Places (land share) | Nearest NOAA normals |
|---|---|---|---|---|---|---|---|---|---|
| 92081 | 7 [S6] | CZ7 90.4%, CZ10 9.6% [S8] | 5.9 / 4.2 [S5] | 1988 +/-2 [S1] | 16.4% [S2] | 15.8% [S2] | 11,267 | Vista 85.5%; Carlsbad 1.3%; no place 13.2% [S3] | Carlsbad Palomar Ap 3.4 mi [N1] |
| 92083 | 7 [S6] | CZ7 95.2%, CZ10 4.8% [S8] | 6.6 / 4.2 [S5] | 1982 +/-2 [S1] | 44.9% [S2] | 16.6% [S2] | 12,128 | Vista 86.5%; no place 13.2% [S3] | Vista 2.7 mi [N1] |
| 92084 | 7 [S6] | CZ10 62.3%, CZ7 37.7% [S8] | 9.9 / 7.0 [S5] | 1979 +/-2 [S1] | 51.9% [S2] | 13.5% [S2] | 16,015 | Vista 22.1%; Bonsall CDP 12.3%; no place 65.0% [S3] | Vista 2.1 mi [N1] |

| Census place | Median yr built | Pre-1980 | 2000+ | Units | Source |
|---|---|---|---|---|---|
| Vista city | 1985 +/-2 | 37.0% | 15.2% | 33,536 | [S1] [S2] |

| Water supplier | Serves | Hardness mg/L avg (range) | gpg | TDS mg/L | Bosch/Thermador | Miele dH | Source |
|---|---|---|---|---|---|---|---|
| Vista Irrigation District (avg = Escondido-Vista WTP value; range = systemwide) | City of Vista and portions of San Marcos, Escondido, Oceanside and unincorporated county (over 132,000 people) | 215 (54-310) | 12.6 (3.2-18.1) | 527 (463-631) | H:03 / H:05 at max | 13 / 18 at max | [W8] [W8b] |

| NOAA station | Miles from ZIP center | Miles to coast | Days >=90 F (flag) | July mean max F | Source |
|---|---|---|---|---|---|
| Vista (USC00049378) | 2.1 | 8.8 | 18.7 (R) | 78.9 | [N1] |

Unique-angle sentences (public facts; each is false if the city name is swapped):

1. Vista Irrigation District reports 2025 hardness ranging from 54 to 310 mg/L (3.2 to 18.1 grains per gallon) and flags the range for appliances such as dishwashers. [W8]
2. On Bosch and Thermador's hardness table that range runs from H:00 to H:05; Miele's manual says that where hardness fluctuates the machine should be set to the higher value. [D1] [D2] [D3] [W8]
3. The district's local supply is Lake Henshaw water treated at the Escondido-Vista plant, which averaged 215 ppm hardness in 2025. [W8]
4. All three Vista ZIPs are CEC climate zone 7, even though 62.3% of 92084's area falls in zone 10 on the CEC map. [S6] [S8]
5. In 92081, 40.1% of homes were built in the 1980s; NOAA's Vista station, 8.8 miles from the coast, averages 18.7 days a year at or above 90 F (1991-2020). [S2] [N1]

Doc 04 check: Doc 04 'CZ10 (likely)' is wrong: 92081, 92083, 92084 are CZ7 on the official list. VID supplier confirmed for the City of Vista.

Open items: Fringe service by Vallecitos WD (VWD lists portions of Vista) and possibly Rainbow MWD (92084 Bonsall area) not mapped.

## 6. How to use this in the city-page gate (doc 04 section 7.4, doc 07 section 11.2)

- Water, CEC zone, housing age, NOAA heat and access rules are the "local block" facts. Together they supply roughly 150-250 words per page; they do not replace the job, photo and review requirements in doc 07 section 11.2.
- The four City of San Diego pages share one water supplier and one noise code. Keep those shared facts to one sentence each and lead with the facts that differ: the community-plan-to-ZIP splits, housing-age profile, the NOAA station and the CEC map split (Penasquitos, Black Mountain Ranch).
- Dishwasher-setting copy must cite the manual's own unit. For Bosch and Thermador, quote the Clark-degree result (H:xx); for Miele, quote dH and say to use the higher value where the utility gives a range.
- Re-check every water figure each July, when the next CCRs come out. The SD PUD 2025 report is dated 2026-06; Del Mar's own site lagged a year behind the State eAR copy.

## 7. Method and limits

- ACS: api.census.gov now requires a key, so the 2020-2024 5-year table-based summary files were parsed directly (B25034, B25035; GEO_IDs 860Z200US{zcta}, 1600000US06{place}). No 2021-2025 vintage was available on 2026-12-03.
- Geography: 2020 ZCTA polygons from TIGERweb; CEC zone polygons from CEC GIS; City of San Diego community plan polygons from the city's DSD Planning MapServer; overlays in EPSG:3310 with shapely/pyproj. Coast distance uses the two TIGER 2024 coastline segments on the San Diego shore (Channel Islands excluded).
- USPS ZIP lookup could not be run from this environment; ZIP-city names are therefore not verified against USPS.
- Water: 2025-data CCRs from each agency, or from the State Water Board eAR viewer where the agency site lagged or blocked automated access (Del Mar, Oceanside, Poway, Carlsbad). SDWD, Carlsbad and Vallecitos PDFs were read through a rendering fetcher because their sites return 403 to scripts.
- NOAA: nearest-station assignment is straight-line distance from each ZCTA internal point; coastal ZIPs (Del Mar, Solana Beach, Carmel Valley) have no normals station of similar exposure within 7 miles, which the per-city tables state.
- Scratchpad (not in repo): raw files under `city-facts/` (census, cec, geo, cpa, ccr, manuals, noaa, hoa) and scripts `geo1.py`, `rel.py`, `acs.py`, `noaa_dw.py`, `station_coast.py`, `cpa.py`, `build_data.py`, `gen_md.py`.

## 8. Sources

- [S1] ACS 2020-2024 5-year, table B25035 (median year structure built), table-based summary file: https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/5YRData/acsdt5y2024-b25035.dat
- [S2] ACS 2020-2024 5-year, table B25034 (year structure built), table-based summary file: https://www2.census.gov/programs-surveys/acs/summary_file/2024/table-based-SF/data/5YRData/acsdt5y2024-b25034.dat
- [S3] Census 2020 ZCTA to place relationship file: https://www2.census.gov/geo/docs/maps-data/data/rel2020/zcta520/tab20_zcta520_place20_natl.txt
- [S4] Census TIGERweb 2020 ZCTA polygons (internal points, land area): https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/PUMA_TAD_TAZ_UGA_ZCTA/MapServer/7
- [S5] Census TIGER/Line 2024 coastline (distance computed in EPSG:3310): https://www2.census.gov/geo/tiger/TIGER2024/COASTLINE/tl_2024_us_coastline.zip
- [S6] California Energy Commission, Building Climate Zones by ZIP code (xlsx, 2020-04): https://www.energy.ca.gov/sites/default/files/2020-04/BuildingClimateZonesByZIPCode_ada.xlsx
- [S7] CEC Climate Zone Tool, Maps and Information page: https://www.energy.ca.gov/programs-and-topics/programs/building-energy-efficiency-standards/climate-zone-tool-maps-and
- [S8] CEC GIS, California Building Climate Zones polygons (item 549017ee96e341d2bbb3dd0c291a9112): https://cecgis-caenergy.opendata.arcgis.com/datasets/549017ee96e341d2bbb3dd0c291a9112
- [S9] City of San Diego DSD Planning GIS, Community Plan boundaries (layer 2): https://webmaps.sandiego.gov/arcgis/rest/services/DSD/Planning/MapServer/2
- [S10] City of San Diego, Black Mountain Ranch Community Plan page ("The first stage was the 3,690-acre development known as Santaluz"): https://www.sandiego.gov/planning/community-plans/black-mountain-ranch
- [W1] City of San Diego PUD, 2025 Annual Drinking Water Quality Report (published 2026): https://www.sandiego.gov/sites/default/files/2026-06/pud-annual-drinking-water-quality-report-2025.pdf
- [W1b] City of San Diego, Water Quality web page (evergreen text; source of doc 04 figure): https://www.sandiego.gov/public-utilities/water-quality
- [W2] City of Del Mar 2025 CCR, State Water Board eAR viewer (PWS CA3710004): https://ear.waterboards.ca.gov/Home/ViewCCR?PwsID=CA3710004&Year=2025&isCert=false
- [W2b] City of Del Mar CCR page (lists 2024 report) and 2024 report: https://www.delmar.ca.us/DocumentCenter/View/12477
- [W3] Santa Fe Irrigation District, 2025 Water Quality Report: https://www.sfidwater.org/DocumentCenter/View/2050/2025-Water-Quality-Report-Santa-Fe-Irrigation-District-CA-Web
- [W3b] SFID home page banner: "Serving Solana Beach, and portions of Rancho Santa Fe and Fairbanks Ranch": https://www.sfidwater.org/
- [W4] San Dieguito Water District, Annual Drinking Water Quality Report (2025 data): https://www.encinitasca.gov/home/showpublisheddocument/14426/639173020950070000
- [W4b] About San Dieguito Water District (Old Encinitas, Leucadia, Cardiff, portions of New Encinitas): https://www.encinitasca.gov/government/departments/utilities-sdwd/san-dieguito-water-district/about
- [W5] Olivenhain MWD, 2026 CCR (2025 data): https://www.olivenhain.com/wp-content/uploads/2026-CCR-2025-data.pdf
- [W5b] Olivenhain MWD, Potable Water page (dishwasher guidance "up to about 250 PPM ... approximately 15 GPG"): https://www.olivenhain.com/your-water-supplies/potable-water/
- [W5c] Olivenhain MWD, 2025 Urban Water Management Plan (service area): https://www.olivenhain.com/wp-content/uploads/OMWD-2025-Final-UWMP.pdf
- [W6] Carlsbad MWD, 2025 Water Quality Report: https://www.carlsbadca.gov/home/showpublisheddocument/26742/639148805006430000
- [W6b] Carlsbad MWD 2025 CCR, State eAR viewer (PWS CA3710005): https://ear.waterboards.ca.gov/Home/ViewCCR?PwsID=CA3710005&Year=2025&isCert=false
- [W6c] City of Carlsbad Water page ("served by three water districts"): https://www.carlsbadca.gov/departments/utilities/water
- [W7] Vallecitos Water District, 2025 Annual Water Quality Report: https://www.vwd.org/home/showpublisheddocument/16054/639173888512500000
- [W8] Vista Irrigation District, 2026 CCR (2025 data): https://www.vidwater.org/files/f6d11041c/2026+CCR+English+Web+Version.pdf
- [W8b] Vista Irrigation District news release, 25 Mar 2025 (service area): https://www.vidwater.org/vista-irrigation-district-looks-to-fill-board-of-directors-vacancy-march-25-2025
- [W9] City of Escondido, Water Quality Report (2025 data): https://escondido.gov/DocumentCenter/View/9848
- [W9b] City of Escondido, Water Quality Report (2024 data): https://escondido.gov/DocumentCenter/View/9953
- [W10] Rincon del Diablo MWD, 2026 CCR Improvement District 1 (2025 data): https://rinconwater.org/2026ccrid1.pdf
- [W10b] Rincon del Diablo MWD, 2026 CCR Improvement District A (2025 data): https://rinconwater.org/2026ccrida.pdf
- [W11] City of Oceanside 2025 CCR, State eAR viewer (PWS CA3710014): https://ear.waterboards.ca.gov/Home/ViewCCR?PwsID=CA3710014&Year=2025&isCert=false
- [W12] City of Poway 2025 CCR, State eAR viewer (PWS CA3710015): https://ear.waterboards.ca.gov/Home/ViewCCR?PwsID=CA3710015&Year=2025&isCert=false
- [D1] Bosch SHV78B73UC (US) user manual, section 9.1 water hardness table: https://media3.bosch-home.com/Documents/9001964596_A.pdf
- [D2] Thermador DWHD661EFM user manual, water hardness table: https://media3.bsh-group.com/Documents/9001864085_C.pdf
- [D3] Miele G 6830/6835 (US) operating instructions, water hardness: https://us.mieleusa.com/MieleMedia/docs/products/OpIn/manuals_pdf/Dishwashers/English_manuals/Operating_Instructions/G6830_6835_us.pdf
- [D4] Miele G 7106 (en-CA, M.-Nr. 11 859 131) operating instructions, hardness table: https://media.miele.com/downloads/c7/21/00_F61547C6F7151EEDB7BBD8C9070EC721.pdf
- [N1] NOAA NCEI U.S. Climate Normals 1991-2020, annual/seasonal and monthly station files (per-station URLs in stations table): https://www.ncei.noaa.gov/data/normals-annualseasonal/1991-2020/access/
- [N2] NOAA NCEI Normals 1991-2020 documentation (completeness flags S/R/P/E): https://www.ncei.noaa.gov/data/normals-annualseasonal/1991-2020/doc/Normals_ANN_Documentation_1991-2020.pdf
- [H1] Fairbanks Ranch HOA, Safety & Security page: https://members.thefairbanksranch.com/about/security
- [H2] Rancho Santa Fe Association, Standard Conditions handout (adopted 2005, amended 2008): https://www.rsfassociation.org/Files/Library/STANDARDCONDITIONHANDOUT2017V2.PDF
- [H3] The Crosby, Rules & Regulations and Safety Guidelines (April 2008): https://crosbyestate.org/wp-content/uploads/2014/09/Crosby-Rules-Regulations.pdf
- [H4] The Crosby Estate, Design Guidelines (revised 04/2013): https://crosbyestate.org/wp-content/uploads/2014/09/Crosby-Estate-Architectural-Guidelines.pdf
- [H5] Ocean Hills Country Club, Our Amenities page: https://www.oceanhillscountryclub.com/our-amenities
- [H6] San Diego Municipal Code ch. 5 art. 9.5 div. 4 (sections 59.5.0401 sound limits, 59.5.0404 construction noise): https://docs.sandiego.gov/municode/MuniCodeChapter05/Ch05Art09.5Division04.pdf
- [H7] San Diego County Code sec. 36.408 hours of operation of construction equipment: https://codelibrary.amlegal.com/codes/san_diego/latest/sandiego_regs/0-0-0-76086
- [H8] Santaluz community, Location page (North and South gates): https://santaluzcommunity.com/location/
