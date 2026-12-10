(()=>{const X=(id,o)=>BASIS.x(id,o);
const phi=(x,m,s)=>Math.exp(-(((x-m)/s)**2)/2)/(s*Math.sqrt(2*Math.PI));

X('pc1',{
ex:['Which portfolio suits which investor?','Three portfolios: **X** E = 6%, σ = 8%; **Y** E = 9%, σ = 15%; **Z** E = 12%, σ = 22%. Compare an investor with risk aversion **A = 4** and one with **A = 1**, using U = E(r) − ½Aσ².',
[['A = 4: utilities','','X: 0.06 − 2 × 0.0064 = 4.72%\nY: 0.09 − 2 × 0.0225 = 4.50%\nZ: 0.12 − 2 × 0.0484 = 2.32%'],
['A = 4 chooses','','X — the highest utility'],
['A = 1: utilities','','X: 5.68% · Y: 7.88% · Z: 9.58%'],
['A = 1 chooses','','Z'],
['Interpret','','The same menu of portfolios; risk aversion decides which point on it is optimal']],
'The cautious investor (A = 4) picks X; the risk-tolerant investor (A = 1) picks Z.','Utility converts each portfolio into a certainty-equivalent return that depends on how much the investor dislikes risk.'],
rw:[['Risk questionnaires','Robo-advisers and banks estimate clients\' risk tolerance with questionnaires before recommending a portfolio.'],
['Suitability rules','In the EU, investment firms must assess a client\'s knowledge, financial situation and risk tolerance before giving advice.'],
['Life-cycle funds','Target-date funds lower equity exposure as savers age — a built-in shift toward lower-risk points on the frontier.']],
an:{type:'curve',title:'Indifference curves and three portfolios',x:[0,25],y:[0,16],xf:v=>v+'%',yf:v=>v+'%',xl:'standard deviation',yl:'expected return',s:[{f:s=>4.72+.5*4*s*s/100,l:'A = 4 through X',li:60},{f:s=>9.58+.5*1*s*s/100,c:'#e6261f',l:'A = 1 through Z',li:105}],
beats:[{cap:'Three portfolios: X (low risk), Y and Z (high risk).',mk:[{x:8,y:6,l:'X'},{x:15,y:9,l:'Y'},{x:22,y:12,l:'Z'}]},{cap:'A risk-averse investor (A = 4) has steep indifference curves. The highest one reached passes through X.',show:[0]},{cap:'A risk-tolerant investor (A = 1) has flatter curves; the highest one reached passes through Z.',show:[1]}]}});

X('pc2',{
ex:['Judging a manager four ways','The market returned **9%** (σ **16%**); the risk-free rate is **3%**. Manager P returned **11%** with σ **22%** and β **1.2**.',
[['Sharpe ratios','','P: (11 − 3) / 22 = 0.364\nMarket: (9 − 3) / 16 = 0.375'],
['M²','','3% + 0.364 × 16% = 8.82% vs market 9% ⇒ −0.18%'],
['Treynor ratios','','P: 8 / 1.2 = 6.67% vs market 6.00%'],
['Jensen\'s alpha','','11% − (3% + 1.2 × 6%) = +0.80%'],
['Which to trust?','','If P is the investor\'s whole portfolio, total risk matters: Sharpe/M² say it lagged.\nIf P is one of many, systematic risk matters: Treynor/alpha say it added value.']],
'P lagged on total risk (M² −0.18%) but beat on systematic risk (alpha +0.80%).','Choose the measure that matches how the portfolio is held; the verdict can flip.'],
rw:[['Fund ratings','Fund research firms rank funds on risk-adjusted returns rather than raw returns.'],
['Index investing','The case for index funds rests on the finding that, after fees, few managers produce positive alpha consistently.'],
['Leverage on the CML','Some institutions hold a diversified portfolio and adjust total risk with leverage or cash rather than by picking riskier assets.']],
an:{type:'curve',title:'The capital market line',x:[0,28],y:[0,16],xf:v=>v+'%',yf:v=>v+'%',xl:'standard deviation',yl:'expected return',s:[{f:s=>3+.375*s,l:'CML',li:110}],
beats:[{cap:'The CML runs from the 3% risk-free rate through the market portfolio (9%, 16%). Its slope is the market\'s Sharpe ratio, 0.375.',show:[0],mk:[{x:0,y:3,l:'risk-free'},{x:16,y:9,l:'market'}]},{cap:'Manager P earned 11% with 22% volatility — just below the CML: a lower Sharpe ratio than the market.',mk:[{x:22,y:11,l:'P',c:'#e6261f'}]},{cap:'A mix of the market and borrowing with the same 22% risk would have earned 11.25%: P lagged by 0.25 points on a total-risk basis.',pt:{s:0,x:22,l:'11.25%'}}]}});

X('pc3',{
ex:['What return does an endowment need?','A university endowment spends **5%** of its value each year, faces cost inflation of **2.5%** in higher education, and pays **0.5%** in management costs. It wants to preserve its real value forever.',
[['Combine the needs','Multiplicative is more precise than additive.','(1.05)(1.025)(1.005) − 1 = 8.16%'],
['Additive approximation','','5% + 2.5% + 0.5% = 8.0%'],
['What that implies','','A long horizon and high return target ⇒ large allocation to equities and illiquid assets'],
['Contrast','','A bank or property insurer needs liquidity and short-horizon safety: mostly high-quality bonds']],
'The endowment needs roughly 8.2% a year to keep spending while preserving real value.','Investor type drives objectives: perpetual horizons can bear illiquidity; liability-driven investors cannot.'],
rw:[['The endowment model','Yale\'s endowment, led for decades by David Swensen, pioneered heavy allocations to private equity, hedge funds and real assets.'],
['A sovereign giant','Norway\'s Government Pension Fund Global holds more than $1.5 trillion, invested mostly in global equities.'],
['ETF growth','Exchange-traded funds have grown rapidly, offering intraday trading, low costs and efficient creation and redemption.']],
an:{type:'flow',title:'How an ETF stays close to NAV',intro:'Authorised participants arbitrage any gap between an ETF\'s price and its net asset value.',nodes:[['ap','Authorised participant',0,45],['mkt','Stock market',50,0],['etf','ETF issuer',100,45],['ex','Exchange (ETF shares)',50,100]],
steps:[['ap','mkt','buy the basket','The ETF trades at a premium: the AP buys the underlying shares.'],['ap','etf','deliver basket','It delivers the basket to the ETF issuer…'],['etf','ap','new ETF shares','…and receives newly created ETF shares.'],['ap','ex','sell ETF shares','Selling them on the exchange pushes the ETF price back toward NAV.']]}});

X('pc4',{
ex:['Drafting an investment policy statement','Maria, 45, earns well and has a **€800k** portfolio. She will need **€200k** for her children\'s education in **5 years** and wants **€1.6m** by retirement in **15 years**. She sold everything in the March 2020 crash and regretted it.',
[['Return requirement','','(1.6 / 0.8)^(1/15) − 1 = 4.73% a year (before the €200k need)'],
['Ability vs willingness','','Ability: above average (income, long horizon)\nWillingness: below average (panic-selling history)'],
['Risk objective','Use the lower of the two, and discuss it.','Moderate risk'],
['Constraints','','Liquidity: €200k in 5 years · horizon: 15 years, multi-stage · tax: use tax-advantaged accounts · unique: ESG preferences'],
['Strategic allocation','','About 50% equities, 40% bonds, 10% cash and short bonds to cover the education need']],
'A moderate-risk IPS targeting about 5% a year, with €200k kept in short, safe assets for the education bill.','An IPS that a client will actually stick to in a crash is worth more than a theoretically optimal one.'],
rw:[['Sustainability preferences','Since August 2022 EU advisers must ask clients about their sustainability preferences as part of suitability.'],
['Robo-advisers','Digital advisers turn questionnaires into model portfolios and rebalance automatically — a codified IPS.'],
['Behaviour in crashes','Investors who sold in March 2020 often missed the rapid recovery that followed.']],
an:{type:'flow',title:'From client to portfolio',intro:'The IPS links the client\'s circumstances to the portfolio and its reviews.',nodes:[['c','Client',0,45],['o','Objectives: return and risk',35,0],['k','Constraints',35,90],['saa','Strategic asset allocation',70,45],['p','Portfolio and reviews',100,45]],
steps:[['c','o','goals, attitude','Gather goals, ability and willingness to take risk.'],['c','k','needs, tax, rules','Record liquidity needs, horizon, tax, legal and unique constraints.'],['o','saa','risk budget','Objectives set how much risk the allocation can take…'],['k','saa','limits','…within the constraints.'],['saa','p','implement and review','Implement, monitor and review — at least annually or when circumstances change.']]}});

const v=x=>x>=0?Math.pow(x,.88):-2.25*Math.pow(-x,.88);
X('pc5',{
ex:['Diagnosing a client\'s biases','A client says: (1) "I won\'t sell until it\'s back to what I paid." (2) "My bonus is play money, so I trade options with it." (3) "Everyone says tech can\'t fall; I read three articles confirming it." (4) "I\'ll keep my employer\'s shares — I know the company best." (5) "Let\'s not change anything; it\'s fine as it is."',
[['Statement 1','','Anchoring to the purchase price, plus loss aversion (emotional)'],
['Statement 2','','Mental accounting (cognitive)'],
['Statement 3','','Confirmation bias (cognitive), with herding'],
['Statement 4','','Overconfidence and familiarity (emotional) — concentration risk'],
['Statement 5','','Status quo bias (emotional)'],
['Response','','Correct cognitive errors with information and education; accommodate strong emotional biases with rules (sell limits, gradual diversification)']],
'Two cognitive errors and three emotional biases, each needing a different response.','Advisers correct what clients misunderstand and design around what they feel.'],
rw:[['The disposition effect','Research on brokerage accounts (for example Terrance Odean\'s 1998 study) found investors sell winners too early and hold losers too long.'],
['Bubbles and herding','The late-1990s dot-com boom and the 2021 meme-stock frenzy both showed overconfidence and herding at scale.'],
['Nudges that work','Automatic enrolment and default contribution rates in pension plans use status quo bias to raise saving.']],
an:{type:'curve',title:'Loss aversion: the value function',x:[-100,100],y:[-120,70],yf:()=>'',xl:'gain or loss (€)',yl:'felt value',s:[{f:x=>x>=0?v(x):NaN,c:'#00a05a',l:'gains',li:110},{f:x=>x<0?v(x):NaN,c:'#e6261f',l:'losses',li:20}],
beats:[{cap:'People value gains with diminishing pleasure: the second €100 feels less than the first.',show:[0]},{cap:'Losses hurt about twice as much as equal gains — the curve is steeper below zero.',show:[1]},{cap:'A €100 gain feels like +58; a €100 loss feels like −129. That asymmetry makes investors hold losers to avoid "making the loss real".',mk:[{x:100,y:v(100),l:'+58',c:'#00a05a'},{x:-100,y:v(-100),l:'−129',c:'#e6261f'}]}]}});

X('pc6',{
ex:['Value at risk and a risk budget','A **€100m** portfolio has annual volatility of **12%**; assume normal returns with zero mean. The board sets a one-year **5% VaR** limit of **€20m**.',
[['Annual 5% VaR','','1.645 × 12% × €100m = €19.74m'],
['Within the limit?','','€19.74m < €20m ✓'],
['Daily 5% VaR','Scale volatility by √250.','12% / √250 = 0.76% ⇒ 1.645 × 0.76% × €100m = €1.25m'],
['What VaR does not say','','It is a minimum loss in the worst 5% of years, not the maximum; CVaR (expected shortfall) measures the average loss beyond it'],
['Risk budget','','Allocate the €20m across managers by expected return per unit of risk']],
'One-year 5% VaR of €19.74m, just inside the €20m limit; daily VaR about €1.25m.','VaR is a useful common language for risk, but tails and model assumptions need stress tests alongside it.'],
rw:[['The London Whale','In 2012 JPMorgan lost about $6bn on a credit derivatives position; a change to its VaR model had understated the risk.'],
['From VaR to expected shortfall','Bank capital rules for trading books moved from VaR toward expected shortfall to capture tail losses better.'],
['Transfer vs shift','Companies transfer risk with insurance and shift it with derivatives; both cost money, so they choose which risks to keep.']],
an:{type:'curve',title:'Value at risk on a return distribution',x:[-40,40],y:[0,.036],yf:()=>'',xf:v=>v+'%',xl:'one-year return',s:[{f:x=>phi(x,0,12),l:'return distribution',li:75}],
beats:[{cap:'A normal distribution of one-year returns with 12% volatility.',show:[0]},{cap:'The worst 5% of outcomes lie below −19.74%.',area:{s:0,a:-40,b:-19.74,c:'#e6261f'},vl:[{x:-19.74,l:'5% VaR −19.74%',c:'#e6261f'}]},{cap:'VaR is the edge of that tail, not its depth: expected shortfall averages the losses inside it, about −24.8%.',mk:[{x:-24.75,y:.001,l:'ES ≈ −24.8%',c:'#e6261f'}]}]}});
})();
