(()=>{const X=(id,o)=>BASIS.x(id,o);

X('ec1',{
ex:['A wheat farm deciding how much to grow','A farm sells into a competitive market at **€10** a tonne. Its total cost is TC = 100 + 2Q + 0.02Q², so marginal cost MC = 2 + 0.04Q.',
[['Set price equal to marginal cost','A price taker maximises profit where P = MR = MC.','10 = 2 + 0.04Q ⇒ Q = 200 tonnes'],
['Profit at that output','','Revenue = 10 × 200 = 2,000\nCost = 100 + 400 + 800 = 1,300 ⇒ profit = 700'],
['Shutdown point','AVC = 2 + 0.02Q, lowest near Q = 0.','Keep producing in the short run while price > 2'],
['Long run','Profits attract new farms until price falls to minimum ATC.','ATC = 100/Q + 2 + 0.02Q is lowest at Q = √(100/0.02) = 70.7\nMin ATC = 2 + 2√(100 × 0.02) = €4.83']],
'Grow 200 tonnes for a profit of €700 now; competition drives the long-run price toward €4.83, where economic profit is zero.','Under monopoly the same cost curves would give lower output and a higher price, because marginal revenue falls below price.'],
rw:[['Price takers','Grain farmers sell into world markets where no single producer can influence the price — close to perfect competition.'],
['Duopoly in the sky','Large commercial aircraft are dominated by two makers, Airbus and Boeing: a textbook oligopoly where each watches the other\'s pricing and capacity.'],
['Merger review','Competition authorities measure concentration with the HHI. US merger guidelines treat markets above 1,800 as highly concentrated and are wary of mergers that raise the HHI by more than 100 in them.']],
an:{type:'curve',title:'Where a competitive firm produces',x:[0,300],y:[0,16],xl:'output Q (tonnes)',yl:'€ per tonne',s:[{f:q=>2+.04*q,l:'MC',li:85},{f:q=>q<8?NaN:100/q+2+.02*q,c:'#e6261f',l:'ATC',li:118},{f:q=>2+.02*q,c:'var(--mute)',d:1,l:'AVC',li:119}],
beats:[{cap:'Marginal cost rises with output.',show:[0]},{cap:'Average total cost is U-shaped; average variable cost sits below it.',show:[1,2]},{cap:'At a market price of €10 the farm produces where P = MC: 200 tonnes, with price above ATC — an economic profit.',hl:[{y:10,l:'P = €10'}],pt:{s:0,x:200,l:'Q = 200'}},{cap:'Entry pushes the price down to the minimum of ATC, about €4.83 at 71 tonnes: zero economic profit in the long run.',pt:{s:1,x:70.7,l:'min ATC €4.83'}}]}});

X('ec2',{
ex:['Reading the dashboard: where are we in the cycle?','An economist sees: building permits **down three months in a row**; the yield curve **inverted**; manufacturing new orders below 50; unemployment still **low**; unit labour costs **rising**; inventories rising from 1.25 to 1.32 months of sales.',
[['Sort the indicators','','Leading: permits ↓, yield curve inverted, new orders < 50\nCoincident: employment still firm\nLagging: unit labour costs ↑'],
['Inventory signal','A rising inventory-to-sales ratio means sales are slowing faster than production.','1.32 vs 1.25 months of sales: unplanned stock build-up'],
['Combine','Leading indicators have turned down while lagging ones are still rising.','Late expansion, approaching the peak'],
['Portfolio implications','','Favour defensive sectors and higher-quality credit; consider lengthening bond duration ahead of rate cuts']],
'The economy looks late-cycle, near a peak.','No single indicator is reliable: combine them and watch how they change, not just their levels.'],
rw:[['Dating recessions','In the US, the NBER\'s Business Cycle Dating Committee dates peaks and troughs. The 2020 recession lasted just two months, the shortest on record.'],
['The yield curve','An inverted yield curve has preceded most US recessions in recent decades. The 2-year/10-year curve stayed inverted for an unusually long time in 2022–2024.'],
['Credit booms','The 2008 crisis followed a credit boom in housing: easy lending lifted prices, which supported more lending — until it reversed.']],
an:{type:'curve',title:'The four phases',x:[0,10],y:[94,112],yf:()=>'',xl:'years',yl:'real output',s:[{f:x=>100+.8*x+3*Math.sin(x*Math.PI/3.2),l:'output',li:110},{f:x=>100+.8*x,c:'var(--mute)',d:1,l:'trend',li:115}],
beats:[{cap:'Output fluctuates around its long-run trend.',show:[0,1]},{cap:'Expansion: output, jobs and confidence rise.',pt:{s:0,x:.8,l:'expansion'}},{cap:'Peak: capacity is tight and inflation pressure builds.',pt:{s:0,x:1.6,l:'peak'}},{cap:'Contraction: output and employment fall; a deep one is a recession.',pt:{s:0,x:3.6,l:'contraction'}},{cap:'Trough: activity bottoms out before the next recovery.',pt:{s:0,x:4.8,l:'trough'}}]}});

X('ec3',{
ex:['How far does €50bn of spending go?','A government spends an extra **€50bn** on infrastructure. Households spend **75%** of extra disposable income (MPC 0.75) and the tax rate is **20%**.',
[['Leakage per round','Each euro of income is taxed, then part of the rest is spent.','Spent per round = c(1 − t) = 0.75 × 0.8 = 0.6'],
['First rounds','','Round 1: 50 · round 2: 30 · round 3: 18 · round 4: 10.8 …'],
['The multiplier','','k = 1 / [1 − c(1 − t)] = 1 / 0.4 = 2.5'],
['Total effect on GDP','','ΔGDP = 2.5 × 50 = €125bn'],
['What could shrink it','','Crowding out if borrowing lifts rates; Ricardian saving if households expect future taxes; imports leaking demand abroad']],
'Up to €125bn of extra GDP, if crowding out and other leakages are small.','In a recession with idle resources and low rates, multipliers tend to be larger; near full capacity, much of the effect shows up as inflation.'],
rw:[['Pandemic support','In 2020 governments launched huge fiscal packages; the US CARES Act alone was about $2.2 trillion, financed by borrowing.'],
['Automatic stabilisers','Unemployment benefits rise and tax receipts fall automatically in a recession, cushioning demand without new legislation.'],
['When markets push back','The UK\'s September 2022 "mini-budget" of unfunded tax cuts triggered a sharp sell-off in gilts and the pound; most measures were reversed within weeks.']],
an:{type:'bars',mode:'waterfall',title:'The multiplier, round by round',intro:'Each round, 60% of the new income is spent again (MPC 0.75 × 80% after tax). Figures in € billions.',items:[['Round 1',50,'Round 1: the government spends €50bn — that is someone\'s income.'],['Round 2',30,'Round 2: recipients spend 60% of it: €30bn.'],['Round 3',18,'Round 3: €18bn.'],['Round 4',10.8,'Round 4: €10.8bn — each round is smaller.'],['Later',16.2,'All later rounds add up to €16.2bn.']],total:'Total',totalCap:'Total extra GDP: €125bn — a multiplier of 2.5.'}});

X('ec4',{
ex:['Is the central bank tight or loose?','The euro area\'s trend real growth is about **1.2%** and the inflation target **2%**. The policy (deposit) rate is **4.0%**. Separately, broad money grows **6%** a year, real GDP **1.5%**, and velocity is stable.',
[['Estimate the neutral rate','','Neutral ≈ trend real growth + inflation target = 1.2% + 2% = 3.2%'],
['Judge the stance','','4.0% − 3.2% = 0.8 points above neutral ⇒ restrictive'],
['Quantity theory check','With velocity stable, %ΔM ≈ %ΔP + %ΔY.','Implied inflation ≈ 6% − 1.5% = 4.5%'],
['Reconcile','','Money growth above target suggests inflation risk; restrictive rates aim to slow credit and demand']],
'Policy is restrictive by about 0.8 points; money growth implies inflation pressure near 4.5% if velocity holds.','Neutral-rate estimates are uncertain, so central banks watch many indicators rather than one formula.'],
rw:[['The 2022–23 hiking cycle','After inflation surged, the Federal Reserve raised its policy rate from near zero in early 2022 to 5.25–5.50% by mid-2023; the ECB took its deposit rate to 4.0%.'],
['Negative rates','The ECB\'s deposit rate was below zero from 2014 to 2022 — an unconventional attempt to push banks to lend.'],
['Quantitative easing','After 2008 and again in 2020, central banks bought government bonds at scale to lower long-term yields when policy rates could fall no further.']],
an:{type:'flow',title:'How a rate rise travels through the economy',intro:'The central bank moves one short-term rate; the effect spreads through several channels.',nodes:[['cb','Central bank',0,45],['mk','Market interest rates',30,0],['ap','Asset prices',30,45],['fx','Exchange rate',30,90],['dem','Spending and investment',68,45],['inf','Inflation',100,45]],
steps:[['cb','mk','raise policy rate','The central bank raises its policy rate. Interbank and market rates follow.'],['cb','ap','tighter money','Higher rates lower the present value of future cash flows: share and house prices tend to fall.'],['cb','fx','higher yields','Higher yields attract capital, strengthening the currency and making imports cheaper.'],['mk','dem','costlier credit','Borrowing costs rise, so households and firms spend and invest less.'],['ap','dem','wealth effect','Lower asset prices make households feel poorer.'],['fx','dem','net exports ↓','A stronger currency weakens net exports.'],['dem','inf','slack','Weaker demand opens slack, and inflation slows — usually with a lag of a year or more.']]}});

X('ec5',{
ex:['Pricing a sanctions risk into earnings','A European machinery maker earns **15%** of revenue in a country facing possible sanctions. You estimate a **30%** chance of sanctions this year. Base-case EPS is **€4.00**; under sanctions you estimate **€3.10**.',
[['Classify the risk','It is a known, ongoing concern that could escalate suddenly.','Thematic risk with possible event-risk triggers'],
['Assess likelihood, velocity and impact','','Likelihood 30% · velocity high (sanctions take effect fast) · impact −22.5% on EPS'],
['Probability-weight the outcome','','E(EPS) = 0.7 × 4.00 + 0.3 × 3.10 = €3.73'],
['Consider responses','','Scenario-test the valuation, check supply-chain and payment exposure, size the position for the bad case']],
'Expected EPS of €3.73, with a fast-moving downside to €3.10.','High-velocity risks deserve contingency plans prepared in advance; slow ones can be monitored.'],
rw:[['Sanctions in 2022','After Russia\'s invasion of Ukraine, Western governments froze much of Russia\'s central bank reserves and cut several Russian banks off from the SWIFT messaging system.'],
['Technology controls','Since 2022 the US has tightened export controls on advanced semiconductors and chipmaking tools to China, reshaping supply chains for chip companies.'],
['Event risk','The UK\'s June 2016 vote to leave the EU was a scheduled event; sterling fell sharply the next day when the result surprised markets.']],
an:{type:'flow',title:'A sanctions chain',intro:'Geopolitical tools reach portfolios through payment systems, companies and markets.',nodes:[['a','Government A',0,10],['pay','Banks and payment systems',35,10],['b','Country B',70,10],['co','Exporting companies',35,90],['mkt','Markets',100,60]],
steps:[['a','pay','sanctions','Government A imposes financial sanctions: banks must stop processing certain payments.'],['pay','b','access cut','Country B loses access to payment networks and some of its reserves.'],['pay','co','frozen payments','Companies selling into B cannot get paid; revenue is at risk.'],['co','mkt','earnings cut','Analysts cut earnings forecasts; share prices and credit spreads move.'],['b','a','retaliation','B retaliates, for example with export restrictions on key inputs.'],['b','mkt','commodity shock','If B supplies commodities, prices jump globally.']]}});

X('ec6',{
ex:['What a tariff does','A country imports a good at the world price of **€10**. Demand is Qd = 150 − 5P; domestic supply Qs = 5P − 10. It imposes a **€2** tariff.',
[['Before the tariff','','At P = 10: Qd = 100, Qs = 40 ⇒ imports 60'],
['After the tariff','Domestic price rises to 12.','Qd = 90, Qs = 50 ⇒ imports 40'],
['Who gains','','Producers: +(40 + 50)/2 × 2 = +90\nGovernment: 2 × 40 = +80'],
['Who loses','','Consumers: −(100 + 90)/2 × 2 = −190'],
['Deadweight loss','The net loss to the country.','−190 + 90 + 80 = −20\n(two triangles: ½ × 10 × 2 + ½ × 10 × 2)']],
'Imports fall from 60 to 40, and the country loses €20 overall: consumers\' losses exceed producers\' and government gains.','Tariffs redistribute from consumers to producers and the state, and destroy value through inefficient production and lost consumption.'],
rw:[['Steel tariffs','In 2018 the US imposed tariffs of 25% on steel and 10% on aluminium imports, raising prices for domestic users of metal.'],
['Customs union and single market','EU members share a common external tariff and, through the single market, free movement of goods, services, capital and people.'],
['New trade agreements','The USMCA replaced NAFTA in 2020, with tighter rules of origin for cars.']],
an:{type:'curve',title:'A tariff on the supply-and-demand diagram',x:[0,150],y:[0,30],xl:'quantity',yl:'price (€)',s:[{f:q=>30-.2*q,l:'demand',li:130},{f:q=>2+.2*q,c:'#e6261f',l:'domestic supply',li:125}],
beats:[{cap:'Domestic demand and domestic supply.',show:[0,1]},{cap:'At the world price of €10, consumers buy 100, domestic firms make 40: imports are 60.',hl:[{y:10,l:'world price €10'}],mk:[{x:40,y:10,l:'40'},{x:100,y:10,l:'100'}]},{cap:'A €2 tariff lifts the domestic price to €12: domestic output rises to 50, consumption falls to 90, imports to 40.',hl:[{y:12,l:'with tariff €12',c:'#e6261f'}],mk:[{x:50,y:12,l:'50',c:'#e6261f'},{x:90,y:12,l:'90',c:'#e6261f'}]},{cap:'The two shaded triangles are the deadweight loss: €20 of value lost to inefficient production and forgone consumption.',area:{s:1,a:40,b:50,y0:12,c:'#e6261f'}},{cap:'Both triangles: over-production on the left, lost consumption on the right.',area:{s:0,a:90,b:100,y0:12,c:'#e6261f'}}]}});

X('ec7',{
ex:['Financing a current account deficit','A country with GDP of **€500bn** runs a current account deficit of **3%** of GDP. Net foreign direct investment inflows are **€5bn**, net portfolio inflows **€12bn**, and the central bank adds **€2bn** to its reserves.',
[['Size the deficit','','3% × 500 = €15bn'],
['Tally the financial account','Reserve accumulation is an outflow.','+5 (FDI) + 12 (portfolio) − 2 (reserves) = +€15bn'],
['Check the identity','','Current account −15 + financial account +15 = 0'],
['Judge the quality of financing','','Most of it (€12bn) is portfolio money that can leave quickly; only €5bn is longer-term FDI'],
['Vulnerability','','A sudden stop in portfolio inflows would force a weaker currency, higher rates or reserve sales']],
'The €15bn deficit is fully financed, but mainly by flighty portfolio inflows.','Analysts care not just whether a deficit is financed but how: FDI is sticky, short-term portfolio and bank flows are not.'],
rw:[['The 1997 Asian crisis','Thailand had pegged the baht and relied on short-term foreign borrowing. When inflows reversed in 1997 it was forced to float, and the crisis spread across the region.'],
['A peg abandoned','On 15 January 2015 the Swiss National Bank dropped its 1.20 minimum for EUR/CHF; the franc jumped sharply within minutes.'],
['A long-lived currency board','Hong Kong has linked its dollar to the US dollar since 1983 through a currency board backed by foreign reserves.']],
an:{type:'flow',title:'The balance of payments in motion',intro:'Every euro spent abroad must be matched by a euro of financing.',nodes:[['dom','Domestic economy',0,45],['row','Rest of the world',100,45],['cb','Central bank reserves',50,100]],
steps:[['dom','row','imports €','Residents buy more from abroad than they sell: money flows out on the current account.'],['row','dom','exports €','Exports bring some money back, but less than imports: a €15bn deficit.'],['row','dom','FDI +5','Foreign firms build factories here: a sticky €5bn inflow.'],['row','dom','portfolio +12','Foreign investors buy local bonds and shares: €12bn, which can leave quickly.'],['dom','cb','reserves +2','The central bank adds €2bn to reserves, recorded as an outflow. The accounts balance.']]}});

X('ec8',{
ex:['A German exporter hedges a dollar receivable','A German machine maker will receive **$2,000,000** from a US customer in **three months**. Spot EUR/USD is **1.0850**. Three-month rates: USD **5.30%**, EUR **3.80%** (annualised, simple interest).',
[['Forward rate by covered interest parity','EUR is the base currency; USD the price currency.','F = 1.0850 × (1 + 0.0530 × 0.25) / (1 + 0.0380 × 0.25) = 1.0850 × 1.01325 / 1.0095 = 1.0890'],
['Forward points','','(1.0890 − 1.0850) × 10,000 ≈ +40 points: the euro trades at a forward premium'],
['Euros locked in','The exporter sells dollars forward.','2,000,000 / 1.0890 = €1,836,496'],
['Compare with converting at today\'s spot','','2,000,000 / 1.0850 = €1,843,318 — but that rate is not available for a payment in three months'],
['A cross rate','USD/CHF is 0.8800.','EUR/CHF = 1.0850 × 0.8800 = 0.9548']],
'The exporter locks in €1,836,496, giving up about €6,800 versus today\'s spot to remove all currency risk.','The forward is not a forecast: it simply reflects the interest-rate gap. The higher-yielding dollar trades at a forward discount to the euro.'],
rw:[['Long hedge books','Exporters with big dollar revenues, such as aircraft makers, hedge years of expected dollar income with forwards to stabilise their euro earnings.'],
['The yen carry trade','Investors borrow in low-yielding currencies such as the yen to invest in higher-yielding ones. When the yen strengthened sharply in August 2024, many of these trades were unwound at once.'],
['A huge market','The BIS triennial survey put global FX turnover at about $7.5 trillion a day in April 2022, with FX swaps the largest instrument.']],
an:{type:'flow',title:'A forward hedge, today and in three months',intro:'The exporter fixes the exchange rate today for a payment that arrives later.',nodes:[['us','US customer',0,10],['de','German exporter',50,10],['bk','Bank',100,10],['de3','Exporter in 3 months',50,90],['bk3','Bank in 3 months',100,90]],
steps:[['de','us','invoice $2m','The exporter ships machines and invoices $2,000,000, due in three months.'],['de','bk','sell $ forward','Today it agrees with its bank to sell $2,000,000 in three months at 1.0890. No money changes hands yet.'],['us','de3','$2,000,000','Three months later the customer pays the dollars.'],['de3','bk3','$2,000,000','The exporter delivers the dollars to the bank under the forward.'],['bk3','de3','€1,836,496','The bank pays €1,836,496 — whatever the spot rate is that day.']]}});
})();
