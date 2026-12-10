(()=>{const X=(id,o)=>BASIS.x(id,o);

X('cf1',{
ex:['Partnership or corporation?','Two founders expect **€1,000,000** of annual profit and will distribute all of it. Personal income tax is **40%**; corporate tax is **25%**; dividends are taxed at **25%**.',
[['As a partnership','Profit passes through and is taxed once at personal rates.','1,000,000 × (1 − 0.40) = €600,000 after tax'],
['As a corporation: company level','','Corporate tax: 1,000,000 × 25% = 250,000 ⇒ dividend 750,000'],
['As a corporation: shareholder level','','Dividend tax: 750,000 × 25% = 187,500 ⇒ €562,500 after tax'],
['Effective tax rate on the corporation','','1 − 562,500 / 1,000,000 = 43.75%'],
['Weigh what the corporation buys','','Limited liability, easier transfer of ownership, access to outside equity — at a tax cost of €37,500 a year here']],
'The partnership keeps €600,000; the corporation €562,500, an effective rate of 43.75%.','Tax is one factor. Founders planning to raise outside capital or limit personal liability usually accept the corporate form.'],
rw:[['Funds as partnerships','Most private equity and venture capital funds are limited partnerships: the manager is the general partner and investors are limited partners with capped liability.'],
['Listing without raising money','Spotify listed on the New York Stock Exchange in 2018 through a direct listing: existing shares began trading, but no new capital was raised.'],
['The SPAC wave','In 2020–21 hundreds of companies went public by merging with special purpose acquisition companies, a faster but often costly route.']],
an:{type:'flow',title:'Where corporate profit goes',intro:'A corporation is a separate entity: its profit is taxed, then distributions are taxed again.',nodes:[['inv','Shareholders',0,10],['co','Corporation',50,10],['gov','Government',50,95],['own','Shareholders after tax',100,10]],
steps:[['inv','co','equity','Shareholders invest equity and own the residual claim; their liability is limited to that investment.'],['co','gov','25% tax','The company pays corporate tax on its profit: €250,000.'],['co','own','dividend €750k','The rest is paid out as dividends.'],['own','gov','25% dividend tax','Shareholders pay tax again on the dividends: €187,500. That is double taxation.']]}});

X('cf2',{
ex:['Why shareholders may like a bad project','A company owes **€80** of debt due next year. It can choose a safe project worth **€100** for certain, or a risky one worth **€150** or **€40** with equal probability.',
[['Value of each project','','Safe: €100\nRisky: 0.5 × 150 + 0.5 × 40 = €95'],
['Payoffs with the safe project','','Debt gets 80; equity gets 100 − 80 = 20'],
['Payoffs with the risky project','Equity cannot lose more than it has; debt absorbs the bad state.','Good state: debt 80, equity 70\nBad state: debt 40, equity 0\nExpected: debt 60, equity 35'],
['Compare','','Shareholders gain 35 − 20 = +15; creditors lose 80 − 60 = −20; the firm loses €5 of value']],
'Shareholders prefer the risky project (€35 vs €20) even though it destroys €5 of value, at creditors\' expense.','This conflict is why lenders demand covenants, collateral and higher rates from highly leveraged borrowers.'],
rw:[['Covenants','Loan agreements restrict asset sales, extra borrowing and dividends precisely to stop shareholders shifting risk onto lenders.'],
['Stakeholder purpose','In 2019 the US Business Roundtable issued a statement redefining the purpose of a corporation to serve all stakeholders, not only shareholders.'],
['Workers on the board','Under German co-determination, employees of large companies elect half the members of the supervisory board.']],
an:{type:'bars',title:'Who gains from the risky project?',intro:'Compare a safe project (A) with a risky one (B) for a firm that owes €80.',items:[['Firm value A',100,'Safe project A is worth €100.'],['Firm value B',95,'Risky project B is worth only €95 in expectation.','#e6261f'],['Equity A',20,'With A, shareholders get €20.'],['Equity B',35,'With B, shareholders expect €35: they keep the upside, creditors bear the downside.','#00a05a'],['Debt A',80,'With A, creditors are paid in full: €80.'],['Debt B',60,'With B, creditors expect only €60.','#e6261f']]}});

X('cf3',{
ex:['Can minority shareholders win a board seat?','A company has **1,000,000** shares and **5** board seats up for election. An activist fund owns **300,000** shares (30%).',
[['Statutory voting','Each seat is voted separately; the majority wins every seat.','The 700,000-share majority elects all 5 directors; the fund elects 0'],
['Cumulative voting: total votes','','Fund: 300,000 × 5 = 1,500,000 votes, all on one candidate if it likes'],
['Shares needed to guarantee one seat','','Shares / (seats + 1) + 1 = 1,000,000 / 6 + 1 = 166,668'],
['Seats the fund can secure','','300,000 / 166,667 = 1.8 ⇒ 1 seat guaranteed']],
'Under cumulative voting the fund can guarantee one of five seats; under statutory voting it gets none.','Cumulative voting gives minorities a voice; companies that oppose activists often prefer statutory voting and staggered boards.'],
rw:[['After Enron and WorldCom','The accounting scandals of 2001–02 led to the US Sarbanes–Oxley Act, which strengthened audit committees and made executives certify financial statements.'],
['Wirecard','In 2020 the German payments firm admitted that €1.9 billion of cash on its balance sheet probably did not exist — a failure of board oversight, audit and supervision.'],
['Say on pay','Shareholders in many markets now vote on executive pay; low support pushes boards to redesign pay plans.']],
an:{type:'flow',title:'Who oversees whom',intro:'Corporate governance is a set of checks between owners, the board and managers.',nodes:[['sh','Shareholders',0,45],['bd','Board of directors',40,45],['mg','Management',80,45],['au','External auditor',40,100],['ac','Activist investor',0,100]],
steps:[['sh','bd','elect','Shareholders elect the board, by statutory or cumulative voting, often by proxy.'],['bd','mg','hire and oversee','The board hires, pays and oversees management, through committees for audit, pay and nominations.'],['mg','sh','reports','Management reports results to shareholders.'],['au','bd','audit findings','The external auditor reports to the board\'s audit committee, not to management.'],['ac','sh','proxy contest','An activist can campaign among shareholders to replace directors or change strategy.']]}});

X('cf4',{
ex:['A retailer\'s cash cycle','A retailer has annual revenue **€3,650m**, COGS **€2,555m**, receivables **€150m**, inventory **€420m** and payables **€280m**.',
[['Daily figures','','Daily sales = 3,650 / 365 = €10m; daily COGS = 2,555 / 365 = €7m'],
['Days measures','','DSO = 150 / 10 = 15 days\nDIO = 420 / 7 = 60 days\nDPO = 280 / 7 = 40 days'],
['Cash conversion cycle','','CCC = 15 + 60 − 40 = 35 days'],
['Value of faster stock turnover','Cutting inventory by 10 days of COGS:','10 × €7m = €70m of cash released'],
['Should it take a 1/10 net 30 discount?','Cost of paying on day 30 instead of day 10:','(1 + 1/99)^(365/20) − 1 ≈ 20.1% a year ⇒ take the discount if funding costs less']],
'A 35-day cash conversion cycle; trimming 10 days of inventory frees €70m.','Working capital is financing the business needs every day: shortening the cycle is a cheap source of cash.'],
rw:[['Negative cycles','Some large retailers and platforms collect cash from customers before paying suppliers, running negative cash conversion cycles that fund their growth.'],
['Supply-chain finance','Banks and fintechs let companies stretch payables while suppliers get paid early. The 2021 collapse of Greensill Capital showed how opaque such funding can become.'],
['Cash at the till','Supermarkets are paid immediately at checkout while paying suppliers weeks later — a structural source of working capital.']],
an:{type:'flow',title:'The cash conversion cycle',intro:'Cash leaves when suppliers are paid and returns when customers pay.',nodes:[['sup','Supplier',0,10],['co','Company',50,10],['stk','Inventory',50,90],['cus','Customer',100,50]],
steps:[['sup','stk','goods on credit','Day 0: goods arrive on credit — no cash out yet.'],['stk','cus','sale after 60 days','On average goods sit 60 days before they are sold (DIO).'],['co','sup','pay after 40 days','The company pays the supplier after 40 days (DPO): cash goes out.'],['cus','co','cash after 15 more days','Customers pay 15 days after the sale (DSO). Cash was out for 60 + 15 − 40 = 35 days.']]}});

X('cf5',{
ex:['Should we build the solar farm?','A solar farm costs **€10.0m**. It produces after-tax cash flows of **€1.3m** a year for **12 years**, with no salvage value. The cost of capital is **7%**.',
[['PV of the cash flows','12-year annuity at 7%.','Annuity factor = [1 − 1.07⁻¹²] / 0.07 = 7.943\nPV = 1.3 × 7.943 = €10.33m'],
['NPV','','NPV = 10.33 − 10.00 = +€0.33m'],
['IRR','Rate where the annuity factor equals 10 / 1.3 = 7.692.','IRR ≈ 7.6%'],
['Payback','','10.0 / 1.3 = 7.7 years'],
['A real option','If the site can host a second phase once costs fall, that option adds value the base NPV ignores.','NPV with option = 0.33 + value of the option to expand']],
'Accept: NPV is +€0.33m and the IRR of about 7.6% beats the 7% cost of capital.','The margin is thin, so test sensitivity: if annual cash flow fell to €1.25m, NPV would turn slightly negative.','BA II Plus: CF0 −10, C01 1.3, F01 12, NPV I = 7 CPT → 0.33; IRR CPT → 7.6'],
rw:[['Utility investment','Utilities and infrastructure owners approve power plants, grids and pipelines by comparing project returns with their cost of capital.'],
['Waiting has value','Oil companies often hold undeveloped fields until prices justify drilling — a real option to delay.'],
['Capital allocation','Boards compare internal projects with acquisitions, dividends and buybacks: money should go where returns most exceed the cost of capital.']],
an:{type:'timeline',title:'The solar farm\'s cash flows',r:.07,flows:[[0,-10],...Array.from({length:12},(_,i)=>[i+1,1.3])],total:'NPV',caps:['An outlay of €10m today, then €1.3m a year for 12 years (in € millions).','Discount each year\'s cash flow at 7%: year 1 is worth 1.21 today, year 12 only 0.58.','The discounted inflows of €10.33m exceed the €10m outlay: NPV ≈ +€0.33m.']}});

X('cf6',{
ex:['Adding debt to an all-equity firm','A firm earns a perpetual **EBIT of €100m**; the tax rate is **25%** and its unlevered cost of capital **10%**. It borrows **€300m** at **5%** to buy back shares (MM with taxes).',
[['Unlevered value','','V_U = EBIT(1 − t) / r₀ = 75 / 0.10 = €750m'],
['Value of the tax shield','','tD = 0.25 × 300 = €75m ⇒ V_L = €825m; equity = 825 − 300 = €525m'],
['New cost of equity','','r_e = 10% + (10% − 5%)(1 − 0.25)(300 / 525) = 12.14%'],
['WACC','','(300/825) × 5% × 0.75 + (525/825) × 12.14% = 1.36% + 7.73% = 9.09%'],
['Check','','V_L = 75 / 0.0909 = €825m ✓']],
'Firm value rises from €750m to €825m; the cost of equity rises to 12.14% and WACC falls to 9.09%.','Beyond some point, distress costs (not in MM) outweigh the tax shield — that is the static trade-off.'],
rw:[['Borrowing to buy back shares','In 2013 Apple, despite holding large cash balances, issued $17bn of bonds — then a record — partly to fund shareholder returns.'],
['Leveraged buyouts','Private equity owners load companies with debt, using the tax shield and cash-flow discipline — and risking distress if earnings fall.'],
['Different industries, different leverage','Regulated utilities with stable cash flows carry much more debt than young technology firms whose value lies in intangibles.']],
an:{type:'bars',mode:'waterfall',title:'Where the extra value comes from',intro:'Modigliani–Miller with corporate taxes, in € millions.',items:[['Unlevered value',750,'The all-equity firm is worth €750m.'],['Tax shield',75,'Interest is tax-deductible: €300m of debt adds tD = €75m.']],total:'Levered value',totalCap:'The levered firm is worth €825m — before any financial distress costs.'}});

X('cf7',{
ex:['Do the unit economics of a subscription work?','A software company charges **€30** a month, earns an **80%** gross margin, loses **2.5%** of customers each month, and spends **€300** to acquire each new customer.',
[['Average customer lifetime','','1 / 2.5% = 40 months'],
['Lifetime value','Gross profit per month × lifetime.','LTV = 30 × 0.8 × 40 = €960'],
['LTV to acquisition cost','','960 / 300 = 3.2×'],
['Payback period','','300 / (30 × 0.8) = 12.5 months']],
'Each customer is worth €960 against €300 to acquire them: LTV/CAC of 3.2 and a payback of just over a year.','A common rule of thumb is LTV/CAC above about 3; if churn rose to 5% a month, LTV would halve to €480.'],
rw:[['Subscriptions','Streaming services and software companies earn recurring revenue; analysts watch subscriber growth, churn and revenue per user.'],
['Razors and blades','Shaving brands sell handles cheaply and earn margins on replacement blades; printer makers do the same with ink.'],
['Franchising','Fast-food chains such as McDonald\'s franchise most restaurants, earning rents and royalties while franchisees fund and run the outlets.']],
an:{type:'flow',title:'A two-sided platform and its network effect',intro:'A ride-hailing platform connects two groups that each attract the other.',nodes:[['r','Riders',0,45],['p','Platform',50,45],['d','Drivers',100,45]],
steps:[['r','p','fares','Riders pay fares through the app.'],['p','d','earnings','The platform pays drivers and keeps a commission.'],['d','r','shorter waits','More drivers mean shorter waits, which attracts more riders.'],['r','d','more trips','More riders mean more trips per driver, which attracts more drivers: the network effect that makes the platform harder to compete with.']]}});
})();
