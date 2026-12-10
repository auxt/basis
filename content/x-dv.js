(()=>{const X=(id,o)=>BASIS.x(id,o);
const N=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
const bs=(S,K,T,r,v)=>{if(S<=0)return 0;const d1=(Math.log(S/K)+(r+v*v/2)*T)/(v*Math.sqrt(T)),d2=d1-v*Math.sqrt(T);return S*N(d1)-K*Math.exp(-r*T)*N(d2)};

X('dv1',{
ex:['Futures through a clearing house','A trader buys **10** crude oil futures at **$80** a barrel; each contract covers **1,000** barrels. Initial margin is **$6,000** per contract. The next day the price settles at **$76**.',
[['Notional exposure','','10 × 1,000 × $80 = $800,000'],
['Margin posted and leverage','','10 × $6,000 = $60,000 ⇒ exposure is 13.3× the margin'],
['Daily settlement','','Loss = 10 × 1,000 × ($80 − $76) = $40,000, paid that day'],
['Counterparty','','The clearing house is the counterparty to both sides, protected by margin and default funds'],
['The OTC alternative','','A customised forward with a bank could match exact dates and grades, but carries bilateral credit risk unless collateralised']],
'$800,000 of oil exposure for $60,000 of margin; a $4 fall costs $40,000 the same day.','Exchange-traded contracts trade flexibility for safety and transparency; OTC contracts the reverse.'],
rw:[['Reform after 2008','At the 2009 Pittsburgh summit, G20 leaders agreed that standardised OTC derivatives should be centrally cleared and reported.'],
['AIG','AIG sold huge amounts of credit protection without posting enough collateral; when it was downgraded in 2008, collateral calls it could not meet led to a government rescue.'],
['Clearing houses','CME, ICE and Eurex clear trillions of dollars of contracts, collecting margin daily from every member.']],
an:{type:'flow',title:'Central clearing',intro:'The clearing house steps between buyer and seller.',nodes:[['b','Buyer',0,45],['ccp','Clearing house (CCP)',50,45],['s','Seller',100,45]],
steps:[['b','ccp','buy 10 futures','The buyer\'s trade is novated: the CCP becomes the seller to the buyer…'],['s','ccp','sell 10 futures','…and the buyer to the seller. Neither faces the other\'s credit risk.'],['b','ccp','$60,000 margin','Both post initial margin.'],['b','ccp','$40,000 loss','Prices fall $4: the buyer pays $40,000 of variation margin…'],['ccp','s','$40,000 gain','…which the CCP passes to the seller the same day.']]}});

X('dv2',{
ex:['A gold miner chooses a hedge','A miner will sell gold in one year. It can **sell forward at $2,300** an ounce, or **buy a put** with a strike of **$2,250** for **$40**. Compare outcomes at spot prices of **$2,100** and **$2,600**.',
[['Forward at $2,100','','Receives $2,300 regardless: +$200 vs spot'],
['Put at $2,100','Exercise the put.','$2,250 − $40 premium = $2,210 net'],
['Forward at $2,600','','Still $2,300: gives up $300 of upside'],
['Put at $2,600','Let the put expire and sell at spot.','$2,600 − $40 = $2,560 net'],
['Trade-off','','Forward: no cost, no upside. Put: pays $40 for a floor and keeps the upside']],
'Forward: $2,300 in both cases. Put: $2,210 if gold falls, $2,560 if it rises.','A forward commitment locks in a price; a contingent claim buys protection while keeping upside, at a premium.'],
rw:[['Fuel hedging','Southwest Airlines became known for large jet-fuel hedges in the 2000s that saved it billions when oil prices surged.'],
['Credit default swaps','During the euro-area debt crisis, CDS on Greek government bonds let investors buy protection against default — a contingent claim on a credit event.'],
['Producer hedge books','Mining and oil companies disclose hedge books; some cut hedging after missing out on large price rises.']],
an:{type:'curve',title:'Price received at different spot prices',x:[1900,2800],y:[1900,2800],xf:v=>'$'+v,yf:v=>'$'+v,xl:'spot price in one year',yl:'net price received',s:[{f:s=>s,c:'var(--mute)',d:1,l:'unhedged',li:115},{f:()=>2300,c:'#e6261f',l:'forward $2,300',li:10},{f:s=>Math.max(s,2250)-40,l:'put, K $2,250',li:110}],
beats:[{cap:'Unhedged, the miner simply receives the spot price.',show:[0]},{cap:'Selling forward fixes $2,300 at every spot price.',show:[1]},{cap:'Buying the put sets a floor of $2,210 net, while keeping the upside minus the $40 premium.',show:[2]},{cap:'At $2,600 the forward leaves $300 on the table; the put still gets $2,560.',vl:[{x:2600,l:'$2,600'}]}]}});

X('dv3',{
ex:['An airline\'s hedge and its basis risk','An airline will buy **10m gallons** of jet fuel. It hedges with Brent crude futures with a notional of **$25m**. Jet fuel rises from **$2.50 to $3.00** a gallon (+20%); Brent rises **15%**.',
[['Extra fuel cost','','10m × $0.50 = $5.0m'],
['Hedge gain','','$25m × 15% = $3.75m'],
['Net effect','','−5.0 + 3.75 = −$1.25m'],
['Source of the gap','Jet fuel and Brent did not move together.','Basis risk: 75% of the cost rise was hedged'],
['Accounting','Designated as a cash flow hedge.','Hedge gains sit in OCI until the fuel is used, then offset fuel expense']],
'The hedge recovered $3.75m of a $5.0m cost increase; basis risk left $1.25m unhedged.','A cross-hedge reduces risk but cannot remove it; hedge accounting stops the timing mismatch from distorting profit.'],
rw:[['Metallgesellschaft','In 1993 Metallgesellschaft\'s US unit lost more than $1bn on a rolling oil-futures hedge when funding the margin calls became unsustainable.'],
['UK pensions in 2022','Pension funds hedging interest-rate risk with derivatives faced huge collateral calls when gilt yields jumped in September 2022 — a liquidity risk, not a hedging failure.'],
['Corporate use','Most large non-financial companies use derivatives to hedge currency, interest-rate and commodity risk, and report them under hedge accounting.']],
an:{type:'bars',mode:'waterfall',title:'Exposure, hedge and what is left',intro:'In $ millions.',items:[['Extra fuel cost',-5,'Jet fuel rises 20%: the airline pays $5.0m more.'],['Hedge gain',3.75,'Brent futures gain 15% on $25m: +$3.75m.']],total:'Net',totalCap:'Net cost of $1.25m: basis risk from hedging jet fuel with crude oil.'}});

X('dv4',{
ex:['Index futures arbitrage','An equity index is at **5,000**; dividends with a present value of **40** index points will be paid in the next three months. The risk-free rate is **5%**. The three-month future trades at **5,040**.',
[['Fair futures price','','F₀ = (5,000 − 40) × 1.05^0.25 = 4,960 × 1.01227 = 5,020.87'],
['Compare','','Market 5,040 > fair 5,020.87 ⇒ futures overpriced by 19.13 points'],
['Cash-and-carry','','Borrow 5,000, buy the index basket, sell the future at 5,040'],
['At expiry','','Deliver (or cash-settle) at 5,040; dividends and the loan repayment net to 5,020.87 ⇒ profit ≈ 19.13 points'],
['A commodity with storage','Gold at $2,300, storage PV $10, 1 year, 5%:','F₀ = (2,300 + 10) × 1.05 = $2,425.50']],
'The future should be 5,020.87; at 5,040 a cash-and-carry earns about 19 points riskless.','Arbitrage keeps futures close to cost-of-carry values; the remaining gaps are trading costs and financing differences.'],
rw:[['Negative oil prices','On 20 April 2020 the expiring WTI crude future settled at about −$37 a barrel: storage was nearly full, so the cost of carry exploded.'],
['Index arbitrage','Market makers continuously trade baskets against index futures, keeping futures prices in line with fair value.'],
['Gold carry','Gold futures normally trade above spot by roughly the financing cost, because gold is cheap to store and earns no income.']],
an:{type:'flow',title:'A cash-and-carry trade',intro:'When the future is too expensive, buy the asset and sell the future.',nodes:[['arb','Arbitrageur',50,45],['bank','Lender',0,10],['mkt','Stock market',0,90],['fut','Futures market',100,45]],
steps:[['bank','arb','borrow 5,000','Borrow the cost of the index basket at 5%.'],['arb','mkt','buy the basket','Buy the shares in the index.'],['arb','fut','sell future at 5,040','Sell the overpriced future.'],['mkt','arb','dividends 40','Collect dividends while holding the shares.'],['fut','arb','settle at 5,040','At expiry the position settles at 5,040; repaying the loan leaves about 19 points of riskless profit.']]}});

X('dv5',{
ex:['Locking in a borrowing rate with an FRA','A company will borrow **€10m** for six months, starting in three months. It buys a **3×9 FRA** at **4.00%**. At settlement the six-month rate is **4.60%**.',
[['Rate difference','','4.60% − 4.00% = 0.60%'],
['Interest difference over the period','','10m × 0.60% × 180 / 360 = €30,000'],
['Discount to settlement date','Paid at the start of the period.','30,000 / (1 + 0.046 × 180 / 360) = €29,326'],
['Net borrowing cost','','The company borrows at 4.60% but receives €29,326: its effective rate is 4.00%']],
'The bank pays the company €29,326, locking its cost at 4.00%.','An FRA has zero value at inception; afterwards its value moves with forward rates.'],
rw:[['Corporate treasuries','Companies planning future borrowing use FRAs, futures or forward-starting swaps to fix rates in advance.'],
['Reading expectations','Short-term interest-rate futures and FRA rates show the path of policy rates the market expects.'],
['After LIBOR','Most new FRAs and short-term futures now reference risk-free rates such as €STR and SOFR.']],
an:{type:'flow',title:'An FRA at settlement',intro:'The FRA settles the difference between the agreed and the market rate.',nodes:[['co','Company',0,45],['bk','FRA bank',100,10],['ln','Lender',100,90]],
steps:[['co','bk','buy 3×9 FRA at 4.00%','Today: the company buys an FRA at 4.00%. Nothing is paid.'],['ln','co','€10m at 4.60%','In three months it borrows €10m at the market rate of 4.60%.'],['bk','co','€29,326','The FRA pays the discounted rate difference: €29,326.'],['co','ln','interest at 4.60%','Higher interest on the loan is offset by the FRA gain: an effective 4.00%.']]}});

X('dv6',{
ex:['A futures margin account, day by day','You buy **2** Bund futures at **130.00**; each point is worth **€1,000** per contract. Initial margin is **€4,000** and maintenance **€3,200** per contract. Settlements: day 1 **129.20**, day 2 **128.50**, day 3 **129.60**.',
[['Opening balance','','2 × 4,000 = €8,000 (maintenance level €6,400)'],
['Day 1','','−0.80 × 1,000 × 2 = −1,600 ⇒ €6,400: at, not below, maintenance — no call'],
['Day 2','','−0.70 × 1,000 × 2 = −1,400 ⇒ €5,000 < 6,400 ⇒ margin call of €3,000 back to €8,000'],
['Day 3','','+1.10 × 1,000 × 2 = +2,200 ⇒ €10,200; the excess can be withdrawn'],
['Net position','','Futures price 129.60 vs 130.00 entry: total loss €800 = deposits 11,000 − balance 10,200']],
'A €3,000 margin call on day 2; by day 3 the account holds €10,200.','Daily settlement turns price moves into cash moves: a hedge can be right in the end and still need cash along the way.'],
rw:[['Nickel 2022','In March 2022 a spike in nickel prices led the London Metal Exchange to suspend trading and cancel trades, after margin calls threatened members.'],
['Energy margin spirals','European energy companies hedging on exchanges faced enormous margin calls in 2022 as gas prices soared; several governments provided liquidity support.'],
['Futures vs forwards','Daily settlement is why futures and forward prices can differ slightly when interest rates move with the underlying.']],
an:{type:'bars',title:'Margin balance by day',intro:'Two Bund futures; maintenance level €6,400.',unit:'€',items:[['Day 0',8000,'Post €8,000 of initial margin.'],['Day 1',6400,'Price falls 0.80: −€1,600. Exactly at maintenance — no call.','#e0a100'],['Day 2',5000,'Falls another 0.70: −€1,400. Below €6,400 — margin call for €3,000.','#e6261f'],['After call',8000,'You deposit €3,000 to restore €8,000.'],['Day 3',10200,'Price rises 1.10: +€2,200. Excess margin can be withdrawn.','#00a05a']]}});

X('dv7',{
ex:['Valuing a swap after rates rise','A company receives fixed **3.0%** on **€100m** in an interest rate swap with **3 years** left. Current discount factors are **0.9662, 0.9336, 0.9017**; the current 3-year swap rate is **3.5%**.',
[['Check the market swap rate','','(1 − 0.9017) / (0.9662 + 0.9336 + 0.9017) = 0.0983 / 2.8015 = 3.51%'],
['Rate gap per year','','3.0% − 3.5% = −0.5% on €100m = −€0.5m a year'],
['Value to the fixed receiver','','−0.5m × 2.8015 = −€1.40m'],
['Value to the fixed payer','','+€1.40m']],
'The receive-fixed swap is worth −€1.40m; rates have risen since it was agreed.','A receive-fixed swap behaves like a long bond: it loses value when rates rise.'],
rw:[['Swapping debt','Companies that issue fixed-rate bonds often swap them to floating to match floating-rate assets or to bet on falling rates.'],
['Hammersmith & Fulham','In 1991 the UK House of Lords ruled that a London council\'s large swap trading had been outside its legal powers, voiding the contracts.'],
['The largest derivatives market','Interest rate swaps are the largest OTC derivatives market by notional amount, and most are centrally cleared.']],
an:{type:'flow',title:'The two legs of a swap',intro:'A plain interest rate swap exchanges fixed for floating on a notional amount.',nodes:[['co','Company (receives fixed)',0,45],['bk','Bank (pays fixed)',100,45]],
steps:[['bk','co','fixed 3.0% × €100m','The company receives €3.0m a year fixed.'],['co','bk','floating rate × €100m','It pays the floating rate, reset each period.'],['bk','co','value −€1.40m','Market swap rates have risen to 3.5%: receiving 3.0% is now worth −€1.40m to the company.']]}});

X('dv8',{
ex:['Intrinsic value, time value and bounds','A share trades at **€105**. A six-month call with strike **€100** costs **€9.20**; a put with the same terms costs **€2.30**. The risk-free rate is **4%**.',
[['Call intrinsic and time value','','Intrinsic = 105 − 100 = 5.00; time value = 9.20 − 5.00 = 4.20'],
['Put intrinsic and time value','Out of the money.','Intrinsic = 0; time value = 2.30'],
['Lower bound for the European call','','105 − 100 / 1.04^0.5 = 105 − 98.06 = 6.94 ⇒ 9.20 is above it ✓'],
['What would raise both prices?','','Higher volatility or longer time to expiry'],
['What if a large dividend is announced?','','The call falls and the put rises']],
'The call is worth 5 intrinsic plus 4.20 time value; the put is all time value.','Time value pays for the chance that the option ends further in the money; it decays to zero at expiry.'],
rw:[['The fear gauge','The VIX index measures the volatility implied by S&P 500 option prices; it spikes in sell-offs, as it did in March 2020.'],
['Employee options','Companies value employee share options with option-pricing models and expense their fair value over the vesting period.'],
['Retail options boom','Trading in short-dated equity options by retail investors surged from 2020 onward.']],
an:{type:'curve',title:'A call\'s value before expiry',x:[60,140],y:[0,45],xl:'share price (€)',yl:'call value (€)',s:[{f:s=>Math.max(0,s-100),c:'var(--mute)',d:1,l:'value at expiry (intrinsic)',li:105},{f:s=>bs(s,100,.5,.04,.25),l:'six months to expiry',li:30},{f:s=>bs(s,100,.5,.04,.45),c:'#e6261f',l:'higher volatility',li:40}],
beats:[{cap:'At expiry a call is worth only its intrinsic value: max(0, S − K).',show:[0]},{cap:'Before expiry it is worth more: the gap above the kink is time value, largest at the money.',show:[1]},{cap:'At €105 the call is worth about €9.20: €5 intrinsic plus €4.20 of time value.',pt:{s:1,x:105,l:'≈ €9.20'}},{cap:'Higher volatility raises the value everywhere — more chance of a big move, with losses still capped.',show:[2]}]}});

X('dv9',{
ex:['A put–call parity arbitrage','A share trades at **€52**. Six-month European options with strike **€50**: call **€4.50**, put quoted at **€2.20**. The risk-free rate is **4%**.',
[['Parity value of the put','','p = c + K / (1 + r)ᵀ − S = 4.50 + 49.03 − 52.00 = €1.53'],
['Compare','','Quoted €2.20 > €1.53 ⇒ the put is €0.67 too expensive'],
['Trade today','Sell the expensive side, buy the cheap side.','Sell put +2.20 · short share +52.00 · buy call −4.50 · lend PV(K) −49.03 ⇒ +€0.67 now'],
['At expiry if S = €45','','Call worthless; put assigned: buy share at 50 using the loan proceeds (50) to close the short ⇒ 0'],
['At expiry if S = €60','','Put worthless; exercise call at 50, paid from the loan, to close the short ⇒ 0']],
'Lock in €0.67 today with zero net payoff at expiry.','Parity ties calls, puts, the share and a bond together; market makers keep them aligned.'],
rw:[['Conversions and reversals','Options market makers run "conversions" and "reversals" — exactly these parity trades — to earn small mispricings.'],
['Synthetic positions','Traders build synthetic long shares (long call, short put) when shares are hard to borrow or to finance cheaply.'],
['Reading the market','Deviations from parity reveal implied dividends and stock-borrowing costs.']],
an:{type:'bars',title:'Two portfolios with the same payoff',intro:'Fiduciary call (call + bond) vs protective put (put + share), at parity prices.',unit:'€',items:[['Call',4.5,'Call: €4.50.'],['PV of strike',49.03,'Bond paying €50 at expiry: €49.03. Fiduciary call = €53.53.'],['Put (parity)',1.53,'Put at its parity value: €1.53.','#00a05a'],['Share',52,'Share: €52.00. Protective put = €53.53 — the same. The quoted put at €2.20 is too expensive.','#00a05a']]}});

X('dv10',{
ex:['Valuing a put on a one-period tree','A share at **€50** can rise to **€62.50** (u = 1.25) or fall to **€40** (d = 0.80). The risk-free rate is **5%** per period. Value a put with strike **€50**, and check parity with the call worth **€6.61**.',
[['Risk-neutral probability','','q = (1.05 − 0.80) / (1.25 − 0.80) = 0.5556'],
['Payoffs','','Up: max(0, 50 − 62.50) = 0\nDown: max(0, 50 − 40) = 10'],
['Put value','','p = (0.5556 × 0 + 0.4444 × 10) / 1.05 = €4.23'],
['Hedge ratio','','(0 − 10) / (62.50 − 40) = −0.444: hold 0.444 shares per put sold to hedge'],
['Parity check','','c − p = 6.61 − 4.23 = 2.38; S − K / 1.05 = 50 − 47.62 = 2.38 ✓']],
'The put is worth €4.23, consistent with put–call parity.','The binomial model prices by replication; real-world probabilities of up and down moves never enter.'],
rw:[['American options','Binomial trees are widely used to value American options, checking at each node whether early exercise is optimal.'],
['Employee share options','Companies often value employee options with lattice models that handle vesting and early exercise.'],
['Real options','Analysts use the same trees to value options to expand, delay or abandon projects.']],
an:{type:'flow',title:'A one-period binomial tree',intro:'Two possible prices next period; risk-neutral probabilities price the option.',nodes:[['s0','Today: S = €50',0,45],['u','Up: S = €62.50, put pays 0',100,0],['d','Down: S = €40, put pays 10',100,100]],
steps:[['s0','u','× 1.25','The share can rise 25%…'],['s0','d','× 0.80','…or fall 20%.'],['u','s0','q = 0.556','Weight the up payoff (0) by the risk-neutral probability 0.556…'],['d','s0','1 − q = 0.444','…and the down payoff (10) by 0.444, then discount at 5%: the put is worth €4.23.']]}});
})();
