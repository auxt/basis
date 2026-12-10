(()=>{const X=(id,o)=>BASIS.x(id,o);

X('alt1',{
ex:['Fund, co-investment or direct?','A pension plan wants to put **$100m** into private equity. A deal is expected to earn a **15%** gross return over a year (simplified). Fund terms: **2%** management fee and **20%** carried interest; co-investments alongside the fund carry no fees; a direct team would cost about **1.5%** of assets a year.',
[['Through the fund','Fees on gross return.','15% − 2% = 13%; carry = 20% × 13% = 2.6% ⇒ net ≈ 10.4%'],
['Co-investment','','≈ 15% net, but only in deals the GP offers'],
['Direct investing','','15% − 1.5% = 13.5%, but needs a skilled team and concentrates risk'],
['Choose by capabilities','','Small plans: funds for diversification; large plans: add co-investments; the largest: build direct teams']],
'Net returns of about 10.4% (fund), 15% (co-invest) and 13.5% (direct), with very different demands on the investor.','Fees are the price of access, diversification and expertise; cutting them requires scale and skill.'],
rw:[['Canadian pension model','Large Canadian pension plans built in-house teams to invest directly in companies and infrastructure, cutting external fees.'],
['Co-investment programmes','Sovereign wealth funds and large pensions negotiate co-investment rights alongside their fund commitments.'],
['Illiquidity bites','In late 2008 some endowments heavy in private assets had to raise cash at bad prices or borrow to meet commitments.']],
an:{type:'flow',title:'Inside a private equity fund',intro:'A limited partnership pools investors\' commitments under a general partner.',nodes:[['lp','Limited partners',0,45],['gp','General partner (fund)',50,45],['pc','Portfolio companies',100,45]],
steps:[['lp','gp','capital calls','Investors commit capital; the GP calls it when it finds deals.'],['gp','pc','invest','The fund buys and improves companies.'],['lp','gp','2% management fee','LPs pay an annual management fee.'],['pc','gp','exit proceeds','Companies are sold or listed.'],['gp','lp','distributions','Proceeds flow back to LPs first under the waterfall…'],['pc','lp','co-investment','Large LPs may also invest directly alongside the fund with lower fees.']]}});

X('alt2',{
ex:['IRR vs MOIC','Fund A calls **$100m** today and distributes **$60m** in year 3 and **$90m** in year 5. Fund B calls $100m and returns **$150m** in year 3.',
[['MOIC','','A: 150 / 100 = 1.5×\nB: 150 / 100 = 1.5×'],
['Fund A IRR','Solve −100 + 60/(1 + r)³ + 90/(1 + r)⁵ = 0.','IRR ≈ 10.3%'],
['Fund B IRR','','1.5^(1/3) − 1 = 14.5%'],
['Interpret','','Same multiple, but B returned money faster'],
['Watch for distortions','','Subscription credit lines delay capital calls, raising IRR without changing the multiple']],
'Both funds made 1.5×; A\'s IRR is about 10.3%, B\'s 14.5%.','Look at both: IRR rewards speed, MOIC shows how much money was made. Neither alone tells the whole story.'],
rw:[['Subscription lines','Many private equity funds borrow against investors\' commitments to delay capital calls, which can raise reported IRRs.'],
['Lagging marks','In 2022, private equity valuations fell far less than public markets in the same period, a sign of appraisal smoothing.'],
['High-water marks','Hedge funds that lost money in 2008 could not charge incentive fees until they had recovered their previous peaks.']],
an:{type:'timeline',title:'IRR makes the present value zero',r:.1025675,flows:[[0,-100],[3,60],[5,90]],total:'Sum of PVs',caps:['Fund A: $100m called today, $60m back in year 3 and $90m in year 5.','Discount each flow at the IRR of 10.3%.','The present values sum to zero — the definition of the IRR.']}});

X('alt3',{
ex:['The arithmetic of a leveraged buyout','A buyout fund acquires a company with EBITDA of **€100m** at **10×**, financed **60%** with debt. Over **5 years** EBITDA grows to **€140m** and cash flow cuts debt from **€600m** to **€350m**. It exits at **10×**.',
[['Entry','','Price = 10 × 100 = €1,000m; debt €600m; equity €400m'],
['Exit','','Enterprise value = 10 × 140 = €1,400m; debt €350m ⇒ equity €1,050m'],
['Returns','','MOIC = 1,050 / 400 = 2.63×\nIRR = 2.625^(1/5) − 1 = 21.3%'],
['Where the gain came from','','EBITDA growth: +€400m · debt paydown: +€250m · multiple: 0']],
'Equity grows from €400m to €1,050m: 2.63× and a 21.3% IRR.','Leverage amplifies: without debt the same deal would return 1,400 / 1,000 = 1.4×.'],
rw:[['Barbarians at the gate','KKR\'s 1989 buyout of RJR Nabisco was for years the largest leveraged buyout ever.'],
['A mega-deal','Elon Musk\'s 2022 purchase of Twitter for about $44bn was financed partly with $13bn of bank debt.'],
['Venture power law','In venture capital, a small number of investments typically produce most of a fund\'s returns.']],
an:{type:'bars',mode:'waterfall',title:'From equity in to equity out',intro:'Sources of the buyout\'s gain, in € millions.',items:[['Equity invested',400,'The fund puts in €400m of equity.'],['EBITDA growth',400,'EBITDA grows from 100 to 140: at 10× that adds €400m of value.'],['Debt paydown',250,'Cash flow repays €250m of debt, which accrues to equity.']],total:'Equity at exit',totalCap:'Equity worth €1,050m at exit: 2.63× in five years.'}});

X('alt4',{
ex:['Valuing an office building','An office building has gross rent of **€2.0m**, vacancy of **8%** and operating expenses of **€0.5m**. Comparable buildings sold at a **5.5%** cap rate; with higher interest rates and remote work, buyers now demand **7%**.',
[['Net operating income','','2.0 × (1 − 0.08) − 0.5 = €1.34m'],
['Value at a 5.5% cap rate','','1.34 / 0.055 = €24.4m'],
['Value at 7%','','1.34 / 0.07 = €19.1m'],
['Change in value','','−21% with no change in rent']],
'The building is worth about €24.4m at 5.5% but only €19.1m at 7%.','Cap rates move with interest rates and risk; a 1.5-point rise wipes out a fifth of the value.'],
rw:[['Offices since 2022','Higher interest rates and hybrid working pushed up office cap rates and vacancies, cutting values sharply in many cities.'],
['REITs','Real estate investment trusts give daily liquidity in property, though their prices move more like shares in the short run.'],
['Infrastructure leases','In 2005 Chicago leased its Skyway toll road to private investors for 99 years in exchange for about $1.8bn upfront.']],
an:{type:'curve',title:'Value moves with the cap rate',x:[4,9],y:[10,35],xf:v=>v+'%',yf:v=>'€'+v+'m',xl:'cap rate',yl:'value',s:[{f:c=>1.34/(c/100),l:'value = NOI / cap rate',li:20}],
beats:[{cap:'With NOI of €1.34m, value falls as the cap rate rises.',show:[0]},{cap:'At a 5.5% cap rate the building is worth €24.4m.',pt:{s:0,x:5.5,l:'€24.4m'}},{cap:'At 7% it is worth €19.1m: a 21% fall with no change in rents.',pt:{s:0,x:7,l:'€19.1m'}}]}});

X('alt5',{
ex:['A year in a commodity futures index','An investor holds a fully collateralised long position in commodity futures. Spot prices rise **5%**; the curve is in **contango**, costing **4%** a year in roll; collateral earns **4%**. Next, compare a year in **backwardation** with a **+3%** roll.',
[['Contango year','','5% − 4% + 4% = 5% total'],
['Backwardation year','','5% + 3% + 4% = 12% total'],
['Why roll matters','','Same spot move, seven points of difference from the shape of the curve'],
['Timberland comparison','','Timber can stay "on the stump" and keep growing when prices are low; crops cannot wait']],
'5% in the contango year vs 12% in backwardation, with the same spot move.','Commodity investors earn the futures return, not the spot return; the curve shape matters.'],
rw:[['Negative oil','In April 2020 storage for US crude ran short and the expiring WTI future fell below zero, hammering funds that had to roll positions.'],
['Contango costs','Oil exchange-traded funds that roll near-dated futures lost heavily in 2020 even after spot prices recovered, because of steep contango.'],
['Real assets','Pension funds hold farmland and timberland for income, inflation protection and low correlation with shares.']],
an:{type:'bars',mode:'waterfall',title:'Components of a futures return',intro:'A contango year (%).',unit:'%',items:[['Spot return',5,'Spot prices rise 5%.'],['Roll return',-4,'Rolling into more expensive contracts costs 4%.'],['Collateral',4,'Collateral earns 4% interest.']],total:'Total',totalCap:'Total return 5% — the roll cost erased most of the spot gain.'}});

X('alt6',{
ex:['Merger arbitrage','A company agrees to be bought for **$50** a share in cash. Its shares trade at **$47**; the deal should close in **six months**. If it fails, you estimate the price drops to **$38**.',
[['Gross spread','','(50 − 47) / 47 = 6.38% in six months'],
['Annualised','','1.0638² − 1 ≈ 13.2%'],
['Implied probability of completion','Ignoring time value: p × 3 = (1 − p) × 9.','p = 75%'],
['Risk profile','','Many small gains, occasional large losses: negatively skewed returns']],
'A 6.38% spread (about 13% annualised) priced for a 75% chance of completion.','Merger arbitrage is insurance against deal failure: steady returns with fat left tails, which leverage can make dangerous.'],
rw:[['Microsoft and Activision','Microsoft agreed to buy Activision Blizzard for $95 a share in 2022; the spread swung with regulatory news until the deal closed in October 2023.'],
['LTCM','Long-Term Capital Management used high leverage on relative-value trades and nearly collapsed in 1998, prompting a Fed-coordinated rescue.'],
['Archegos','The 2021 collapse of Archegos showed how hidden leverage through swaps can spread losses to banks.']],
an:{type:'flow',title:'A cash merger arbitrage',intro:'Buy the target below the offer price and wait for the deal to close.',nodes:[['arb','Arbitrageur',0,45],['tgt','Target shares',50,10],['acq','Acquirer',100,45],['reg','Regulators',50,95]],
steps:[['arb','tgt','buy at $47','Buy target shares at $47, below the $50 offer.'],['reg','acq','approval','Regulators and shareholders must approve the deal.'],['acq','arb','$50 cash','If the deal closes, the acquirer pays $50: a $3 gain.'],['tgt','arb','or drop to $38','If it fails, the shares fall to about $38: a $9 loss.']]}});

X('alt7',{
ex:['How safe is a stablecoin?','A dollar stablecoin has **$1bn** of tokens outstanding, backed by reserves: **80%** in short-term Treasury bills and **20%** in deposits at a single bank. That bank fails.',
[['Reserves at risk','','20% × $1bn = $200m'],
['Coverage if the deposits are lost','','800 / 1,000 = $0.80 of reserves per token'],
['Market reaction','','Holders rush to redeem; the token trades below $1 until the deposits are confirmed safe'],
['Lessons','','Reserve quality, concentration, transparency and redemption rights matter more than the peg itself']],
'Up to $200m of reserves at risk; the coin could trade well below $1 until resolved.','A stablecoin is only as stable as its reserves and the legal claim holders have on them.'],
rw:[['USDC and SVB','In March 2023 USDC\'s issuer disclosed $3.3bn of reserves at Silicon Valley Bank; the coin briefly fell below 90 cents before deposits were guaranteed.'],
['Terra','The algorithmic stablecoin TerraUSD lost its peg in May 2022 and collapsed together with its sister token, Luna.'],
['Mainstream access','US regulators approved spot bitcoin exchange-traded products in January 2024, giving investors indirect exposure without holding keys.']],
an:{type:'flow',title:'A transaction on a blockchain',intro:'In a permissionless network, anyone can send transactions and validate blocks.',nodes:[['u','User wallet',0,45],['net','Network nodes',35,45],['val','Validators',70,45],['chain','Blockchain',100,45]],
steps:[['u','net','signed transaction','A user signs a transaction with a private key and broadcasts it.'],['net','val','pending transactions','Nodes share pending transactions.'],['val','chain','new block','Validators — chosen by stake under proof of stake, or by computation under proof of work — add a block.'],['chain','u','confirmed','Once confirmed, the record is extremely hard to change.']]}});
})();
