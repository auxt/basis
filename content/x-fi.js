(()=>{const X=(id,o)=>BASIS.x(id,o);
const bp=(c,y,n,f=1)=>{const cf=100*c/f,r=y/f,N=Math.round(n*f);let p=0;for(let t=1;t<=N;t++)p+=cf/(1+r)**t;return p+100/(1+r)**N};

X('fi1',{
ex:['Reading a bond term sheet','A manufacturer issues **€500m** of 7-year senior secured notes with a **5.25%** coupon paid semiannually. Covenants: net leverage must stay below **4.0×** EBITDA; no new liens on assets (negative pledge); maintain insurance; holders can sell back at **101** on a change of control. Today net debt is **€1,400m** and EBITDA **€400m**.',
[['Coupon per €1,000 bond per period','','1,000 × 5.25% / 2 = €26.25 every six months'],
['Classify the covenants','','Affirmative: maintain insurance\nNegative: leverage cap, negative pledge\nInvestor option: change-of-control put at 101'],
['Covenant headroom today','','Net leverage = 1,400 / 400 = 3.5× vs 4.0× limit'],
['How far can EBITDA fall?','','Breach when EBITDA < 1,400 / 4.0 = €350m ⇒ a 12.5% fall']],
'€26.25 per bond every six months; leverage of 3.5× leaves room for a 12.5% fall in EBITDA before a breach.','Covenant headroom is a key early-warning measure for lenders: tight headroom raises the chance of renegotiation.'],
rw:[['Covenant-lite loans','In recent credit cycles many leveraged loans were issued "covenant-lite", without maintenance tests, leaving lenders fewer early warnings.'],
['Covered bonds','German Pfandbriefe and other covered bonds give investors recourse to both the issuing bank and a ring-fenced pool of mortgages or public loans.'],
['Third-party guarantees','Before 2008, monoline insurers guaranteed many municipal and structured bonds; their downgrades during the crisis removed that external credit enhancement.']],
an:{type:'flow',title:'The parties to a bond issue',intro:'A bond is a contract among several parties.',nodes:[['iss','Issuer',0,45],['tr','Trustee',50,0],['inv','Bondholders',100,45],['col','Collateral pool',50,100]],
steps:[['inv','iss','€500m','Investors lend €500m by buying the notes.'],['iss','col','pledge assets','The issuer pledges assets as security for the notes.'],['tr','iss','monitor covenants','The trustee acts for bondholders and checks covenants such as the 4.0× leverage cap.'],['iss','inv','€26.25 per bond','Every six months the issuer pays coupons; at maturity it repays principal.'],['col','inv','recovery if default','If the issuer defaults, secured holders have a claim on the collateral.']]}});

X('fi2',{
ex:['What is a convertible worth?','A €1,000 convertible bond converts into **20** shares. The share price is **€42**; the same bond without the conversion right would be worth **€900**. Separately, an FRN pays MRR + **150 bp** with MRR at **3.6%**.',
[['Conversion price','','1,000 / 20 = €50 per share'],
['Conversion value today','','20 × 42 = €840'],
['Minimum value','A convertible is worth at least the higher of its straight value and its conversion value.','max(900, 840) = €900 ⇒ trades above 900 because of the option'],
['If the share rises to €60','','Conversion value = 20 × 60 = €1,200: the bond behaves like the shares'],
['The FRN coupon','','3.6% + 1.5% = 5.1% for this period, reset at each date']],
'The convertible is worth at least €900 now; above €45 a share its conversion value exceeds the straight value.','Convertibles give a bond floor with equity upside; issuers pay a lower coupon in return.'],
rw:[['Converts as funding','Fast-growing companies often issue convertibles to borrow at low coupons; some, such as MicroStrategy, have used convertible issues to fund large bitcoin purchases.'],
['Inflation-linked bonds','The US has issued Treasury inflation-protected securities since 1997; the UK has issued index-linked gilts since 1981.'],
['Calls and refinancing','When rates fall, issuers of callable bonds redeem them and refinance more cheaply — the reinvestment risk investors are paid to bear.']],
an:{type:'curve',title:'The convertible\'s value',x:[20,80],y:[600,1700],xl:'share price (€)',yl:'value (€)',s:[{f:()=>900,c:'var(--mute)',d:1,l:'straight bond value',li:10},{f:s=>20*s,c:'#e6261f',d:1,l:'conversion value',li:115},{f:s=>{const a=900,b=20*s;return Math.max(a,b)+60*Math.exp(-Math.abs(b-a)/250)},l:'convertible',li:95}],
beats:[{cap:'The bond floor: without conversion the bond is worth €900.',show:[0]},{cap:'Conversion value is 20 shares × the share price.',show:[1]},{cap:'The convertible is worth at least the higher of the two, plus a premium for the option — largest near the crossover at €45.',show:[2]},{cap:'At €42 a share it trades above €900; at €60 it tracks the €1,200 conversion value.',pt:{s:2,x:42,l:'€42'}}]}});

X('fi3',{
ex:['A government bond auction','A treasury offers **€3.0bn** of 10-year bonds in a single-price auction. Competitive bids: **€1.0bn at 2.95%**, **€1.5bn at 3.00%**, **€1.0bn at 3.02%**, **€0.8bn at 3.05%**.',
[['Fill from the lowest yield','Lower yield = higher price = most aggressive bid.','2.95%: €1.0bn · 3.00%: €1.5bn ⇒ €2.5bn filled'],
['Stop-out yield','€0.5bn remains, taken from the 3.02% bids.','Stop-out yield = 3.02%; those bids are filled 50%'],
['Single price','','All successful bidders receive the stop-out yield of 3.02%'],
['Bid-to-cover ratio','','Total bids 4.3 / offered 3.0 = 1.43']],
'The auction clears at 3.02%; bid-to-cover is 1.43.','Markets read weak bid-to-cover ratios or a stop-out above pre-auction yields as soft demand.'],
rw:[['Single-price auctions','The US Treasury sells its securities through single-price auctions, so all winning bidders get the same yield.'],
['Price transparency','Since 2002 US corporate bond trades have been reported through FINRA\'s TRACE system, giving investors post-trade prices.'],
['Liquidity premiums','On-the-run Treasuries trade at slightly lower yields than older issues because they are easier to trade.']],
an:{type:'bars',title:'Filling the auction',intro:'Bids sorted from the lowest yield up, in € billions. The treasury sells €3.0bn.',items:[['2.95%',1,'€1.0bn bid at 2.95%: filled in full.','#00a05a'],['3.00%',1.5,'€1.5bn at 3.00%: filled in full. €2.5bn sold so far.','#00a05a'],['3.02%',1,'€1.0bn at 3.02%: only €0.5bn left, so half is filled. 3.02% is the stop-out yield.','#e0a100'],['3.05%',.8,'€0.8bn at 3.05%: not filled. Bid-to-cover = 4.3 / 3.0 = 1.43.','#e6261f']]}});

X('fi4',{
ex:['Funding with repo and commercial paper','A dealer finances **€50m** of bonds overnight in the repo market at **3.6%** with a **2%** haircut. A company issues **€100m** of 90-day commercial paper at a **4%** discount rate.',
[['Repo cash raised','','50m × (1 − 0.02) = €49m'],
['Overnight repo interest','','49m × 3.6% × 1 / 360 = €4,900'],
['CP proceeds','Discount basis.','100m × (1 − 0.04 × 90 / 360) = €99m'],
['CP true cost','Add-on yield on what was received.','(100 / 99 − 1) × 360 / 90 = 4.04%'],
['Risks','','Repo: haircut and rate can jump overnight\nCP: rollover risk if the market shuts — hence backup bank lines']],
'The dealer raises €49m for €4,900 a night; the company raises €99m at an effective 4.04%.','Short-term funding is cheap but must be renewed constantly; that renewal risk is what bites in a crisis.'],
rw:[['The 2019 repo spike','In September 2019 US overnight repo rates briefly jumped to several times their usual level, forcing the Federal Reserve to inject liquidity.'],
['Commercial paper in 2008','When a large money market fund "broke the buck" in September 2008, buyers fled commercial paper and issuers had to draw on bank lines.'],
['Investment grade vs high yield','Investment-grade companies borrow with light covenants and tight spreads; high-yield issuers pay more and accept stricter terms.']],
an:{type:'flow',title:'An overnight repo',intro:'A repo is a sale and agreed repurchase — in effect a secured loan.',nodes:[['d','Dealer',0,45],['l','Cash lender',100,45]],
steps:[['d','l','€50m of bonds','Day 1: the dealer delivers €50m of bonds as collateral.'],['l','d','€49m cash','The lender pays €49m: the 2% haircut protects it if the bonds fall in value.'],['d','l','€49,004,900','Day 2: the dealer pays back the cash plus €4,900 of interest…'],['l','d','bonds returned','…and gets its bonds back. Tomorrow it may roll the repo again.']]}});

X('fi5',{
ex:['An inflation-linked government bond and a revenue bond','An inflation-linked bond has par **100** and a real coupon of **1%**, paid annually on the inflation-adjusted principal. Inflation is **4%** in year 1 and **3%** in year 2. Separately, a toll-road revenue bond has net revenue of **€45m** and annual debt service of **€30m**.',
[['Principal after year 1','','100 × 1.04 = 104.00'],
['Year 1 coupon','','1% × 104.00 = 1.04'],
['Year 2','','Principal = 104 × 1.03 = 107.12; coupon = 1.0712'],
['Revenue bond coverage','','DSCR = 45 / 30 = 1.5×'],
['Compare the credits','','The linker is backed by the sovereign\'s taxing power; the revenue bond only by tolls']],
'The linker\'s principal grows to 107.12 after two years; the toll road covers its debt service 1.5 times.','Inflation-linked bonds protect real value; revenue bonds need project-level analysis, not just a view on the government.'],
rw:[['Restructuring a sovereign','Greece\'s 2012 private-sector involvement imposed large losses on private bondholders — one of the biggest sovereign restructurings ever.'],
['Serial defaults','Argentina restructured its foreign bonds again in 2020, its ninth sovereign default.'],
['Municipal distress','Detroit filed for bankruptcy in 2013, the largest US municipal bankruptcy; some general obligation holders recovered less than expected.']],
an:{type:'bars',mode:'waterfall',title:'Indexing the principal',intro:'An inflation-linked bond\'s principal rises with the price index.',items:[['Par',100,'Start with par of 100.'],['Year 1 inflation',4,'4% inflation lifts principal to 104.00.'],['Year 2 inflation',3.12,'3% more lifts it to 107.12.']],total:'Principal',totalCap:'Principal of 107.12; the 1% real coupon is paid on this growing amount.'}});

X('fi6',{
ex:['Pricing a corporate bond between coupon dates','A 5-year corporate bond pays a **4%** coupon semiannually. Its yield to maturity is **5.2%**. Settlement is **60 days** into a **180-day** coupon period.',
[['Per-period terms','','Coupon = 2.00 per 100; rate = 2.6% per half-year; N = 10'],
['Price at the last coupon date','','PV = 2 × [1 − 1.026⁻¹⁰] / 0.026 + 100 / 1.026¹⁰ = 17.41 + 77.36 = 94.78'],
['Full price at settlement','Move it forward by 60/180 of a period.','94.78 × 1.026^(60/180) = 95.59'],
['Accrued interest and flat price','','AI = 2 × 60 / 180 = 0.67\nFlat price = 95.59 − 0.67 = 94.92'],
['Discount or premium?','','Coupon 4% < yield 5.2% ⇒ a discount to par']],
'Full (dirty) price 95.59; quoted (flat) price 94.92; accrued interest 0.67.','The buyer pays the full price; screens quote the flat price so it does not jump on coupon dates.','BA II Plus (bond worksheet): SDT, CPN 4, RDT, RV 100, ACT, 2/Y, YLD 5.2, CPT PRI; AI shows accrued interest.'],
rw:[['Clean quotes','Bond markets quote flat prices; settlement systems add accrued interest automatically.'],
['Matrix pricing','Most corporate bonds trade rarely, so pricing services estimate yields from comparable bonds — a key input to fund NAVs.'],
['Rate shocks','When yields jumped in 2022, long bonds with low coupons fell most, exactly as the price–yield relationship predicts.']],
an:{type:'timeline',title:'A bond is a bundle of cash flows',r:.026,flows:[...Array.from({length:9},(_,i)=>[i+1,2]),[10,102]],total:'Price',xl:'half-years',caps:['Ten semiannual coupons of 2 and the final repayment of 100.','Discount each at 2.6% per half-year (the 5.2% yield).','Their sum, 94.78, is the price at the last coupon date.']}});

X('fi7',{
ex:['Measuring a corporate bond\'s spread','A 5-year corporate bond yields **5.20%** (semiannual basis). Government yields: 4-year **3.80%**, 6-year **4.00%**. The 5-year swap rate is **3.70%**. The bond\'s flat price is **94.78** and its coupon **4%**.',
[['Interpolate the government yield','','5-year ≈ (3.80 + 4.00) / 2 = 3.90%'],
['G-spread','','5.20 − 3.90 = 1.30% = 130 bp'],
['I-spread','','5.20 − 3.70 = 1.50% = 150 bp'],
['Annual-pay equivalent','','(1 + 0.052 / 2)² − 1 = 5.27%'],
['Current yield','','4 / 94.78 = 4.22% — ignores the pull to par']],
'G-spread 130 bp, I-spread 150 bp; annual-pay yield 5.27%.','Spreads isolate the credit and liquidity premium from moves in risk-free rates; always state which benchmark you used.'],
rw:[['Spreads in a panic','In March 2020 corporate bond spreads widened sharply within weeks until central banks stepped in to support credit markets.'],
['Option-adjusted spreads','Mortgage-backed securities and callable bonds are compared on OAS, which strips out the value of embedded options.'],
['Swap spreads','Banks and hedgers often price bonds against swap rates, the I-spread, because they hedge with swaps.']],
an:{type:'curve',title:'Spread over the benchmark',x:[1,10],y:[2.5,6.5],xf:v=>v+'y',yf:v=>v+'%',xl:'maturity',yl:'yield',s:[{f:t=>3.1162+.49326*Math.log(t),l:'government curve',li:118},{f:t=>2.9162+.49326*Math.log(t),c:'#e0a100',d:1,l:'swap curve',li:100}],
beats:[{cap:'The government yield curve is the benchmark: about 3.9% at five years.',show:[0]},{cap:'The swap curve sits a little lower here, about 3.7% at five years.',show:[1]},{cap:'The corporate bond yields 5.20%: 130 bp above the government curve (G-spread) and 150 bp above swaps (I-spread).',mk:[{x:5,y:5.2,l:'corporate bond 5.20%',c:'#e6261f'}],vl:[{x:5,l:'5 years'}]}]}});

X('fi8',{
ex:['A floating-rate note when credit worsens','A 2-year FRN pays MRR + **120 bp** quarterly. MRR is **3.5%**. The issuer\'s credit has weakened: investors now want a discount margin of **150 bp**. Separately, a 91-day T-bill is quoted at a **4.80%** discount rate.',
[['Quarterly coupon','','(3.5% + 1.2%) / 4 = 1.175 per 100'],
['Quarterly discount rate','','(3.5% + 1.5%) / 4 = 1.25%'],
['FRN price','8 quarters.','1.175 × [1 − 1.0125⁻⁸] / 0.0125 + 100 / 1.0125⁸ = 99.43'],
['T-bill price','','100 × (1 − 0.048 × 91 / 360) = 98.79'],
['T-bill bond-equivalent yield','','(100 / 98.79 − 1) × 365 / 91 = 4.93%']],
'The FRN falls to 99.43 because the required margin (150 bp) now exceeds its quoted margin (120 bp); the T-bill yields 4.93% on a bond-equivalent basis.','FRNs remove most interest-rate risk but not credit risk: when spreads widen they fall below par.'],
rw:[['The end of LIBOR','USD LIBOR stopped being published in mid-2023; floating-rate loans and notes moved to SOFR and other risk-free reference rates.'],
['T-bills and money funds','Money market funds hold Treasury bills and commercial paper; their yields follow central-bank policy rates closely.'],
['Bank FRNs','Banks issue floating-rate notes to match floating-rate assets such as loans, keeping their interest-rate gap small.']],
an:{type:'curve',title:'FRN price vs required margin',x:[.5,2.5],y:[97.5,102],xf:v=>Math.round(v*100)+' bp',xl:'discount margin',yl:'price',s:[{f:dm=>{const q=(3.5+1.2)/4,r=(3.5+dm)/400;let p=0;for(let t=1;t<=8;t++)p+=q/(1+r)**t;return p+100/(1+r)**8},l:'FRN price',li:20}],
beats:[{cap:'The price of the FRN depends on the margin investors require.',show:[0],hl:[{y:100,l:'par'}]},{cap:'When the required margin equals the 120 bp quoted margin, the FRN prices at par.',pt:{s:0,x:1.2,l:'120 bp → 100.00'}},{cap:'If investors demand 150 bp, the price falls to 99.43.',pt:{s:0,x:1.5,l:'150 bp → 99.43'}}]}});

const spot=t=>2+.8*Math.log(1+t),fwd=t=>spot(t)+.8*t/(1+t),par=t=>{const n=Math.max(1,Math.round(t));let s=0;for(let k=1;k<=n;k++)s+=1/(1+spot(k)/100)**k;return(1-1/(1+spot(n)/100)**n)/s*100};
X('fi9',{
ex:['Bootstrapping spot rates and finding a forward','Annual-pay par rates are **3.0%** (1 year) and **3.5%** (2 years).',
[['One-year spot','A one-year par bond is a zero over one period.','S₁ = 3.0%'],
['Price the two-year par bond with spot rates','','100 = 3.5 / 1.03 + 103.5 / (1 + S₂)²'],
['Solve for S₂','','103.5 / (1 + S₂)² = 100 − 3.398 = 96.602 ⇒ (1 + S₂)² = 1.07141 ⇒ S₂ = 3.509%'],
['Implied one-year forward, one year ahead','','f₁,₁ = 1.07141 / 1.03 − 1 = 4.02%'],
['Check the order','','Upward slope: forward 4.02% > spot 3.51% > par 3.50%']],
'S₂ = 3.509%; the one-year rate one year forward is 4.02%.','Forward rates are the break-even rates that make rolling one-year bonds equivalent to buying a two-year bond.'],
rw:[['Inverted curves','In 2022–24 short-term rates rose above long-term rates in the US and elsewhere — an inverted curve that implied markets expected rate cuts.'],
['Reading the market\'s expectations','Central banks and traders read implied forward rates to see what path of policy rates the market is pricing.'],
['Pricing swaps','Swap desks bootstrap discount factors from deposits, futures and swaps to price every new swap consistently.']],
an:{type:'curve',title:'Spot, forward and par curves',x:[1,10],y:[2.5,5],xf:v=>Math.round(v)+'y',yf:v=>v+'%',xl:'maturity',yl:'rate',s:[{f:spot,l:'spot',li:110},{f:fwd,c:'#e6261f',d:1,l:'forward',li:100},{f:par,c:'#00a05a',l:'par',li:60}],
beats:[{cap:'An upward-sloping spot curve: zero-coupon yields for each maturity.',show:[0]},{cap:'Forward rates sit above spot rates: each longer spot rate is an average that includes higher future rates.',show:[1]},{cap:'Par rates sit just below spot rates, because coupons paid early are discounted at lower spot rates.',show:[2]}]}});

X('fi10',{
ex:['A 3-year horizon and a 10-year bond','You buy a 10-year **5%** annual-coupon bond at par (yield 5%). Its Macaulay duration is **8.11** years. Immediately, yields rise to **6%** and stay there. Your horizon is **3 years**.',
[['Coupons and reinvestment','Coupons are reinvested at 6%.','5 × (1.06² + 1.06 + 1) = 15.92'],
['Sale price at year 3','A 7-year 5% bond at a 6% yield.','5 × [1 − 1.06⁻⁷] / 0.06 + 100 / 1.06⁷ = 94.42'],
['Horizon value and return','','15.92 + 94.42 = 110.34 ⇒ (110.34 / 100)^(1/3) − 1 = 3.33% a year'],
['Why below 5%?','','Duration gap = 8.11 − 3 = 5.11 > 0: the price loss outweighs the extra reinvestment income'],
['With an 8-year horizon','','Price loss and reinvestment gain roughly offset: about 5% realised']],
'A 3.33% annual return instead of 5%: the short horizon leaves you exposed to price risk.','Match horizon to Macaulay duration to be roughly immunised against a one-off parallel shift.'],
rw:[['Silicon Valley Bank','In 2023 SVB failed after funding long-duration bonds with deposits that could leave at any time: when rates rose, the bonds lost value just as depositors withdrew.'],
['Insurers and pensions','Life insurers and pension funds match the duration of their assets to their liabilities so that rate moves affect both sides equally.'],
['Target-date bond funds','Defined-maturity bond funds hold bonds to a set date, reducing reinvestment and price risk for investors with that horizon.']],
an:{type:'bars',mode:'waterfall',title:'Where the 3-year horizon value comes from',intro:'Per 100 invested, after yields jump from 5% to 6%.',items:[['Invested',100,'You invest 100 in the bond at par.'],['Coupons',15,'Three coupons of 5.'],['Interest on coupons',.92,'Reinvesting them at 6% earns 0.92 more.'],['Price loss',-5.58,'But the bond, now yielding 6%, sells for 94.42: a 5.58 loss.']],total:'Horizon value',totalCap:'Horizon value 110.34: 3.33% a year, below the 5% yield you bought.'}});

X('fi11',{
ex:['Duration and PVBP of a position','You hold **€10m** face of a 10-year **5%** annual-coupon bond yielding **6%**.',
[['Price','','5 × [1 − 1.06⁻¹⁰] / 0.06 + 100 / 1.06¹⁰ = 92.64'],
['Macaulay duration','PV-weighted average time of the cash flows.','8.02 years'],
['Modified duration','','8.02 / 1.06 = 7.57'],
['Estimated change for +50 bp','','−7.57 × 0.005 = −3.78%'],
['PVBP of the position','','Value = 10m × 92.64% = €9.264m\nPVBP = 7.57 × 9.264m × 0.0001 = €7,011 per basis point']],
'Modified duration 7.57; the position loses about €7,011 for each basis point rise in yield.','PVBP lets traders size hedges: selling €7,011 of PVBP in futures would offset small parallel moves.','BA II Plus: duration from the bond worksheet (DUR) gives modified duration directly.'],
rw:[['Hedging with futures','Bond portfolio managers hedge interest-rate risk with futures, sizing the hedge so the futures\' PVBP offsets the portfolio\'s.'],
['Longer and lower','Long zero-coupon bonds have the highest duration; in 2022 some long-dated government bonds fell by more than half from their peaks.'],
['Risk limits','Trading desks set limits in PVBP terms ("DV01"), a simple common language for interest-rate risk.']],
an:{type:'curve',title:'Duration is the slope',x:[2,10],y:[70,125],xf:v=>v+'%',xl:'yield',yl:'price',s:[{f:y=>bp(.05,y/100,10),l:'price',li:105},{f:y=>92.64*(1-7.568*(y-6)/100),c:'#e0a100',d:1,l:'duration line',li:15}],
beats:[{cap:'The price–yield curve of a 10-year 5% bond.',show:[0]},{cap:'At a 6% yield the price is 92.64.',pt:{s:0,x:6,l:'92.64'}},{cap:'Modified duration (7.57) is the slope at that point, as a percentage of price.',show:[1]},{cap:'For small moves the tangent tracks the curve closely; for large moves the curve bends away — that is convexity.',pt:{s:0,x:8,l:'actual at 8%'}}]}});

X('fi12',{
ex:['Adding convexity to the estimate','The same 10-year 5% bond at a 6% yield has modified duration **7.57** and convexity **72.6**. Estimate the price change if yields rise or fall by **200 bp**.',
[['Duration-only estimate for +200 bp','','−7.57 × 0.02 = −15.14%'],
['Convexity adjustment','','+½ × 72.6 × 0.02² = +1.45%'],
['Combined estimate for +200 bp','','−15.14% + 1.45% = −13.69% (actual −13.78%)'],
['For −200 bp','','+15.14% + 1.45% = +16.59% (actual +16.70%)'],
['Portfolio duration','A portfolio is 60% in this bond and 40% in a 2-year bond with duration 1.9.','0.6 × 7.57 + 0.4 × 1.9 = 5.30']],
'About −13.7% for +200 bp and +16.6% for −200 bp; convexity makes gains bigger than losses.','Duration alone overstates losses and understates gains for large moves; convexity fixes most of the error.'],
rw:[['Barbell vs bullet','Two portfolios with the same duration can differ in convexity: a barbell of short and long bonds has more convexity than a bullet of medium bonds.'],
['Paying for convexity','Investors accept slightly lower yields for more convexity, especially when large rate moves seem likely.'],
['Negative convexity','Mortgage-backed securities lose convexity when rates fall, because borrowers refinance — a major source of hedging flows in bond markets.']],
an:{type:'curve',title:'Duration vs duration plus convexity',x:[2,10],y:[70,125],xf:v=>v+'%',xl:'yield',yl:'price',s:[{f:y=>bp(.05,y/100,10),l:'actual',li:105},{f:y=>92.64*(1-7.568*(y-6)/100),c:'#e0a100',d:1,l:'duration only',li:15},{f:y=>92.64*(1-7.568*(y-6)/100+.5*72.57*((y-6)/100)**2),c:'#00a05a',d:1,l:'duration + convexity',li:112}],
beats:[{cap:'The actual price–yield curve.',show:[0],mk:[{x:6,y:92.64,l:'92.64'}]},{cap:'The duration line overstates the loss at higher yields and understates the gain at lower yields.',show:[1]},{cap:'Adding the convexity term bends the estimate toward the actual curve.',show:[2]},{cap:'At +200 bp: duration says −15.1%, with convexity −13.7%; actual −13.8%.',vl:[{x:8,l:'+200 bp'}]}]}});

const callable=y=>{const p=bp(.05,y/100,10),k=1.2;return-Math.log(Math.exp(-k*p)+Math.exp(-k*102))/k};
X('fi13',{
ex:['Effective duration of a callable bond','A callable bond is priced at **101.20**. A pricing model gives **102.10** if the benchmark curve falls 25 bp and **100.25** if it rises 25 bp. A portfolio has key rate durations of **0.5** (2-year), **2.0** (5-year) and **3.0** (10-year).',
[['Effective duration','','(102.10 − 100.25) / (2 × 0.0025 × 101.20) = 1.85 / 0.506 = 3.66'],
['Effective convexity','','(102.10 + 100.25 − 2 × 101.20) / (0.0025² × 101.20) = −0.05 / 0.000633 = −79'],
['Interpret','','Negative convexity: the call caps the price as rates fall'],
['Portfolio effective duration','Sum of key rate durations.','0.5 + 2.0 + 3.0 = 5.5'],
['A 10-year-only move of +20 bp','','≈ −3.0 × 0.002 = −0.60%']],
'Effective duration 3.66 with negative convexity of −79; the portfolio loses about 0.6% if only 10-year rates rise 20 bp.','For bonds with options, only curve-based measures that reprice the option are meaningful.'],
rw:[['Mortgage hedging','Holders of mortgage-backed securities manage negative convexity by buying options or adjusting hedges as rates move.'],
['Liability matching','Pension funds use key rate durations to match the exposure of their liabilities at each point on the curve.'],
['High yield','Empirical duration of high-yield bonds is often lower than their analytical duration, because spreads tend to fall when government yields rise.']],
an:{type:'curve',title:'Straight vs callable bond',x:[2,10],y:[70,125],xf:v=>v+'%',xl:'yield',yl:'price',s:[{f:y=>bp(.05,y/100,10),c:'var(--mute)',d:1,l:'straight bond',li:10},{f:callable,l:'callable bond',li:100}],
beats:[{cap:'A straight bond\'s price keeps rising as yields fall.',show:[0]},{cap:'A callable bond\'s price is capped near the call price of 102: the issuer would redeem it.',show:[1],hl:[{y:102,l:'call price 102'}]},{cap:'Where the cap bites, the curve bends the wrong way — negative convexity.',pt:{s:1,x:3.5,l:'capped'}},{cap:'At higher yields the call is unlikely and the two bonds behave alike.',pt:{s:1,x:8.5,l:'like a straight bond'}}]}});

X('fi14',{
ex:['What is a BB bond\'s spread paying for?','A BB-rated bond has an estimated annual default probability of **2.5%** and expected recovery of **40%**. Its spread is **320 bp**; modified duration **5.5** and convexity **40**. It is then downgraded and its spread widens by **150 bp**.',
[['Expected loss','','2.5% × (1 − 0.40) = 1.5% a year'],
['Rest of the spread','','3.2% − 1.5% = 1.7% for liquidity and risk premium'],
['Price impact of the downgrade','','−5.5 × 0.015 + ½ × 40 × 0.015² = −8.25% + 0.45% = −7.8%'],
['Credit analysis','','Check capacity (cash flow), collateral, covenants and character before relying on the rating']],
'Expected loss explains 150 bp of the 320 bp spread; the downgrade costs about 7.8% in price.','Spread risk — downgrades and market-wide widening — often hurts investors long before any default.'],
rw:[['Fallen angels','In March 2020 Ford lost its investment-grade rating, joining a wave of "fallen angels" whose bonds had to be sold by investment-grade-only funds.'],
['Recovery can be tiny','Lehman Brothers\' senior unsecured bonds recovered only about 9 cents per dollar in the 2008 credit default swap auction.'],
['Ratings lag','Ratings change infrequently; credit spreads and CDS prices usually move first.']],
an:{type:'bars',mode:'waterfall',title:'Decomposing the credit spread',intro:'A 320 bp spread, in percentage points.',unit:'%',items:[['Expected loss',1.5,'Expected loss: 2.5% default probability × 60% loss given default = 1.5%.','#e6261f'],['Risk and liquidity premium',1.7,'The remaining 1.7% compensates for uncertainty and illiquidity.']],total:'Spread',totalCap:'Total spread: 3.2%.'}});

X('fi15',{
ex:['A sovereign scorecard','A country has government debt of **110%** of GDP, a deficit of **5%**, interest costs of **12%** of revenue, reserves covering **3 months** of imports, inflation of **8%** and a central bank under political pressure. **40%** of its debt is in foreign currency.',
[['Fiscal','','High debt, persistent deficit, interest absorbing 12% of revenue: weak'],
['External','','Three months of import cover is thin; 40% foreign-currency debt raises exposure to depreciation'],
['Monetary','','High inflation and weak independence limit policy credibility'],
['Local vs foreign currency','','Foreign-currency debt is the bigger risk: the government cannot print dollars'],
['Overall','','Sub-investment-grade risk with a foreign-currency rating below the local-currency rating']],
'Weak fiscal, external and monetary scores point to a high-yield rating, lowest on foreign-currency debt.','Sovereign analysis combines ability to pay with willingness: institutions and history matter as much as ratios.'],
rw:[['Greece 2012','Greece\'s 2012 bond exchange imposed losses of more than half the face value on private holders.'],
['Argentina','Argentina restructured its foreign-currency bonds in 2020 after its ninth sovereign default.'],
['Sri Lanka','In 2022 Sri Lanka defaulted on its foreign debt as reserves ran out amid a currency and economic crisis.']],
an:{type:'flow',title:'Where a government\'s debt service comes from',intro:'Ability to pay depends on the economy, the budget and access to foreign currency.',nodes:[['ec','Economy',0,45],['gov','Government budget',45,45],['cb','Central bank',45,100],['fx','Foreign currency',45,0],['cr','Creditors',100,45]],
steps:[['ec','gov','taxes','Taxes on a growing, diversified economy fund the budget.'],['gov','cr','local-currency debt service','Local-currency debt is paid from taxes — and in the extreme from money creation.'],['ec','fx','exports','Foreign currency must be earned from exports or borrowed.'],['fx','cr','foreign-currency debt service','Foreign-currency debt depends on reserves and export earnings: the weaker link.'],['cb','gov','monetary credibility','A credible, independent central bank keeps inflation and borrowing costs down.']]}});

X('fi16',{
ex:['Leverage and recovery by seniority','A company has EBITDA of **€250m** and interest of **€50m**. Its debt: senior secured **€400m**, senior unsecured **€300m**, subordinated **€200m**. In a default, the business is worth **€450m**.',
[['Leverage and coverage','','Debt / EBITDA = 900 / 250 = 3.6×\nEBITDA / interest = 250 / 50 = 5.0×'],
['Distribute €450m by priority','','Senior secured: 400 of 400 ⇒ 100% recovery'],
['Next in line','','Senior unsecured: 50 of 300 ⇒ 16.7% recovery'],
['Last','','Subordinated: 0 of 200 ⇒ 0%; equity gets nothing'],
['Ratings implication','','Agencies would notch the secured debt above and the subordinated debt below the issuer rating']],
'Recoveries of 100%, 16.7% and 0% from senior secured down to subordinated.','In high yield, where default is a real possibility, seniority and collateral drive value as much as the default probability.'],
rw:[['A rare equity recovery','Hertz filed for bankruptcy in 2020, but a rebound in used-car prices meant creditors were repaid in full and even shareholders recovered value — an unusual outcome.'],
['Structural subordination','Bank holding companies issue debt designed to absorb losses before operating-bank creditors, a structure regulators use for resolution.'],
['Leverage covenants','Leveraged loans set maximum debt/EBITDA tests, often with EBITDA "adjustments" that analysts scrutinise.']],
an:{type:'bars',title:'Recovery by seniority',intro:'€450m of value distributed in order of priority.',unit:'%',items:[['Senior secured',100,'Senior secured lenders are paid first: €400m, a 100% recovery.','#00a05a'],['Senior unsecured',16.7,'Only €50m is left for €300m of senior unsecured debt: 16.7%.','#e0a100'],['Subordinated',0,'Nothing reaches subordinated debt or equity.','#e6261f']]}});

X('fi17',{
ex:['The economics of a securitisation','A bank originates **€1bn** of auto loans yielding **7%**. It sells them to an SPE that issues senior notes of **€850m** at **4.5%** and mezzanine notes of **€100m** at **7%**; the bank keeps the **€50m** equity tranche. Servicing costs **1%** a year.',
[['Annual interest from the pool','','1,000 × 7% = €70m'],
['Paid to noteholders and servicer','','Senior 850 × 4.5% = 38.25 · mezzanine 100 × 7% = 7.0 · servicing 10.0'],
['Left for the equity tranche (before losses)','','70 − 38.25 − 7 − 10 = €14.75m ⇒ 29.5% on €50m'],
['With 1.5% annual losses','','Losses €15m > €14.75m ⇒ the equity tranche loses money'],
['Why the bank keeps equity','','Risk retention aligns its interests with investors\'']],
'The equity tranche earns €14.75m before losses but turns negative if losses reach 1.5% a year.','Securitisation tranches credit risk: the equity holder is highly leveraged to the pool\'s loss rate.'],
rw:[['Skin in the game','EU rules require originators or sponsors to retain at least 5% of the risk in securitisations.'],
['2008','Poorly underwritten subprime mortgages were securitised and re-securitised; when losses rose, even highly rated tranches suffered.'],
['Auto ABS today','Auto-loan securitisations remain a large, mainstream market, valued by investors for short maturities and strong structures.']],
an:{type:'flow',title:'How a securitisation works',intro:'Loans move off the bank\'s balance sheet into a bankruptcy-remote vehicle.',nodes:[['br','Car buyers',0,45],['bank','Originating bank',33,45],['spe','SPE',66,45],['inv','Investors',100,45],['svc','Servicer',66,100]],
steps:[['bank','br','auto loans','The bank lends to car buyers.'],['bank','spe','€1bn loan pool','It sells the loan pool to a special purpose entity.'],['inv','spe','€950m','Investors buy senior and mezzanine notes; the bank keeps the €50m equity.'],['spe','bank','sale price','The SPE pays the bank, which can lend again.'],['br','svc','monthly payments','Borrowers keep paying; the servicer collects.'],['svc','inv','interest and principal','Cash flows pass through the waterfall to noteholders, senior first.']]}});

X('fi18',{
ex:['Losses through the structure','A **€500m** pool backs senior notes of **€400m** (80%), mezzanine **€75m** (15%) and equity **€25m** (5%). Excess spread of **€10m** is available to absorb losses. Cumulative pool losses reach **€45m** (9%).',
[['Excess spread absorbs first','','45 − 10 = €35m of losses left'],
['Equity tranche','','Absorbs €25m: wiped out'],
['Mezzanine tranche','','Absorbs €10m: loses 10 / 75 = 13.3%'],
['Senior tranche','','No loss: protected by 20% subordination plus excess spread'],
['Senior break-even','','Pool losses would need to exceed 10 + 25 + 75 = €110m (22%) before seniors lose']],
'Equity is wiped out, mezzanine loses 13.3%, senior is untouched.','Credit enhancement — subordination, excess spread, overcollateralisation — determines how much loss each tranche can survive.'],
rw:[['Early amortisation','During 2008–09, some credit card trusts hit performance triggers that would have forced early repayment; sponsors added support to avoid it.'],
['CLOs','Collateralised loan obligations, backed by leveraged loans, are a major buyer of corporate loans; their senior tranches held up through the 2008 and 2020 stresses.'],
['Re-securitisation','Before 2008, CDOs built from mezzanine tranches of subprime securitisations concentrated risk and suffered huge losses.']],
an:{type:'bars',title:'Who absorbs €45m of losses',intro:'Losses are absorbed from the bottom of the structure up (€m).',items:[['Excess spread',10,'Excess spread absorbs the first €10m.','#e0a100'],['Equity',25,'The €25m equity tranche is wiped out.','#e6261f'],['Mezzanine',10,'Mezzanine absorbs the last €10m — a 13.3% loss.','#8e44ad'],['Senior',0,'The senior tranche loses nothing.','#00a05a']]}});

const bal=cpr=>{const smm=1-(1-cpr)**(1/12),r=.005;let B=100;const out=[100];for(let m=1;m<=360;m++){const n=361-m,pay=B*r/(1-(1+r)**-n),sched=pay-B*r;B=Math.max(0,B-sched);B-=B*smm;out.push(B)}return x=>{const i=Math.min(359,Math.floor(x*12)),f=x*12-i;return out[i]+(out[i+1]-out[i])*f}};
X('fi19',{
ex:['Prepayments in the first month','A **€100m** pool of 30-year mortgages at **6%** pays monthly. Compare a prepayment speed of **6% CPR** with **20% CPR** after rates fall.',
[['Scheduled payment and principal','','Payment = 100m × 0.005 / [1 − 1.005⁻³⁶⁰] = €599,551\nInterest = €500,000 ⇒ scheduled principal €99,551'],
['Monthly prepayment rates','','SMM = 1 − (1 − CPR)^(1/12): 6% CPR ⇒ 0.514%; 20% CPR ⇒ 1.842%'],
['Prepayments in month 1','On the balance after scheduled principal.','6% CPR: 99.90m × 0.514% = €513,789\n20% CPR: 99.90m × 1.842% = €1,840,513'],
['Interpret','','Faster prepayment returns principal early, to be reinvested at today\'s lower rates: contraction risk']],
'Month-1 prepayments jump from about €0.51m to €1.84m when CPR rises from 6% to 20%.','MBS investors are short a prepayment option: they get principal back when they least want it and too slowly when rates rise.'],
rw:[['Refinancing waves','When mortgage rates hit record lows in 2020–21, US homeowners refinanced in huge numbers and MBS prepayments surged.'],
['Extension','As rates jumped in 2022–23, prepayments collapsed: MBS lengthened just as their prices fell.'],
['Commercial MBS','Commercial mortgages usually carry prepayment protection such as defeasance or yield maintenance, so CMBS face less prepayment risk.']],
an:{type:'curve',title:'Pool balance under different prepayment speeds',x:[0,30],y:[0,100],xl:'years',yl:'remaining balance (% of original)',s:[{f:bal(0),c:'var(--mute)',d:1,l:'no prepayment',li:80},{f:bal(.06),l:'6% CPR',li:70},{f:bal(.2),c:'#e6261f',l:'20% CPR',li:30}],
beats:[{cap:'With no prepayments, a 30-year mortgage pool amortises slowly at first.',show:[0]},{cap:'At 6% CPR, principal comes back faster.',show:[1]},{cap:'If rates fall and CPR jumps to 20%, most of the pool is repaid within ten years — principal that must be reinvested at lower rates.',show:[2],vl:[{x:10,l:'10 years'}]}]}});
})();
