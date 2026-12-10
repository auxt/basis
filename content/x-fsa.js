(()=>{const X=(id,o)=>BASIS.x(id,o);

X('fsa1',{
ex:['A banker reads an annual report','Your bank is asked to lend **€5m** to a mid-sized manufacturer. From its annual report: current assets **€800m**, current liabilities **€500m**, total debt **€1,200m**, EBITDA **€300m**. The auditor\'s report includes a paragraph on a "material uncertainty related to going concern".',
[['State the purpose','','Decide whether the borrower can repay a new loan on time'],
['Liquidity','','Current ratio = 800 / 500 = 1.6'],
['Leverage','','Debt / EBITDA = 1,200 / 300 = 4.0×'],
['Read the audit report','A going-concern paragraph means the auditor has significant doubt the company can continue operating.','Read the related note: refinancing deadlines, covenant breaches, liquidity forecasts'],
['Conclude','','Ratios are acceptable on their own, but the going-concern doubt dominates: decline, or lend only with strong security and covenants']],
'Do not lend on standard terms: the going-concern uncertainty outweighs reasonable ratios.','Numbers are only part of financial statement analysis; the notes, the auditor\'s report and management commentary often matter more.'],
rw:[['A shared language','IFRS Standards are required in more than 140 jurisdictions, which makes companies\' accounts broadly comparable across borders.'],
['When the audit fails','Wirecard\'s auditor could not confirm €1.9 billion of cash in 2020; the company collapsed within days of the admission.'],
['Reading beyond the numbers','Analysts routinely read the notes for related-party deals, contingent liabilities and changes in accounting policies before they trust a ratio.']],
an:{type:'flow',title:'From the books to the analyst',intro:'Several parties stand between a company\'s transactions and the numbers you analyse.',nodes:[['m','Management',0,10],['fs','Financial statements and notes',50,10],['a','External auditor',50,90],['ss','Standard-setters',0,90],['r','Regulator',100,90],['an','Analyst and investors',100,10]],
steps:[['ss','m','IFRS / US GAAP','Standard-setters such as the IASB and FASB write the rules.'],['m','fs','prepare','Management prepares the statements and notes, making many estimates.'],['a','fs','audit opinion','The auditor tests them and issues an opinion: unqualified, qualified or adverse.'],['r','fs','enforce','Regulators such as securities commissions enforce filing rules.'],['fs','an','analyse','Analysts read the statements, notes, commentary and audit report.']]}});

X('fsa2',{
ex:['Basic and diluted EPS','Net income is **€50m**; preferred dividends **€2m**; weighted average shares **20m**. There are **1m** options with an exercise price of **€30** (average share price **€40**), and **€100m** of 4% convertible bonds convertible into **2m** shares. Tax rate 25%.',
[['Basic EPS','','(50 − 2) / 20 = €2.40'],
['Options: treasury stock method','Exercise proceeds buy back shares at the average price.','Proceeds 30m buy 0.75m shares ⇒ net new shares 0.25m'],
['Convertible: if-converted method','Add back after-tax interest; add the new shares.','Interest saved = 4m × 0.75 = 3m; new shares 2m\nPer-share effect = 3 / 2 = €1.50 < €2.40 ⇒ dilutive'],
['Diluted EPS','','(48 + 3) / (20 + 0.25 + 2) = 51 / 22.25 = €2.29']],
'Basic EPS €2.40; diluted EPS €2.29.','A security is included in diluted EPS only if it lowers EPS; one that would raise it is antidilutive and left out.'],
rw:[['Subscription revenue','Software companies recognise subscription revenue over the service period under IFRS 15, not when the customer pays upfront.'],
['Adjusted earnings','Many companies report "adjusted" earnings that exclude items such as restructuring or share-based pay. Analysts compare them with reported figures before relying on them.'],
['Break-ups','When groups split up — as GE did with GE HealthCare in 2023 and GE Vernova in 2024 — the departing businesses are shown as discontinued operations.']],
an:{type:'bars',mode:'waterfall',title:'From revenue to net income',intro:'A simple income statement, in € millions.',items:[['Revenue',1000,'Revenue of €1,000m.'],['COGS',-600,'Cost of goods sold leaves a gross profit of €400m.'],['SG&A',-200,'Selling, general and administrative expenses.'],['D&A',-50,'Depreciation and amortisation: operating profit (EBIT) is €150m.'],['Interest',-30,'Interest expense.'],['Tax',-30,'Income tax at 25% of €120m pre-tax profit.']],total:'Net income',totalCap:'Net income: €90m.'}});

X('fsa3',{
ex:['Where goodwill comes from','A company pays **€900m** for TargetCo, whose book net assets are **€500m**. Fair-value adjustments: PP&E **+€100m**, brand **+€150m**, customer relationships **+€80m**. Tax rate 25% on the step-ups.',
[['Total step-ups','','100 + 150 + 80 = €330m'],
['Deferred tax on step-ups','Tax bases do not change, so a deferred tax liability arises.','330 × 25% = €82.5m'],
['Fair value of identifiable net assets','','500 + 330 − 82.5 = €747.5m'],
['Goodwill','','900 − 747.5 = €152.5m'],
['Later years','The brand (if indefinite-lived) and goodwill are tested for impairment; customer relationships are amortised.','']],
'Goodwill of €152.5m.','A large goodwill balance is a bet that synergies justify the premium; impairments later reveal overpayment.'],
rw:[['Writing goodwill down','In 2019 Kraft Heinz recorded a $15.4bn impairment of goodwill and brand intangibles, admitting its brands were worth far less than their book values.'],
['Amortised cost and hidden losses','In 2023 Silicon Valley Bank held long-term bonds at amortised cost; rising rates had created large unrecognised losses that became real when it had to sell.'],
['Invisible brands','Brands built internally, such as many famous consumer names, are not on their owners\' balance sheets at all.']],
an:{type:'bars',mode:'waterfall',title:'Allocating the purchase price',intro:'Purchase price allocation, in € millions.',items:[['Book net assets',500,'Start from TargetCo\'s book net assets: €500m.'],['PP&E uplift',100,'Revalue property, plant and equipment to fair value.'],['Brand',150,'Recognise the acquired brand.'],['Customers',80,'Recognise customer relationships.'],['Deferred tax',-82.5,'A deferred tax liability on the step-ups.'],['Goodwill',152.5,'What is left of the price is goodwill.']],total:'Price paid',totalCap:'Everything adds up to the €900m price paid.'}});

X('fsa4',{
ex:['Building cash flow from operations','Net income **€120m**; depreciation **€40m**; gain on sale of equipment **€10m** (proceeds **€30m**); receivables **+€25m**; inventory **−€15m**; payables **+€12m**; accrued liabilities **−€5m**. Capex **€90m**; new borrowing **€50m**; repayments **€20m**; dividends **€30m** (US GAAP).',
[['Start with net income, add back non-cash charges','','120 + 40 = 160'],
['Remove the gain','The full €30m proceeds belong in investing.','160 − 10 = 150'],
['Working capital changes','Asset up = use of cash; liability up = source.','− 25 (receivables) + 15 (inventory) + 12 (payables) − 5 (accrued) = −3'],
['CFO','','150 − 3 = €147m'],
['Investing and financing','','CFI = −90 + 30 = −€60m\nCFF = +50 − 20 − 30 = €0\nChange in cash = 147 − 60 + 0 = +€87m']],
'CFO €147m, CFI −€60m, CFF €0, cash up €87m.','A large gap between net income and CFO, persisting for years, would deserve investigation.'],
rw:[['Free cash flow first','Many technology and retail companies emphasise free cash flow (CFO minus capex) as the measure investors should watch.'],
['Classification choices','Under IFRS, firms choose whether interest paid sits in operating or financing cash flows; comparing CFO across companies requires checking the choice.'],
['Burning cash','WeWork withdrew its planned IPO in 2019 after investors focused on its heavy losses and cash burn.']],
an:{type:'bars',mode:'waterfall',title:'Net income to CFO (indirect method)',intro:'Adjust net income for non-cash items and working capital, in € millions.',items:[['Net income',120,'Start with net income of €120m.'],['Depreciation',40,'Add back depreciation: no cash left the business.'],['Gain on sale',-10,'Remove the gain: the proceeds count as investing.'],['Receivables ↑',-25,'Sales not yet collected: a use of cash.'],['Inventory ↓',15,'Selling down inventory releases cash.'],['Payables ↑',12,'Paying suppliers later keeps cash in.'],['Accruals ↓',-5,'Settling accrued liabilities uses cash.']],total:'CFO',totalCap:'Cash flow from operations: €147m.'}});

X('fsa5',{
ex:['Free cash flow for the firm and for shareholders','EBIT **€500m**; tax rate **25%**; depreciation **€120m**; capex **€200m**; increase in working capital **€40m**; interest **€60m**; net new borrowing **€30m**.',
[['After-tax operating profit','','EBIT(1 − t) = 500 × 0.75 = 375'],
['FCFF','','375 + 120 − 200 − 40 = €255m'],
['After-tax interest','','60 × 0.75 = 45'],
['FCFE','Subtract what goes to lenders, add what they newly lend.','255 − 45 + 30 = €240m'],
['Use','','FCFF is valued at WACC for firm value; FCFE at the cost of equity for equity value']],
'FCFF €255m; FCFE €240m.','Growth capex lowers free cash flow today; investors accept that if the investment earns more than the cost of capital.'],
rw:[['Payout capacity','Companies use free cash flow to fund dividends and buybacks; boards set payout policies with FCFE in mind.'],
['Loan covenants','Banks write covenants on cash-based coverage ratios, such as cash flow to debt service.'],
['Capital intensity','Telecom networks need heavy, recurring capex; software firms need little — so similar profits can mean very different free cash flow.']],
an:{type:'bars',mode:'waterfall',title:'Building FCFF',intro:'Free cash flow to the firm, in € millions.',items:[['EBIT(1 − t)',375,'After-tax operating profit: €375m.'],['Depreciation',120,'Add back depreciation.'],['Capex',-200,'Subtract capital expenditure.'],['Working capital',-40,'Subtract the increase in working capital.']],total:'FCFF',totalCap:'Free cash flow to the firm: €255m.'}});

X('fsa6',{
ex:['FIFO, LIFO and weighted average side by side','Beginning inventory: **1,000** units at €10. Purchases: **2,000** at €12, then **1,000** at €13. **3,000** units are sold at **€20**. Tax rate 25%.',
[['FIFO','Oldest costs go to COGS.','COGS = 1,000 × 10 + 2,000 × 12 = €34,000; ending inventory = 1,000 × 13 = €13,000'],
['LIFO','Newest costs go to COGS.','COGS = 1,000 × 13 + 2,000 × 12 = €37,000; ending inventory = €10,000'],
['Weighted average','','Average cost = 47,000 / 4,000 = €11.75\nCOGS = €35,250; ending inventory = €11,750'],
['Gross profit (revenue €60,000)','','FIFO 26,000 · WAC 24,750 · LIFO 23,000'],
['LIFO reserve and tax','','Reserve = 13,000 − 10,000 = €3,000; LIFO saves 3,000 × 25% = €750 of tax']],
'With rising costs, FIFO shows the highest profit and inventory; LIFO the lowest profit and taxes.','To compare a LIFO firm with FIFO peers, add the LIFO reserve to inventory and subtract the change in the reserve from COGS.'],
rw:[['LIFO in the US','Several US oil companies and refiners use LIFO, which lowers taxable income when oil prices rise.'],
['Not allowed under IFRS','IFRS prohibits LIFO, so European and Asian companies use FIFO or weighted average.'],
['Inventory gluts','In 2022 several large US retailers warned on profits after over-ordering, then marking down excess inventory.']],
an:{type:'bars',title:'Cost of goods sold under each method',intro:'Same physical goods, three cost formulas, rising purchase prices.',unit:'€',items:[['FIFO COGS',34000,'FIFO charges the oldest, cheapest costs: €34,000.','#00a05a'],['Weighted average COGS',35250,'Weighted average sits in between: €35,250.','#e0a100'],['LIFO COGS',37000,'LIFO charges the newest, dearest costs: €37,000 — lowest profit, lowest tax.','#e6261f']]}});

X('fsa7',{
ex:['Capitalise or expense €3m of development?','A company spends **€3m** developing software. It can capitalise the cost and amortise it over **3 years**, or expense it immediately. Separately, a production line carried at **€50m** has fair value less costs to sell of **€38m** and value in use of **€42m** (IFRS).',
[['Year-1 profit effect (pre-tax)','','Expense: −€3.0m\nCapitalise: amortisation −€1.0m'],
['Cash flow classification','Total cash spent is the same; its place differs.','Expense: CFO −€3.0m\nCapitalise: CFI −€3.0m, CFO unaffected'],
['Later years','','Capitalising lowers profit in years 2 and 3 by €1.0m each'],
['Impairment test','Recoverable amount is the higher of the two.','Recoverable = max(38, 42) = 42 ⇒ impairment loss = 50 − 42 = €8m']],
'Capitalising raises year-1 profit by €2m and CFO by €3m; the line must be written down by €8m.','When comparing companies, analysts adjust for capitalisation choices so that profit and CFO are on the same basis.'],
rw:[['A capitalisation fraud','In 2002 WorldCom was found to have capitalised billions of dollars of ordinary line costs as assets, inflating profit — one of the largest accounting frauds in history.'],
['R&D in pharma','Under US GAAP drug companies expense research and development as incurred, so their balance sheets understate the value of their pipelines.'],
['Useful-life choices','Airlines and car-rental firms can lift profit by extending the estimated lives of aircraft or vehicles — a change analysts watch for.']],
an:{type:'bars',title:'Year-one effects of €3m spending',intro:'Same cash spent; different accounting.',items:[['Expense: profit',-3,'Expensing cuts year-one profit by the full €3m.','#e6261f'],['Capitalise: profit',-1,'Capitalising cuts it only by €1m of amortisation.','#00a05a'],['Expense: CFO',-3,'Expensing reduces operating cash flow by €3m.','#e6261f'],['Capitalise: CFO',0,'Capitalising leaves CFO untouched…','#00a05a'],['Capitalise: CFI',-3,'…because the €3m outflow is reported in investing.','#e0a100']]}});

X('fsa8',{
ex:['Bringing a lease onto the balance sheet','Under IFRS 16 a retailer leases a shop for **5 years** at **€100k** a year, paid at year end. Its incremental borrowing rate is **6%**.',
[['Initial lease liability and right-of-use asset','PV of the payments.','100k × [1 − 1.06⁻⁵] / 0.06 = €421.2k'],
['Year-1 expenses','','Interest = 6% × 421.2 = €25.3k\nDepreciation = 421.2 / 5 = €84.2k\nTotal = €109.5k (vs €100k of rent)'],
['Liability at end of year 1','','421.2 + 25.3 − 100 = €346.5k'],
['Effect on metrics','','EBITDA rises by €100k (no rent in operating costs); debt rises by €421k; expense is front-loaded']],
'A lease liability and asset of €421.2k; year-1 expense of €109.5k.','Since IFRS 16, compare leverage and EBITDA across companies carefully: lessees look more indebted but have higher EBITDA.'],
rw:[['A new standard','IFRS 16, effective from 2019, put most leases on lessees\' balance sheets, sharply increasing reported debt at airlines and retailers.'],
['Pension promises','Defined benefit plans expose sponsors to market and longevity risk; many companies closed them to new members.'],
['Gilts and pensions in 2022','UK pension funds using liability-driven investment strategies faced collateral calls when gilt yields jumped in September 2022, prompting Bank of England intervention.']],
an:{type:'timeline',title:'The lease liability is a present value',r:.06,flows:[[1,100],[2,100],[3,100],[4,100],[5,100]],total:'Lease liability',caps:['Five annual lease payments of €100k.','Discount each at the 6% borrowing rate.','Their sum, €421.2k, is the lease liability and the initial right-of-use asset.']}});

X('fsa9',{
ex:['Accelerated tax depreciation creates a deferred tax liability','Equipment costs **€900** with a 3-year life. Books use straight-line (€300 a year); tax allows **€450, €300, €150**. Pre-tax income before depreciation is **€1,300** a year; tax rate **25%**.',
[['Year 1 carrying amount vs tax base','','Book: 900 − 300 = 600; tax base: 900 − 450 = 450\nDTL = (600 − 450) × 25% = €37.5'],
['Year 1 tax figures','','Taxes payable = (1,300 − 450) × 25% = 212.5\nTax expense = (1,300 − 300) × 25% = 250 = 212.5 + ΔDTL 37.5'],
['Year 2','','Book 300; tax base 150 ⇒ DTL still 37.5; taxes payable = 250'],
['Year 3: the difference reverses','','Taxes payable = (1,300 − 150) × 25% = 287.5; DTL falls to 0']],
'A DTL of €37.5 after years 1 and 2, reversing to zero in year 3. Reported tax expense is €250 every year.','Deferred taxes come from timing: total tax over the asset\'s life is the same, but accelerated deductions defer payment.'],
rw:[['Tax reform shocks','When the US cut its corporate tax rate to 21% in 2017, companies remeasured deferred tax balances; some banks with large deferred tax assets booked multibillion-dollar charges.'],
['Losses become assets','Companies with tax losses record deferred tax assets — but only if future taxable profit is likely, otherwise a valuation allowance cuts them.'],
['A global minimum tax','Many countries began applying a 15% global minimum tax on large multinationals from 2024, changing effective tax rates.']],
an:{type:'bars',title:'Taxes payable vs tax expense',intro:'Tax expense is smooth; taxes paid follow the tax return.',unit:'€',items:[['Year 1 paid',212.5,'Year 1: accelerated deductions mean only €212.5 is paid…','#00a05a'],['Year 1 expense',250,'…while €250 is expensed; the €37.5 gap becomes a DTL.'],['Year 2 paid',250,'Year 2: payable and expense are both €250.','#00a05a'],['Year 2 expense',250,'The DTL stays at €37.5.'],['Year 3 paid',287.5,'Year 3: smaller deductions — €287.5 is paid…','#e6261f'],['Year 3 expense',250,'…and the DTL reverses to zero.']]}});

X('fsa10',{
ex:['Spotting aggressive reporting','A company reports: revenue **+12%**, receivables **+45%**, inventory **+30%**, net income **€200m** but CFO only **€60m** for the third year running; DSO up from **40** to **52** days. Average total assets are **€2,000m**.',
[['Receivables vs revenue','','Receivables growing almost 4× faster than revenue'],
['Days sales outstanding','','DSO 40 → 52: customers paying much later, or sales recognised too early'],
['Accruals','','Accrual ratio = (NI − CFO) / average assets = (200 − 60) / 2,000 = 7%'],
['Inventory','','Inventory up 30% on 12% sales growth: possible obsolete stock or over-production'],
['Conclusion','','Several warning signs together: dig into revenue-recognition notes, customer terms and related parties']],
'Low earnings quality is likely: earnings are running far ahead of cash.','No single sign proves manipulation; the pattern across several signals is what matters.'],
rw:[['Enron','Enron used special purpose entities to hide debt and inflate profits; it went bankrupt in 2001.'],
['Luckin Coffee','In 2020 the Chinese coffee chain admitted that hundreds of millions of dollars of 2019 sales had been fabricated.'],
['Short sellers as detectives','Research by short sellers has exposed several frauds by spotting receivables, cash and customers that did not add up.']],
an:{type:'bars',title:'Growth rates that don\'t fit together',intro:'Compare how fast related items grew this year (%).',unit:'%',items:[['Revenue',12,'Revenue grew 12%.'],['Receivables',45,'Receivables grew 45% — much faster than sales.','#e6261f'],['Inventory',30,'Inventory grew 30%.','#e0a100'],['Payables',5,'Payables grew only 5%. Earnings are not turning into cash: a warning sign.','#00a05a']]}});

X('fsa11',{
ex:['Same ROE, different business models','A discount retailer has net margin **3%**, asset turnover **2.5** and leverage **2.0**. A luxury goods maker has net margin **15%**, asset turnover **0.6** and leverage **1.67**.',
[['Retailer ROE','','3% × 2.5 × 2.0 = 15%'],
['Luxury maker ROE','','15% × 0.6 × 1.67 = 15%'],
['Five-way split for the retailer','Tax burden 0.75 and interest burden 0.90 give its EBIT margin.','EBIT margin = 3% / (0.75 × 0.90) = 4.44%'],
['Read the risks','','Retailer: thin margins — a small cost rise hurts badly\nLuxury: brand-driven margins, slower asset use, less debt']],
'Both earn 15% ROE: the retailer through turnover and leverage, the luxury maker through margin.','DuPont analysis shows how a return is earned, which tells you what could break it.'],
rw:[['Credit analysis','Lenders watch leverage and coverage ratios such as debt/EBITDA and EBITDA/interest, often written into loan covenants.'],
['Banks and leverage','Banks earn modest returns on assets but high ROE through leverage of 10× or more — which is why capital rules focus on it.'],
['Peer comparison','Ratios mean most against peers using similar accounting: a high inventory turnover is excellent for a grocer and unremarkable for a fresh-produce wholesaler.']],
an:{type:'bars',title:'The DuPont split for the retailer',intro:'ROE = net margin × asset turnover × leverage.',items:[['Net margin %',3,'Net margin: just 3%.'],['Asset turnover ×',2.5,'Assets turn over 2.5 times a year.','#00a05a'],['Leverage ×',2,'Assets are twice equity.','#e0a100'],['ROE %',15,'3% × 2.5 × 2.0 = 15% ROE.','#0a5cff']]}});

X('fsa12',{
ex:['Forecasting next year','Revenue was **€1,000m**; you forecast growth of **6%**, a gross margin of **40%**, SG&A at **25%** of revenue, DSO **45**, DIO **60** and DPO **40** days (on COGS). Last year\'s working capital was **€150m**. Maintenance capex is **€50m** before 3% inflation, plus **€20m** growth capex.',
[['Income statement','','Revenue = 1,060; COGS = 636; gross profit = 424\nSG&A = 265 ⇒ EBIT = €159m'],
['Working capital','','Receivables = 1,060 × 45 / 365 = 130.7\nInventory = 636 × 60 / 365 = 104.5\nPayables = 636 × 40 / 365 = 69.7\nNWC = 165.5 ⇒ increase of €15.5m'],
['Capex','','50 × 1.03 + 20 = €71.5m'],
['Sanity checks','','Margins in line with history and peers? Capacity for 6% growth? Run a bear case with 2% growth and a 38% gross margin']],
'EBIT €159m, with €15.5m more working capital and €71.5m of capex next year.','Models are most useful for showing which assumptions matter; the point estimate is less important than the range.'],
rw:[['Consensus forecasts','Data providers aggregate analysts\' forecasts into consensus estimates; share prices often react to results relative to consensus.'],
['Guidance withdrawn','In spring 2020 many companies withdrew their financial guidance as the pandemic made forecasting impossible.'],
['Optimism bias','Studies of analysts\' long-term earnings forecasts find they tend to be too optimistic, so experienced investors haircut them.']],
an:{type:'bars',mode:'waterfall',title:'The forecast income statement',intro:'Next year\'s forecast, in € millions.',items:[['Revenue',1060,'Revenue grows 6% to €1,060m.'],['COGS',-636,'A 40% gross margin leaves €424m of gross profit.'],['SG&A',-265,'SG&A at 25% of revenue.']],total:'EBIT',totalCap:'Forecast EBIT: €159m.'}});
})();
