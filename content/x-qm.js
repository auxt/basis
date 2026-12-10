(()=>{const X=(id,o)=>BASIS.x(id,o);
const phi=(x,m=0,s=1)=>Math.exp(-(((x-m)/s)**2)/2)/(s*Math.sqrt(2*Math.PI));
const Phi=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};

X('qm1',{
ex:['A year in a dividend share','You buy shares in a European utility at **€20.00** each. During the year it pays a **€0.90** dividend; at year end the price is **€21.10**. Inflation was 2.5%. The next year the price falls to €19.50 and the dividend is €0.95.',
[['Split the first-year return into parts','Price return and income return are measured against what you paid.','Price return = (21.10 − 20.00) / 20.00 = 5.5%\nIncome return = 0.90 / 20.00 = 4.5%'],
['Add them for the holding period return','','HPR = (21.10 − 20.00 + 0.90) / 20.00 = 2.00 / 20.00 = 10.0%'],
['Strip out inflation','Use the exact relationship, not subtraction.','Real return = 1.100 / 1.025 − 1 = 7.32%'],
['Measure year two from the new starting price','Each period\'s return uses that period\'s starting value.','HPR₂ = (19.50 − 21.10 + 0.95) / 21.10 = −0.65 / 21.10 = −3.08%'],
['Link the two years','Compound, do not add.','Two-year HPR = 1.100 × (1 − 0.0308) − 1 = 6.61%']],
'10.0% in year one (7.32% real), −3.08% in year two, 6.61% over both years.','Adding the yearly returns (10.0 − 3.1 = 6.9%) would overstate the result, because the year-two loss applied to a larger amount.'],
rw:[['Total return vs price indexes','Index providers publish price indexes and total return indexes. Over long periods the gap is large: for broad equity markets, reinvested dividends account for a substantial part of long-run total return.'],
['When coupons are not enough','In 2022, rising yields pushed bond prices down so far that coupon income could not make up for it: the US investment-grade bond market lost about 13% that year, one of its worst years on record.'],
['Fund factsheets','Funds report net total returns: price change plus reinvested income, after fees. Comparing a fund\'s price chart alone with its benchmark\'s total return understates the fund.']],
an:{type:'bars',mode:'waterfall',unit:'€',title:'Building a holding period return',intro:'Start with what you paid for one share.',items:[['Price paid',20,'You start with €20.00 per share.'],['Price gain',1.1,'The price rises by €1.10: a price return of 5.5%.'],['Dividend',.9,'The dividend adds €0.90: an income return of 4.5%.']],total:'Year end',totalCap:'You end with €22.00 of value per €20.00 invested: a total return of 10%.'}});

X('qm2',{
ex:['A saver who added money at the wrong time','Ana invests **€10,000** in a fund. In year 1 the fund returns **+15%**. Encouraged, she adds **€20,000** at the end of year 1. In year 2 the fund returns **−10%**.',
[['Track the account value','','End of year 1: 10,000 × 1.15 = 11,500\nAfter adding 20,000: 31,500\nEnd of year 2: 31,500 × 0.90 = 28,350'],
['Time-weighted return: link the fund\'s own returns','Cash flows are ignored; only the fund\'s performance counts.','TWR = (1.15 × 0.90)^(1/2) − 1 = 1.035^(1/2) − 1 = +1.73% a year'],
['Money-weighted return: find the IRR of Ana\'s cash flows','Money in is negative, the ending value is positive.','−10,000 − 20,000/(1 + r) + 28,350/(1 + r)² = 0'],
['Solve','Let x = 1 + r: 10,000x² + 20,000x − 28,350 = 0.','x = [−2 + √(4 + 11.34)] / 2 = 0.9583 ⇒ r = −4.17% a year']],
'The fund earned +1.73% a year (time-weighted); Ana earned −4.17% a year (money-weighted).','The manager did not control Ana\'s timing, so the manager is judged on the time-weighted return. Ana\'s own experience is the money-weighted return: most of her money was invested during the bad year.','BA II Plus: CF, 2ND CLR WORK, CF0 = −10000, C01 = −20000, C02 = 28350, IRR CPT → −4.17'],
rw:[['The behaviour gap','Morningstar\'s annual "Mind the Gap" study compares funds\' time-weighted returns with their investors\' money-weighted returns. Investors typically earn less than the funds they hold, mostly because they buy after strong runs and sell after falls.'],
['Private equity reports IRR','Private equity managers decide when to call and return capital, so their performance is reported as a money-weighted IRR, alongside multiples of invested capital.'],
['Performance standards','Industry presentation standards require time-weighted returns for portfolios where the manager does not control external cash flows.']],
an:{type:'timeline',title:'The money-weighted return sets PV to zero',r:-.0416845,flows:[[0,-10000],[1,-20000],[2,28350]],unit:'€',caps:['Ana\'s cash flows: €10,000 in, €20,000 more in, €28,350 out at the end.','Discount each flow at the money-weighted return of −4.17% (a negative rate makes later flows grow when moved back).','The present values sum to zero: that is what makes −4.17% her IRR.'],total:'Sum of PVs'}});

X('qm3',{
ex:['Did the manager beat the benchmark — and at what risk?','A European equity fund and its benchmark returned, over four years: fund **12%, −4%, 18%, 6%**; benchmark **10%, −6%, 15%, 7%**. The risk-free rate is 2%.',
[['Active return each year','Fund minus benchmark.','2%, 2%, 3%, −1% ⇒ mean active return = 1.5%'],
['Tracking error','Sample standard deviation of active returns.','Deviations: 0.5, 0.5, 1.5, −2.5 ⇒ squares sum to 9\nTE = √(9 / 3) = 1.73%'],
['Information ratio','','IR = 1.5 / 1.73 = 0.87'],
['Sharpe ratios','Fund: mean 8%, sd 9.38%. Benchmark: mean 6.5%, sd 8.96%.','Fund Sharpe = (8 − 2) / 9.38 = 0.64\nBenchmark Sharpe = (6.5 − 2) / 8.96 = 0.50']],
'The fund added 1.5% a year with tracking error of 1.73% (IR 0.87) and a higher Sharpe ratio than the benchmark.','Four years is far too short to be confident it was skill; the hypothesis-testing module shows why.'],
rw:[['Index funds measure tracking','ETFs tracking indexes such as the MSCI World publish their tracking difference and tracking error; low values show the fund delivers the index faithfully.'],
['Price-weighted vs cap-weighted','The Dow Jones Industrial Average is price-weighted, so a high-priced share moves it most; the S&P 500 is weighted by float-adjusted market capitalisation.'],
['Benchmark misfit','A small-cap manager judged against a large-cap index can look brilliant or terrible for reasons unrelated to skill — which is why a benchmark must be appropriate and set in advance.']],
an:{type:'bars',unit:'%',title:'Active return, year by year',intro:'Active return = fund return − benchmark return.',items:[['Year 1',2,'Year 1: 12% vs 10% — two points ahead.'],['Year 2',2,'Year 2: −4% vs −6% — losing less is still active return.'],['Year 3',3,'Year 3: 18% vs 15%.'],['Year 4',-1,'Year 4: 6% vs 7% — one point behind. Mean 1.5%, tracking error 1.73%, information ratio 0.87.','#e6261f']]}});

X('qm4',{
ex:['Paying for a flat','You borrow **€250,000** to buy a flat. The loan runs **25 years** at **4.2%** a year, repaid in equal **monthly** instalments.',
[['Convert to monthly terms','','Periodic rate i = 4.2% / 12 = 0.35%; N = 25 × 12 = 300'],
['Solve for the payment','The loan is the present value of 300 payments.','PMT = 250,000 × 0.0035 / [1 − 1.0035⁻³⁰⁰] = 875 / 0.64942 = €1,347.39'],
['Total cost of borrowing','','Total paid = 1,347.39 × 300 = €404,217\nInterest = 404,217 − 250,000 = €154,217'],
['Balance after five years','The remaining balance is the PV of the 240 payments still due.','Balance = 1,347.39 × [1 − 1.0035⁻²⁴⁰] / 0.0035 = €218,531'],
['How much principal was repaid?','','250,000 − 218,531 = €31,469 of principal in 60 payments totalling €80,843']],
'A monthly payment of €1,347.39; after five years €218,531 is still owed.','Early payments are mostly interest. That is why overpaying early in a mortgage saves so much interest.','BA II Plus: N 300, I/Y 0.35, PV 250000, FV 0, CPT PMT → −1,347.39. For the balance: N 240, CPT PV.'],
rw:[['Mortgages and car loans','Every amortising loan schedule — mortgage, car loan, student loan — is an annuity solved for its payment.'],
['Lottery lump sum or annuity','Large lotteries let winners take an annual annuity or a smaller cash lump sum; the lump sum is roughly the present value of the annuity at prevailing interest rates.'],
['Pension saving','Saving €300 a month for 40 years at 5% grows to about €458,000 with monthly compounding — most of it from compounding, not contributions.']],
an:{type:'timeline',title:'Discounting an annuity',r:.06,flows:[[1,1000],[2,1000],[3,1000],[4,1000],[5,1000]],unit:'€',total:'PV',caps:['An ordinary annuity: €1,000 at the end of each of the next five years.','Discount each payment at 6%: €943.40, €890.00, €839.62, €792.09 and €747.26.','Their sum is the annuity\'s present value: €4,212.36.']}});

X('qm5',{
ex:['Describing five years of a share\'s returns','A share returned **22%, −8%, 15%, 30% and −14%** over five years. Your target return is 0%.',
[['Mean and median','','Mean = (22 − 8 + 15 + 30 − 14) / 5 = 9%\nMedian (sorted −14, −8, 15, 22, 30) = 15%'],
['Sample standard deviation','','Deviations: 13, −17, 6, 21, −23 ⇒ squares sum to 1,464\nVariance = 1,464 / 4 = 366; σ = 19.13%'],
['Coefficient of variation','','CV = 19.13 / 9 = 2.13 units of risk per unit of return'],
['Downside deviation below 0%','Count only the shortfalls.','(−8)² + (−14)² = 260; √(260 / 4) = 8.06%'],
['Read the shape','Mean below median suggests a longer left tail.','Mean 9% < median 15% ⇒ hint of negative skew']],
'Mean 9%, median 15%, standard deviation 19.13%, CV 2.13, downside deviation 8.06%.','Five observations are too few to measure skewness reliably; the point is how each statistic answers a different question about risk.'],
rw:[['Fat tails in real markets','On 19 October 1987 the Dow Jones fell 22.6% in one day — an event a normal distribution fitted to daily returns would treat as practically impossible.'],
['Strategies with negative skew','Selling options or insurance-like strategies earn small, steady gains and occasionally suffer large losses: high average returns can hide a dangerous left tail.'],
['Sortino ratio','Many fund analysts use downside deviation instead of standard deviation, through the Sortino ratio, because investors mind losses more than upside surprises.']],
an:{type:'curve',title:'Normal, fat-tailed and skewed',x:[-5,5],y:[0,.55],yf:()=>'',xl:'standard deviations from the mean',s:[{f:x=>phi(x),l:'normal',li:70},{f:x=>.8*phi(x,0,.8)+.2*phi(x,0,1.8),c:'#e6261f',l:'fat-tailed',li:52},{f:x=>2*phi(x)*Phi(-4*x),c:'#00a05a',l:'negatively skewed',li:40}],
beats:[{cap:'A normal distribution: symmetric, mean = median = mode, kurtosis 3.',show:[0]},{cap:'A fat-tailed (leptokurtic) distribution with a similar spread: more weight in the middle and in the extremes.',show:[1],area:{s:1,a:-5,b:-2.5,c:'#e6261f'}},{cap:'A negatively skewed distribution: a long left tail, so the mean sits below the median. Large losses are more likely than large gains.',show:[2]}]}});

X('qm6',{
ex:['Which portfolio for a cautious pension fund?','A pension fund wants to minimise the chance of a negative year. Portfolio A: expected return **7%**, σ **12%**. Portfolio B: expected return **5%**, σ **6%**. Assume normal returns.',
[['Safety-first ratios with a 0% threshold','','SF_A = (7 − 0) / 12 = 0.58\nSF_B = (5 − 0) / 6 = 0.83'],
['Choose the higher ratio','It gives the lowest probability of falling below the threshold.','B has the higher SF ratio'],
['Probability of a loss','Standardise and read the normal table.','A: z = −0.58 ⇒ P(R < 0) ≈ 28.0%\nB: z = −0.83 ⇒ P(R < 0) ≈ 20.2%'],
['A 95% range for A','','7% ± 1.96 × 12% = −16.5% to 30.5%']],
'Portfolio B: about a 20% chance of a negative year versus 28% for A, despite its lower expected return.','Safety-first changes the question from "highest return" to "least chance of missing a floor".'],
rw:[['Value at risk','Banks and asset managers report VaR: the loss that should be exceeded only rarely. Many models start from normal or lognormal assumptions, then adjust for fat tails.'],
['Option pricing','The Black–Scholes model assumes lognormal share prices — prices cannot go negative and are right-skewed.'],
['Target-date funds','Funds approaching their target date reduce equity risk, lowering shortfall risk for savers about to retire.']],
an:{type:'curve',title:'Shortfall probability',x:[-30,40],y:[0,.072],yf:()=>'',xf:v=>v+'%',xl:'annual return',s:[{f:x=>phi(x,7,12),l:'A: 7%, σ 12%',li:75},{f:x=>phi(x,5,6),c:'#00a05a',l:'B: 5%, σ 6%',li:56}],
beats:[{cap:'Portfolio A: higher expected return, wider spread.',show:[0],vl:[{x:0,l:'0%'}]},{cap:'The shaded area is A\'s chance of a loss: about 28%.',area:{s:0,a:-30,b:0}},{cap:'Portfolio B: lower return but much narrower. Its chance of a loss is about 20% — the safety-first choice.',show:[1],area:{s:1,a:-30,b:0,c:'#00a05a'}}]}});

X('qm7',{
ex:['Is the manager skilled?','A manager\'s **36** monthly active returns average **0.40%** with a standard deviation of **1.5%**. Test at 5% whether the true mean active return is above zero.',
[['Hypotheses','The claim to prove goes in the alternative.','H₀: μ ≤ 0   Hₐ: μ > 0 (one-tailed)'],
['Test statistic','','SE = 1.5 / √36 = 0.25%\nt = 0.40 / 0.25 = 1.60'],
['Critical value and decision','df = 35, one-tailed 5%: t ≈ 1.69.','1.60 < 1.69 ⇒ fail to reject H₀'],
['Confidence interval','A 95% two-sided interval tells the same story.','0.40 ± 2.03 × 0.25 = −0.11% to 0.91%'],
['What if the record were 100 months?','Same mean and spread, larger sample.','SE = 0.15; t = 2.67 > 1.66 ⇒ reject H₀']],
'With 36 months the evidence is not strong enough; with 100 months the same performance would be significant.','Failing to reject H₀ is not proof of no skill — the test has low power with short records.'],
rw:[['Active funds vs indexes','S&P\'s SPIVA scorecards repeatedly find that most active equity funds underperform their benchmarks over 10–15 years — strong records are rare and hard to distinguish from luck.'],
['Backtest overfitting','Testing hundreds of trading rules on the same data guarantees some look significant by chance. Researchers raise the bar (higher t-statistics) when many strategies are tried.'],
['A/B testing','Banks and fintechs test product changes with the same logic: a control group, a test group and a significance level fixed in advance.']],
an:{type:'curve',title:'Where the test statistic lands',x:[-4,4],y:[0,.45],yf:()=>'',xl:'t-statistic',s:[{f:x=>phi(x),l:'distribution if H₀ is true',li:20}],
beats:[{cap:'If the manager has no skill, the t-statistic follows this distribution centred on zero.',show:[0]},{cap:'At 5% one-tailed, the rejection region starts at t ≈ 1.69.',area:{s:0,a:1.69,b:4,c:'#e6261f'},vl:[{x:1.69,l:'critical 1.69',c:'#e6261f'}]},{cap:'With 36 months, t = 1.60: just short of the line. Fail to reject.',pt:{s:0,x:1.6,l:'t = 1.60'}},{cap:'With 100 months and the same performance, t = 2.67: inside the rejection region.',pt:{s:0,x:2.67,l:'t = 2.67'}}]}});

X('qm8',{
ex:['A 60/40 portfolio when correlation changes','You hold **60%** equities (E = 8%, σ = 16%) and **40%** bonds (E = 3.5%, σ = 6%). For years their correlation was about **−0.2**; in 2022 it turned strongly positive. Compare ρ = −0.2 with ρ = +0.5.',
[['Expected return','Correlation does not affect it.','E(Rp) = 0.6 × 8 + 0.4 × 3.5 = 6.2%'],
['Variance with ρ = −0.2','','0.36 × 256 + 0.16 × 36 + 2 × 0.6 × 0.4 × (−0.2) × 16 × 6\n= 92.16 + 5.76 − 9.22 = 88.70 ⇒ σ = 9.42%'],
['Variance with ρ = +0.5','','92.16 + 5.76 + 23.04 = 120.96 ⇒ σ = 11.00%'],
['Compare with no diversification','With ρ = 1, σ would be the weighted average.','0.6 × 16 + 0.4 × 6 = 12.0%']],
'Same 6.2% expected return; risk rises from 9.42% to 11.00% when correlation moves from −0.2 to +0.5.','Diversification depends on correlation, and correlations change — often rising exactly when investors need diversification most.'],
rw:[['2022: when bonds failed to hedge','With inflation and rates rising fast, both equities and bonds fell in 2022, giving balanced 60/40 portfolios one of their worst years in decades.'],
['Global diversification','Equity markets in different countries are less than perfectly correlated, so international portfolios reduce risk — though correlations rise in global crises.'],
['Risk parity','Some funds size positions so each asset class contributes equally to portfolio risk, relying heavily on correlation estimates.']],
an:{type:'curve',title:'Portfolio risk as the equity weight changes',x:[0,1],y:[0,17],xf:v=>Math.round(v*100)+'%',yf:v=>v+'%',xl:'weight in equities',yl:'portfolio standard deviation',s:[{f:w=>w*16+(1-w)*6,c:'var(--mute)',d:1,l:'ρ = 1 (no diversification)',li:30},{f:w=>Math.sqrt(w*w*256+(1-w)**2*36+2*w*(1-w)*.5*96),c:'#e6261f',l:'ρ = +0.5',li:80},{f:w=>Math.sqrt(w*w*256+(1-w)**2*36+2*w*(1-w)*-.2*96),l:'ρ = −0.2',li:105}],
beats:[{cap:'With perfect correlation, risk is just the weighted average of 6% and 16%.',show:[0]},{cap:'With ρ = +0.5, the curve bends below the line: some diversification.',show:[1]},{cap:'With ρ = −0.2, it bends much further: lower risk at every mix.',show:[2]},{cap:'At 60% equities: 12.0%, 11.0% and 9.4% risk for the same 6.2% expected return.',pt:{s:2,x:.6,l:'9.42%'},vl:[{x:.6,l:'60/40'}]}]}});

const R=(s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(11);
const gz=()=>{let u=0,v=0;while(!u)u=R();while(!v)v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const PATHS=Array.from({length:6},()=>{const p=[100];for(let k=1;k<=24;k++)p.push(p[k-1]*Math.exp((.08-.02)/12+.2*Math.sqrt(1/12)*gz()));return p});
const pf=p=>x=>{const i=Math.min(23,Math.floor(x*12)),f=x*12-i;return p[i]+(p[i+1]-p[i])*f};
X('qm9',{
ex:['One Monte Carlo path, by hand','Value an option that pays the amount by which the **average** of three year-end prices exceeds **100**. The share starts at 100, μ = 8%, σ = 20%. Three random normal draws are **z = 0.5, −1.2, 0.3**.',
[['Drift of the log return','','μ − σ²/2 = 0.08 − 0.02 = 0.06 per year'],
['Year 1','S₁ = S₀ × exp(drift + σ × z).','100 × exp(0.06 + 0.20 × 0.5) = 100 × e^0.16 = 117.35'],
['Years 2 and 3','','117.35 × exp(0.06 − 0.24) = 98.02\n98.02 × exp(0.06 + 0.06) = 110.51'],
['Payoff on this path','','Average = (117.35 + 98.02 + 110.51) / 3 = 108.63 ⇒ payoff 8.63'],
['Repeat and average','Run thousands of paths (with risk-neutral drift for pricing), average the payoffs and discount.','Value ≈ e^(−rT) × mean payoff']],
'This path pays 8.63; the option\'s value is the discounted average over many paths.','The average-price feature makes the payoff path-dependent, which is exactly where simulation beats closed-form formulas.'],
rw:[['Retirement planning','Financial planners run thousands of market scenarios to estimate the probability that a retiree\'s savings last 30 years at a given withdrawal rate.'],
['Bank risk models','Banks estimate value at risk with historical simulation (replaying past market moves) and Monte Carlo simulation of risk factors.'],
['Commodity contracts','Average-price (Asian) options are common for airlines and commodity users who buy steadily over a period; they are often priced by simulation.']],
an:{type:'curve',title:'Simulated price paths',x:[0,2],y:[60,170],xl:'years',yl:'price',s:PATHS.map((p,i)=>({f:pf(p),c:i?'var(--c,#0a5cff)':'#e6261f',w:i?1.4:2.6})),
beats:[{cap:'One simulated path: each month the price is multiplied by a random lognormal factor.',show:[0]},{cap:'More paths from the same model: the spread of outcomes widens with time.',show:[1,2,3,4,5]},{cap:'Price the payoff on each path, average across thousands of paths and discount — that is the Monte Carlo estimate.',hl:[{y:100,l:'start 100'}]}]}});

X('qm10',{
ex:['Estimating a share\'s beta','Five months of returns (%): market **2, −1, 3, 0, 1**; share **3, −2, 5, 1, 1**.',
[['Means','','x̄ = 1.0%, ȳ = 1.6%'],
['Slope','b₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)².','Σ cross-products = 16.0; Σ squared x deviations = 10.0\nb₁ = 1.60'],
['Intercept','','b₀ = 1.6 − 1.60 × 1.0 = 0.00'],
['Fit','','Residuals 1.4, −0.4, 0.2, 1.0, −0.6 ⇒ SSE = 3.52; SST = 27.2\nR² = 1 − 3.52 / 27.2 = 0.87; SEE = √(3.52 / 3) = 1.08%'],
['Predict','If the market returns 4% next month:','ŷ = 0 + 1.60 × 4 = 6.4%']],
'Beta 1.60, R² 0.87: the share moves 1.6 times the market and the market explains 87% of its variation.','With only five observations the beta estimate is very uncertain; practitioners use years of data.'],
rw:[['Published betas','Data vendors estimate betas by regressing a share\'s returns on an index, for example using two years of weekly returns, and often adjust them toward 1.'],
['Hedge ratios','A portfolio manager hedging with index futures uses the regression slope of the portfolio on the index to decide how many contracts to sell.'],
['Pricing houses','Valuers regress house prices on size, location and age to estimate the price of a property that has not sold recently.']],
an:{type:'curve',title:'Fitting the line',x:[-2,5],y:[-3,8],xf:v=>v+'%',yf:v=>v+'%',xl:'market return',yl:'share return',s:[{f:x=>1.6*x,l:'ŷ = 1.60x',li:110}],
beats:[{cap:'Five months of data: market return on x, share return on y.',mk:[{x:2,y:3},{x:-1,y:-2},{x:3,y:5},{x:0,y:1},{x:1,y:1}]},{cap:'Least squares chooses the line that minimises squared vertical distances: slope 1.60, intercept 0.',show:[0]},{cap:'The slope is the beta. If the market returns 4%, the line predicts 6.4%.',pt:{s:0,x:4,l:'6.4%'}}]}});

X('qm11',{
ex:['Is the default model any good?','A lender trains a model on 10,000 past loans and tests it on **1,500** new ones, of which **120** defaulted. The model flags **150** loans as likely to default; **90** of them did.',
[['Build the confusion matrix','','True positives 90 · false positives 60\nFalse negatives 30 · true negatives 1,320'],
['Accuracy','','(90 + 1,320) / 1,500 = 94%'],
['Compare with a lazy rule','Predict "no default" for everyone.','Accuracy = 1,380 / 1,500 = 92% — almost as good!'],
['Precision and recall','The measures that matter when defaults are rare.','Precision = 90 / 150 = 60%\nRecall = 90 / 120 = 75%']],
'94% accuracy sounds strong, but the model\'s value is catching 75% of defaults with 60% precision.','With rare events, accuracy misleads. Judge models with metrics tied to the business cost of each kind of error, on data the model never saw.'],
rw:[['Reading earnings calls','Analysts score the tone of earnings-call transcripts with natural language processing and track changes in management sentiment.'],
['Satellites and car parks','Some investors use satellite images of retailers\' car parks or oil storage tanks to estimate activity before official figures are published.'],
['Fraud detection','Card networks score every transaction in milliseconds with machine-learning models trained on labelled fraud cases.']],
an:{type:'flow',title:'From raw data to a deployed model',intro:'A machine-learning project moves data through a pipeline before any prediction is trusted.',nodes:[['src','Data sources',0,0],['clean','Clean and label',35,0],['train','Training set (70%)',70,0],['model','Model',100,40],['val','Validation set (15%)',70,100],['test','Test set (15%)',35,100],['use','Deployment',0,100]],
steps:[['src','clean','raw data','Collect structured and unstructured data, then clean it, handle missing values and label the outcomes.'],['clean','train','70%','Split the data. The model learns only from the training set.'],['train','model','fit','Fit the model — for example a decision tree or logistic regression.'],['model','val','tune','Tune settings on the validation set to avoid overfitting.'],['val','test','final check','Measure performance once on the untouched test set.'],['test','use','go live','Only then deploy, and keep monitoring: patterns in the data drift over time.']]}});
})();
