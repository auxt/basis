(()=>{const X=(id,o)=>BASIS.x(id,o);

X('eq1',{
ex:['Preferred dividends in arrears','A company has **1m** cumulative preferred shares paying **€6** a year (par €100) and has skipped the last **two** years of preferred dividends. It now wants to pay its common shareholders **€5m**. Investors require **7.5%** on the preferred shares.',
[['Value of a preferred share','A perpetual fixed dividend is valued as a perpetuity.','V = 6 / 0.075 = €80'],
['Arrears owed','','2 years × €6 × 1m = €12m'],
['Cash needed before any common dividend','Arrears plus this year\'s preferred dividend.','12m + 6m = €18m'],
['Total payout to reach common holders','','18m + 5m = €23m']],
'Each preferred share is worth €80; the company must pay €18m to preferred holders before its €5m common dividend.','Cumulative preferred dividends are not debt — missing them is not default — but they block common dividends until paid.'],
rw:[['Bank capital instruments','Banks issue preferred-like additional tier 1 notes. In 2023, Credit Suisse\'s AT1 notes of about CHF 16bn were written down to zero in its rescue, while shareholders received some value — a shock to the expected order of claims.'],
['Market vs book value','Many technology companies trade at many times book value because their main assets — software, data, brands — are barely on the balance sheet.'],
['Putable features','Some private-company shareholder agreements give investors the right to sell shares back to the company, reducing their risk.']],
an:{type:'flow',title:'Who gets paid first',intro:'Cash for distributions must climb the claims ladder.',nodes:[['co','Company cash',0,45],['debt','Creditors',50,0],['pref','Preferred shareholders',50,45],['com','Common shareholders',100,90]],
steps:[['co','debt','interest first','Interest and principal due to creditors come first; missing them is default.'],['co','pref','€12m arrears','Before any common dividend, the €12m of skipped preferred dividends must be paid…'],['co','pref','€6m current','…plus this year\'s €6m preferred dividend.'],['co','com','€5m','Only then can €5m go to common shareholders, who own whatever is left.']]}});

X('eq2',{
ex:['How much control do the founders have?','A listed company has **100m** class B shares (**10 votes** each) held by the founders and **400m** class A shares (**1 vote** each) held by the public. Separately, its ADR represents **2** ordinary shares trading at **HK$50**; USD/HKD is **7.80**.',
[['Founders\' economic stake','','100 / (100 + 400) = 20% of the shares'],
['Founders\' votes','','100 × 10 = 1,000m votes vs 400m public votes\nVoting power = 1,000 / 1,400 = 71.4%'],
['Implication','','The public owns 80% of the cash flows but cannot outvote the founders'],
['ADR fair value','','2 × HK$50 / 7.80 = $12.82 per ADR']],
'The founders control 71.4% of the votes with 20% of the shares; the ADR should trade near $12.82.','Dual-class structures can protect long-term plans but weaken accountability; arbitrage keeps ADR prices close to their underlying shares.'],
rw:[['Founder control','Several large US technology companies have share classes that give founders voting control far above their economic stake.'],
['Index rules','In 2017 S&P Dow Jones Indices barred new multi-class companies from the S&P 500; it reversed that rule in 2023.'],
['Depository receipts','Many European and Asian companies reach US investors through ADRs, which trade in dollars during US hours.']],
an:{type:'bars',title:'Cash-flow rights vs votes',intro:'The founders\' class B shares carry 10 votes each.',unit:'%',items:[['Founders: shares',20,'Founders own 20% of the shares — and 20% of the dividends.'],['Founders: votes',71.4,'But with 10 votes per share they hold 71.4% of the votes.','#e6261f'],['Public: shares',80,'The public owns 80% of the shares…','#00a05a'],['Public: votes',28.6,'…and only 28.6% of the votes.','#e0a100']]}});

X('eq3',{
ex:['Buying on margin','You buy **1,000** shares at **€50** with **50%** initial margin. The loan costs **6%** a year. The share pays a **€1** dividend and you sell after one year at **€60**. Maintenance margin is **30%**.',
[['Your equity and the loan','','Position 50,000 = your equity 25,000 + loan 25,000'],
['Cash flows over the year','','Sale 60,000 · dividends 1,000 · interest −1,500 · repay loan −25,000'],
['Leveraged return','','(60,000 + 1,000 − 1,500 − 25,000 − 25,000) / 25,000 = 9,500 / 25,000 = 38%'],
['Without leverage','','(60 − 50 + 1) / 50 = 22%'],
['Margin call price','','50 × (1 − 0.50) / (1 − 0.30) = €35.71']],
'A 38% return on your equity versus 22% unlevered; a fall below €35.71 triggers a margin call.','Leverage magnifies both directions: had the price fallen to €40, you would have lost 42% of your equity.'],
rw:[['The GameStop squeeze','In January 2021 heavy short interest in GameStop met a wave of retail buying; the price surged and short sellers faced huge losses.'],
['Hidden leverage','In 2021 the family office Archegos built leveraged positions through total return swaps with several banks; its collapse cost those banks more than $10bn.'],
['Bookbuilding','Large IPOs such as Arm\'s 2023 Nasdaq listing are priced through bookbuilding, where underwriters gauge institutional demand before setting the price.']],
an:{type:'bars',mode:'waterfall',title:'Your equity over the year',intro:'A leveraged position, from your €25,000 of equity.',unit:'€',items:[['Your equity',25000,'You put in €25,000 and borrow €25,000.'],['Price gain',10000,'The 1,000 shares rise by €10: +€10,000.'],['Dividends',1000,'Dividends add €1,000.'],['Interest',-1500,'Interest on the loan costs €1,500.']],total:'Ending equity',totalCap:'Ending equity €34,500: a 38% return on €25,000.'}});

X('eq4',{
ex:['Where a year\'s equity return came from','An index starts the year with a dividend yield of **1.5%**. Earnings per share grow **6%** — from **4%** revenue growth, **1%** margin improvement and **1%** fewer shares after buybacks. The P/E rises from **20** to **21**.',
[['EPS growth','','≈ 4% + 1% + 1% = 6%'],
['Multiple change','','21 / 20 − 1 = +5%'],
['Price return','Growth and re-rating compound.','1.06 × 1.05 − 1 = 11.3%'],
['Total return','','11.3% + 1.5% = 12.8%']],
'About 12.8%: 1.5% income, 6% earnings growth and 5.3% from the higher multiple (including interaction).','Earnings growth and dividends are the durable sources; multiple expansion cannot continue forever.'],
rw:[['Re-rating years','In some years most of the market\'s return comes from rising valuations rather than earnings — for example when interest rates fall sharply.'],
['Buybacks','US companies return a large share of cash through buybacks, which raise EPS growth by shrinking the share count.'],
['Governance-led returns','Japan\'s push since the mid-2010s for better corporate governance and capital efficiency has lifted payouts and buybacks.']],
an:{type:'bars',mode:'waterfall',title:'Decomposing the return',intro:'Total return ≈ dividend yield + EPS growth + change in P/E.',unit:'%',items:[['Dividend yield',1.5,'Dividends: 1.5%.'],['EPS growth',6,'Earnings per share grow 6%.'],['P/E re-rating',5,'The P/E rises from 20 to 21: +5%.'],['Interaction',.3,'Growth and re-rating compound: +0.3%.']],total:'Total return',totalCap:'Total return: about 12.8%.'}});

X('eq5',{
ex:['Valuing a holding company','A holding company owns listed stakes worth **€600m** and **€400m**, holds **€50m** of cash and owes **€150m**. It has **30m** shares trading at **€24**.',
[['Net asset value','Asset-based valuation using market values.','600 + 400 + 50 − 150 = €900m'],
['NAV per share','','900 / 30 = €30'],
['Discount to NAV','','24 / 30 − 1 = −20%'],
['Explain the discount','','Holding costs, taxes on unrealised gains, governance and the market\'s doubts about capital allocation']],
'NAV is €30 a share; the shares trade at a 20% discount.','A discount is an opportunity only if something can close it: buybacks, asset sales or a simpler structure.'],
rw:[['Listed holding companies','European investment companies controlled by founding families often trade at persistent discounts to their net asset value.'],
['Multiple models','Analysts usually value a company with more than one method — DCF, multiples and asset-based — and explain why they differ.'],
['Value traps','Shares that look cheap on assets can stay cheap for years if the assets are never realised or keep shrinking.']],
an:{type:'bars',mode:'waterfall',title:'Net asset value',intro:'Sum the parts at market value, in € millions.',items:[['Stake A',600,'Listed stake A is worth €600m.'],['Stake B',400,'Stake B: €400m.'],['Cash',50,'Cash: €50m.'],['Debt',-150,'Subtract debt of €150m.']],total:'NAV',totalCap:'Net asset value €900m: €30 a share against a price of €24.'}});

X('eq6',{
ex:['Valuing a utility with a two-stage DDM','A utility just paid **€2.00** per share. Dividends will grow **8%** for three years as new projects come online, then **3%** forever. Investors require **8.5%**.',
[['Dividends in the high-growth phase','','D₁ = 2.16 · D₂ = 2.333 · D₃ = 2.519'],
['Terminal value at year 3','Gordon model on D₄.','D₄ = 2.519 × 1.03 = 2.595\nP₃ = 2.595 / (0.085 − 0.03) = €47.18'],
['Discount everything to today','','2.16 / 1.085 + 2.333 / 1.085² + (2.519 + 47.18) / 1.085³\n= 1.99 + 1.98 + 38.91 = €42.88'],
['Sensitivity','If required return were 9% instead:','P₃ = 2.595 / 0.06 = 43.25 ⇒ value ≈ €39.3']],
'About €42.88 a share; the terminal value is roughly 85% of it.','Half a point on the required return moves value by about 8% — DDM values are highly sensitive to r − g.'],
rw:[['Dividend stocks and rates','Utilities and consumer staples are often valued on dividends; when interest rates rose sharply in 2022, their valuations fell as required returns climbed.'],
['Implied returns','Strategists reverse the Gordon model to estimate the market\'s expected return: dividend yield plus long-run growth.'],
['Sustainable growth','Analysts check that the long-run growth assumption fits retention × ROE and the economy\'s nominal growth.']],
an:{type:'timeline',title:'Dividends plus a terminal value',r:.085,flows:[[1,2.16],[2,2.3328],[3,49.7014]],unit:'€',total:'Value',caps:['Three high-growth dividends, with the year-3 terminal value of €47.18 added to the third.','Discount each at 8.5%. The terminal value dominates.','The share is worth about €42.88 today.']}});

X('eq7',{
ex:['Valuing a company with comparables','A target company has EBITDA of **€200m**, net debt of **€300m**, **50m** shares and EPS of **€2.10**. Peers trade at **8×** EV/EBITDA and **13×** earnings. For a cross-check: payout ratio 50%, required return 9%, long-run growth 4%.',
[['Enterprise value from the peer multiple','','EV = 8 × 200 = €1,600m'],
['Equity value','Subtract net debt.','1,600 − 300 = €1,300m ⇒ €26.00 per share'],
['Cross-check with P/E','','13 × 2.10 = €27.30 per share'],
['Justified leading P/E','From the Gordon model.','0.50 / (0.09 − 0.04) = 10×'],
['Reconcile','','Peers at 13× imply higher growth or lower risk than the fundamentals here; the market may be rich']],
'Comparables suggest about €26–27 a share; fundamentals justify a lower P/E of 10×.','Relative valuation tells you what the market pays for similar firms, not whether that price is right.'],
rw:[['Deal pricing','Bankers advising on acquisitions show EV/EBITDA multiples paid in similar deals to support a fairness opinion.'],
['Banks on book','Bank shares are commonly compared on price-to-book, since their assets are mostly financial and close to market value.'],
['Bubble multiples','In the dot-com boom many unprofitable companies were valued on price-to-sales ratios that later proved far too high.']],
an:{type:'bars',mode:'waterfall',title:'From enterprise value to equity',intro:'Peer EV/EBITDA of 8× applied to €200m of EBITDA, in € millions.',items:[['Enterprise value',1600,'8 × €200m EBITDA = €1,600m enterprise value.'],['Net debt',-300,'Lenders\' claims come first: subtract €300m of net debt.']],total:'Equity value',totalCap:'Equity value €1,300m — €26 a share on 50m shares.'}});

X('eq8',{
ex:['A three-year forecast and a terminal value','You forecast free cash flow to the firm of **€50m, €55m and €60m** for the next three years, then **3%** growth forever. WACC is **8%**.',
[['Terminal value at year 3','','TV₃ = 60 × 1.03 / (0.08 − 0.03) = €1,236m'],
['Discount the explicit cash flows','','50 / 1.08 + 55 / 1.08² + 60 / 1.08³ = 46.30 + 47.15 + 47.63 = €141.1m'],
['Discount the terminal value','','1,236 / 1.08³ = €981.2m'],
['Enterprise value','','141.1 + 981.2 = €1,122m — the terminal value is 87% of it'],
['Sensitivity to growth','With 2% long-run growth:','TV₃ = 61.2 / 0.06 = 1,020 ⇒ EV ≈ €951m (−15%)']],
'Enterprise value of about €1,122m, 87% of it from the terminal value.','Spend most of your effort on the assumptions that drive the terminal value: long-run growth, margins and reinvestment.'],
rw:[['Sensitivity tables','Equity research and deal models almost always include a table of value against WACC and terminal growth, because those two inputs dominate.'],
['Operating leverage','Airlines and hotels have high fixed costs, so small revenue changes swing profits — forecasts must model that leverage explicitly.'],
['Steady state','Analysts extend explicit forecasts until a company\'s growth and returns settle; for a young high-growth firm that can be ten years or more.']],
an:{type:'timeline',title:'Explicit forecasts plus a terminal value',r:.08,flows:[[1,50],[2,55],[3,1296]],total:'EV',caps:['Three forecast years of free cash flow; year 3 also carries the €1,236m terminal value.','Discount each at the 8% WACC.','Enterprise value is about €1,122m — and the terminal value supplies 87% of it.']}});

X('eq9',{
ex:['Five forces on European budget airlines','Assess the industry\'s structure and long-run profitability.',
[['Rivalry','Many carriers, high fixed costs, perishable seats.','High'],
['Threat of entry','Aircraft can be leased, but airport slots and scale are barriers.','Moderate'],
['Buyer power','Travellers compare prices online and switch freely.','High'],
['Supplier power','Two main aircraft makers, few engine makers, powerful airports and unions.','High'],
['Substitutes','High-speed rail on short routes; video calls for business trips.','Moderate'],
['Conclusion','','Structurally low returns, except for carriers with a decisive cost advantage']],
'An unattractive structure: most airlines earn low returns; a cost leader can still do well.','Five forces explain average industry profitability; company analysis then explains who beats the average.'],
rw:[['Airlines\' track record','Over decades the global airline industry has struggled to earn its cost of capital, despite strong demand growth.'],
['Shakeouts','Electric-vehicle start-ups multiplied around 2020–21; several later failed or were absorbed as the industry moved into a shakeout.'],
['Defensive sectors','Utilities and consumer staples hold up better in recessions, which is why investors rotate into them late in the cycle.']],
an:{type:'flow',title:'The five forces',intro:'Five forces shape how much profit an industry can keep; rivalry among existing firms sits in the middle.',nodes:[['ind','Rivalry and industry profit',50,45],['ent','New entrants',50,0],['sub','Substitutes',50,100],['sup','Suppliers',0,45],['buy','Buyers',100,45]],
steps:[['ent','ind','threat of entry','New entrants add capacity and push prices down unless barriers keep them out.'],['sup','ind','supplier power','Powerful suppliers — aircraft makers, airports — capture margin.'],['buy','ind','buyer power','Price-sensitive buyers who can switch easily push prices down.'],['sub','ind','substitutes','Close substitutes cap the price the industry can charge.'],['ind','buy','price wars','Intense rivalry — many carriers and perishable seats — passes value on to buyers. Strong forces mean low profitability.']]}});

X('eq10',{
ex:['Does growth create value?','Company A earns a **15%** return on invested capital; Company B earns **6%**. Both have invested capital of **€1,000m** and a WACC of **8%**. Each plans to invest another €200m at its current ROIC.',
[['Economic profit today','(ROIC − WACC) × invested capital.','A: (15% − 8%) × 1,000 = +€70m\nB: (6% − 8%) × 1,000 = −€20m'],
['Value created by the new investment, per year','','A: 7% × 200 = +€14m\nB: −2% × 200 = −€4m'],
['Interpret','','A creates value by growing; B destroys value with every euro it reinvests'],
['What sustains A\'s returns','','A moat: brand, network effects, switching costs or cost advantages']],
'Growth adds €14m of economic profit a year at A and subtracts €4m at B.','Growth is only good for shareholders when returns on new capital exceed the cost of that capital.'],
rw:[['Network moats','Card networks earn high returns on capital because merchants and cardholders both need the dominant networks.'],
['Cost leadership','Low-cost airlines and discount retailers win by being cheapest, reinvesting savings to stay ahead.'],
['Value-destroying growth','Acquisition sprees often grow revenue while returns on capital fall below the cost of capital.']],
an:{type:'bars',title:'Economic profit',intro:'Economic profit = (ROIC − WACC) × invested capital, in € millions.',items:[['A: today',70,'Company A: 15% ROIC vs 8% WACC on €1,000m = +€70m.','#00a05a'],['A: new capital',14,'Each year its €200m of new investment adds €14m more.','#00a05a'],['B: today',-20,'Company B: 6% ROIC = −€20m — it earns less than its capital costs.','#e6261f'],['B: new capital',-4,'Growing makes it worse: −€4m more each year.','#e6261f']]}});

X('eq11',{
ex:['From target price to recommendation','A share trades at **€40**. Your 12-month target is **€46** and you expect a **€1** dividend. The required return is **9%**. Your bear case gives a target of **€42**.',
[['Expected return','','(46 − 40 + 1) / 40 = 17.5%'],
['Compare with the required return','','17.5% vs 9% ⇒ 8.5 points of expected excess return'],
['Recommendation','','Buy'],
['Bear case','','(42 − 40 + 1) / 40 = 7.5% < 9% ⇒ would be a Hold'],
['What the report must show','','Thesis, valuation method, key assumptions, risks that would change the view, and disclosures of conflicts']],
'Buy, with an expected return of 17.5%; the view rests on reaching €46.','Good reports state what would make the analyst wrong, so readers can follow the thesis as facts change.'],
rw:[['Research independence','After the dot-com boom, the 2003 US global research settlement required large banks to separate research from investment banking.'],
['Paying for research','Since 2018, MiFID II has required many European managers to pay for research separately rather than through trading commissions.'],
['Buy-side vs sell-side','Sell-side analysts publish for clients of brokers; buy-side analysts work inside asset managers and rarely publish.']],
an:{type:'flow',title:'Inside a research report',intro:'A report turns analysis into a clear, testable view.',nodes:[['d','Company and industry data',0,10],['t','Investment thesis',33,10],['v','Valuation',66,10],['tp','Target price',100,10],['r','Recommendation',66,90],['risk','Key risks',33,90]],
steps:[['d','t','analysis','Data on the company, its industry and its financials lead to a thesis: why the market price is wrong.'],['t','v','assumptions','The thesis is translated into forecasts and a valuation.'],['v','tp','€46','The valuation gives a 12-month target price.'],['tp','r','17.5% vs 9%','Expected return against required return gives the recommendation.'],['r','risk','what could go wrong','The report closes with the risks that would invalidate the thesis.']]}});

X('eq12',{
ex:['Required return, alpha and factors','A share has beta **1.2**; the risk-free rate is **3.5%** and the expected market return **8.5%**. You forecast **11%**. A three-factor model gives sensitivities: market **1.1**, size **0.4**, value **−0.3**, with premiums of **5%**, **2%** and **3%**.',
[['CAPM required return','','3.5% + 1.2 × (8.5% − 3.5%) = 9.5%'],
['Alpha','','11.0% − 9.5% = +1.5% ⇒ plots above the SML: undervalued'],
['Three-factor expected return','','3.5% + 1.1 × 5% + 0.4 × 2% − 0.3 × 3% = 3.5 + 5.5 + 0.8 − 0.9 = 8.9%'],
['Compare','','The factor model expects less (8.9%) because the share tilts toward growth (negative value loading)']],
'CAPM requires 9.5%, so a forecast of 11% implies +1.5% alpha; a three-factor model would require 8.9%.','Different models give different hurdles; analysts should state which model they use and why.'],
rw:[['Cost of equity','Companies use CAPM to set the cost of equity in their WACC for project and acquisition decisions.'],
['Factor funds','"Smart beta" ETFs tilt portfolios toward factors such as value, size, quality and momentum.'],
['Factors can disappoint','The value factor underperformed growth for much of the 2010s, a long drought that tested investors\' patience.']],
an:{type:'curve',title:'The security market line',x:[0,2],y:[0,15],yf:v=>v+'%',xl:'beta',yl:'expected return',s:[{f:b=>3.5+5*b,l:'SML',li:115}],
beats:[{cap:'The security market line: required return rises with beta, from the 3.5% risk-free rate.',show:[0],mk:[{x:0,y:3.5,l:'risk-free 3.5%'},{x:1,y:8.5,l:'market'}]},{cap:'With beta 1.2 the share must return 9.5%.',pt:{s:0,x:1.2,l:'required 9.5%'}},{cap:'Your forecast of 11% plots above the line: positive alpha of 1.5%, so the share looks undervalued.',mk:[{x:1.2,y:11,l:'forecast 11%',c:'#00a05a'}]}]}});
})();
