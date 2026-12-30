// Which shapes of the Natural Earth 1:50m countries layer count as countries in the map game
// (see "Map games" in CLAUDE.md): the 193 member states of the United Nations plus its two
// observer states (the Holy See, VAT, and Palestine, PSX), keyed on Natural Earth's ADM0_A3. Every
// other shape (dependencies, disputed and indeterminate areas, Antarctica) is drawn but never asked
// about, and a tap on one is not graded. scripts/import-maps.mjs throws unless all 195 are found.
// South Sudan is SDS and Palestine PSX in Natural Earth (not the ISO codes SSD and PSE).
export const UN_MEMBERS = `
AFG ALB DZA AND AGO ATG ARG ARM AUS AUT AZE BHS BHR BGD BRB BLR BEL BLZ BEN BTN BOL BIH BWA BRA
BRN BGR BFA BDI CPV KHM CMR CAN CAF TCD CHL CHN COL COM COG CRI CIV HRV CUB CYP CZE PRK COD DNK
DJI DMA DOM ECU EGY SLV GNQ ERI EST SWZ ETH FJI FIN FRA GAB GMB GEO DEU GHA GRC GRD GTM GIN GNB
GUY HTI HND HUN ISL IND IDN IRN IRQ IRL ISR ITA JAM JPN JOR KAZ KEN KIR KWT KGZ LAO LVA LBN LSO
LBR LBY LIE LTU LUX MDG MWI MYS MDV MLI MLT MHL MRT MUS MEX FSM MCO MNG MNE MAR MOZ MMR NAM NRU
NPL NLD NZL NIC NER NGA MKD NOR OMN PAK PLW PAN PNG PRY PER PHL POL PRT QAT KOR MDA ROU RUS RWA
KNA LCA VCT WSM SMR STP SAU SEN SRB SYC SLE SGP SVK SVN SLB SOM ZAF SDS ESP LKA SDN SUR SWE CHE
SYR TJK THA TLS TGO TON TTO TUN TUR TKM TUV UGA UKR ARE GBR TZA USA URY UZB VUT VEN VNM YEM ZMB
ZWE`.trim().split(/\s+/);
export const UN_OBSERVERS = ['VAT', 'PSX'];
