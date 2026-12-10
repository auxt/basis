(()=>{const X=(id,o)=>BASIS.x(id,o);

X('eth1',{
ex:['Pressure to raise a rating','Lena, a junior analyst, has a "sell" view on a company. Her manager says the firm is pitching for that company\'s bond deal and asks her to "find reasons to be more positive". Her bonus depends on the manager\'s review.',
[['Identify','Facts, stakeholders, duties, conflicts.','Clients rely on her independent view; her firm has an investment banking conflict; her bonus creates personal pressure'],
['Consider','Situational influences and alternatives.','Pressure from authority and money. Options: keep the rating with fuller explanation, escalate to compliance, decline to change it'],
['Decide and act','','Keep the "sell" if her research supports it; document her reasoning; raise the request with compliance'],
['Reflect','','Did the firm\'s research–banking separation work? What would she do differently next time?']],
'Keep the independent rating and escalate the pressure; do not bend the analysis to win business.','Situational pressure is the most common reason good people act badly; a framework helps slow down the decision.'],
rw:[['Sales pressure','Wells Fargo staff opened millions of unauthorised customer accounts to meet aggressive sales targets, a scandal that broke in 2016.'],
['Culture and collapse','Enron\'s culture of aggressive targets and complex accounting preceded its 2001 collapse and the end of its auditor, Arthur Andersen.'],
['Trust surveys','Surveys consistently rank financial services among the least trusted industries — which is why professions adopt codes of ethics.']],
an:{type:'flow',title:'The ethical decision framework',intro:'Four steps, applied to Lena\'s situation.',nodes:[['i','Identify',0,45],['c','Consider',33,45],['a','Decide and act',66,45],['r','Reflect',100,45]],
steps:[['i','c','facts, duties, conflicts','Identify: who relies on her research, what duties she owes, and the banking conflict.'],['c','a','pressures, options','Consider: the pressure from her boss and bonus, and the alternatives open to her.'],['a','r','keep rating, escalate','Act: keep the rating her research supports and escalate the request.'],['r','i','lessons','Reflect: what worked, and what the firm should change.']]}});

X('eth2',{
ex:['Which rule applies?','Mark, a member, works in a country whose securities law does not prohibit trading on material nonpublic information. A client\'s CFO tells him about an unannounced acquisition. Separately, his firm\'s policy allows gifts up to €500 from issuers.',
[['Compare local law with the Code and Standards','','Local law is weaker on insider information'],
['Apply the stricter rule','','He must not trade or cause others to trade (Standard II(A))'],
['Firm policy vs the Standards','','A €500 issuer gift may still compromise independence (Standard I(B)); the firm\'s limit does not override the Standard'],
['Consequences of breach','','Professional conduct investigation; possible censure, suspension or revocation']],
'Mark must not use the information and should be cautious with issuer gifts, whatever local law and firm policy allow.','The Code and Standards set a floor that travels with the member across jurisdictions and employers.'],
rw:[['Disciplinary summaries','CFA Institute publishes summaries of disciplinary actions against members and candidates.'],
['Global standards, local laws','Insider-trading laws differ in scope across countries; professional standards provide a consistent minimum.'],
['Firm codes','Most investment firms have their own codes of ethics and personal trading policies that add to legal requirements.']],
an:{type:'flow',title:'Applying the stricter rule',intro:'When rules conflict, follow whichever is stricter.',nodes:[['law','Local law',0,10],['code','Code and Standards',0,90],['firm','Firm policy',50,10],['m','Member\'s conduct',100,45]],
steps:[['law','m','allows the trade','Local law would permit trading on the tip.'],['code','m','prohibits it','The Standards prohibit it: the stricter rule wins.'],['firm','m','€500 gift limit','Firm policy allows gifts up to €500…'],['code','m','independence first','…but the Standards still require refusing gifts that could compromise independence.']]}});

X('eth3',{
ex:['A research trip, a gift and a borrowed chart','Ana, an analyst, is invited by a mining company to visit a remote mine; the company offers to fly her on its private plane (no commercial flights exist) and pay for a luxury resort. A client sends her a €300 bottle of wine after a good year. In her report she uses a competitor\'s industry chart without credit.',
[['Travel','','Accepting the company flight is acceptable when no commercial option exists; she should pay her own hotel and avoid lavish extras — Standard I(B)'],
['Client gift','','Acceptable if disclosed to her employer — Standard I(B)'],
['The chart','','Using another firm\'s analysis without attribution is plagiarism — Standard I(C)'],
['Fixes','','Pay for her accommodation, disclose the wine, cite the chart\'s source']],
'The flight is fine, the resort is not; the gift needs disclosure; the chart needs a citation.','Independence is about appearances as well as intent: clients must be able to trust that research is not bought.'],
rw:[['Research conflicts','The 2003 US global research settlement fined major banks and required separation of research from investment banking after analysts promoted shares they privately disparaged.'],
['Plagiarism','Regulators and professional bodies have sanctioned analysts for copying others\' research without attribution.'],
['Hospitality rules','Many firms cap gifts and entertainment from issuers and require pre-approval for paid travel.']],
an:{type:'flow',title:'Three tests of independence',intro:'Who offers what, and what the analyst must do.',nodes:[['iss','Mining company',0,10],['cl','Client',0,90],['an','Analyst',50,45],['emp','Employer',100,10],['rep','Research report',100,90]],
steps:[['iss','an','flight (OK), resort (decline)','The issuer offers transport to a remote site — acceptable — and a luxury resort — decline, pay her own way.'],['cl','an','wine','A client\'s thank-you gift rewards past work.'],['an','emp','disclose gift','She discloses the gift to her employer.'],['an','rep','cite the chart','She credits the competitor\'s chart in her report.']]}});

X('eth4',{
ex:['A tip, a mosaic and a rumour','Tom overhears a director at a restaurant saying her company will announce a takeover tomorrow. Separately, Tom\'s own channel checks and public data suggest a different company\'s sales are beating forecasts. A colleague suggests posting online that the second company is "about to be acquired" to boost its shares.',
[['The overheard tip','Material and nonpublic, however obtained.','Do not trade or tell anyone; encourage disclosure — Standard II(A)'],
['The channel checks','Public information plus non-material nonpublic observations.','Permitted under the mosaic theory: he may act on his conclusion'],
['The false post','Spreading false information to move a price.','Market manipulation — Standard II(B)'],
['Firm controls','','Report the tip to compliance; the firm may put the stock on a restricted list']],
'Don\'t trade on the tip; acting on the mosaic is fine; posting the rumour is manipulation.','The test for II(A) is what the information is, not how it was obtained.'],
rw:[['Galleon','Hedge fund founder Raj Rajaratnam was convicted of insider trading in 2011 after a case built on wiretaps.'],
['SAC Capital','SAC Capital pleaded guilty to insider trading in 2013 and paid a record $1.8bn in penalties.'],
['LIBOR','Banks were fined billions after traders were found to have manipulated LIBOR submissions; Barclays settled first in 2012.']],
an:{type:'flow',title:'Information that may and may not be used',intro:'Three pieces of information, three different answers.',nodes:[['tip','Overheard takeover',0,0],['mos','Public data + store checks',0,50],['rum','False rumour',0,100],['tom','Analyst',50,50],['mkt','Market',100,50]],
steps:[['tip','tom','material, nonpublic','The overheard tip is material and nonpublic.'],['tom','mkt','✗ no trade','He must not act on it or pass it on.'],['mos','tom','mosaic','His own research combines public and non-material information.'],['tom','mkt','✓ may act','Acting on that conclusion is allowed under the mosaic theory.'],['rum','mkt','✗ manipulation','Posting a false acquisition rumour to move the price is market manipulation.']]}});

X('eth5',{
ex:['A hot IPO and an unsuitable request','A portfolio manager receives **10,000** shares of an oversubscribed IPO. Five discretionary accounts are suitable; their total demand is **25,000** shares. Her largest client wants all of it. Separately, a retired client with a conservative IPS insists on buying a leveraged crypto fund.',
[['Fair allocation','Pro rata to suitable accounts.','Each account gets 10,000 / 25,000 = 40% of its order'],
['The largest client','','Giving him everything would breach fair dealing — Standard III(B)'],
['The crypto request','The trade is unsuitable for the IPS.','Explain the risks; if the client still insists, document it as client-directed — Standard III(C)'],
['Follow-up','','Ask whether the IPS needs updating; do not reclassify the trade as recommended']],
'Allocate the IPO 40% pro rata; execute the crypto trade only as a documented client-directed order after discussing the risks.','Fair is not the same as equal, but it must not favour some clients for the firm\'s benefit.'],
rw:[['Cherry-picking','Regulators have charged advisers who allocated profitable trades to favoured accounts after the fact.'],
['Mis-selling','UK banks paid well over £30bn in compensation for mis-selling payment protection insurance to customers who did not need it.'],
['Performance presentation','Firms that claim compliance with global investment performance standards must present composites that include all fee-paying discretionary accounts, not just the best ones.']],
an:{type:'bars',title:'Pro rata allocation',intro:'10,000 IPO shares for 25,000 shares of suitable demand: everyone gets 40%.',items:[['Account A (6,000)',2400,'Account A ordered 6,000: it receives 2,400.'],['Account B (8,000)',3200,'Account B ordered 8,000: 3,200.'],['Account C (5,000)',2000,'Account C: 2,000.'],['Account D (4,000)',1600,'Account D: 1,600.'],['Account E (2,000)',800,'Account E: 800. Total 10,000 — no client is favoured.']]}});

X('eth6',{
ex:['Leaving to start a competing firm','Sam plans to leave his employer to start his own advisory firm. Before resigning he: (1) registers a company name, (2) rents an office, (3) emails ten of his biggest clients to say he\'s leaving and invite them to follow, (4) copies the client contact list to a USB stick. A client also offers him a bonus if their account beats its benchmark this year.',
[['Steps 1 and 2','Preparation that does not harm the employer.','Permitted — Standard IV(A)'],
['Step 3','Soliciting clients while still employed.','Violation — Standard IV(A)'],
['Step 4','Client records belong to the employer.','Violation — Standard IV(A)'],
['The bonus','Additional compensation that could conflict with his employer\'s interests.','Needs written consent from his employer — Standard IV(B)']],
'Registering and renting are fine; soliciting and copying the list are not; the bonus needs written consent.','After leaving, Sam may contact clients using public information and what he remembers — not his employer\'s records.'],
rw:[['The Broker Protocol','In the US, many brokerage firms signed a 2004 protocol allowing departing brokers to take limited client information without being sued — a contract, not a general right.'],
['Non-solicitation clauses','Employment contracts often restrict soliciting clients or colleagues for a period after leaving.'],
['Supervision failures','Firms have been fined for failing to supervise employees who committed misconduct over long periods.']],
an:{type:'flow',title:'What Sam may and may not do before leaving',intro:'Preparation is allowed; harming the employer is not.',nodes:[['sam','Sam (still employed)',0,45],['new','New firm',50,0],['cl','Employer\'s clients',100,45],['rec','Client records',50,100]],
steps:[['sam','new','register, rent ✓','Registering a company and renting an office: permitted preparation.'],['sam','cl','solicit ✗','Inviting clients to follow while still employed: a breach of loyalty.'],['rec','sam','copy list ✗','Taking client records: they belong to the employer.'],['cl','sam','bonus offer','A client\'s performance bonus needs his employer\'s written consent.']]}});

X('eth7',{
ex:['A model output and a thin report','Priya buys a third-party quantitative model that ranks stocks. Without reviewing its methodology, she publishes a "strong buy" on the top-ranked stock, stating "earnings will grow 25% next year". Her firm keeps research files for two years.',
[['Reasonable basis','She did not test the model or understand its assumptions.','Breach of V(A): diligence requires reviewing third-party research and models'],
['Fact vs opinion','A forecast stated as fact.','Breach of V(B): she must distinguish opinion from fact'],
['Communicating the process','Clients should know the recommendation came from a quantitative screen and its limitations.','Required by V(B)'],
['Records','','Keep supporting records — the guidance suggests at least seven years absent regulation — V(C)']],
'She should test the model, phrase the forecast as her opinion, explain the process and keep records much longer.','Models are tools, not a reasonable basis on their own.'],
rw:[['Ratings before 2008','Credit rating models that relied on benign housing assumptions gave top ratings to securities that later defaulted.'],
['Record-keeping rules','EU rules under MiFID II require investment firms to keep records of services and transactions for at least five years.'],
['Model risk','Banks now run model-risk management functions that validate models before they are used for decisions.']],
an:{type:'flow',title:'From model to recommendation',intro:'Each step needs diligence and clear communication.',nodes:[['m','Third-party model',0,45],['p','Analyst review',33,45],['r','Report',66,45],['c','Clients',100,45],['f','Records',66,100]],
steps:[['m','p','test assumptions','Review the model\'s methodology and test it — V(A).'],['p','r','reasoned view','Write a recommendation with a reasonable basis.'],['r','c','facts ≠ opinions','State forecasts as opinions and explain the process and its risks — V(B).'],['r','f','keep support','Keep the supporting records — V(C).']]}});

X('eth8',{
ex:['A conflict, a front-run and a referral','Jo manages client portfolios. She owns shares in a small company she is about to recommend. Before buying **50,000** shares for clients, she buys **1,000** for her own account. She also receives a fee from a tax adviser for every client she refers.',
[['Her holding','Ownership could impair objectivity.','Must be disclosed prominently with the recommendation — VI(A)'],
['The personal trade','She traded ahead of clients.','Front-running: clients first, then employer, then personal — VI(B)'],
['The referral fee','','Must be disclosed to her employer, clients and prospects — VI(C)'],
['Remedies','','Disclose, reverse or hold the personal position per firm policy, and pre-clear personal trades in future']],
'Disclose the holding and the referral fees; her personal trade ahead of clients violates priority of transactions.','Disclosure manages most conflicts; front-running cannot be disclosed away.'],
rw:[['Front-running cases','Regulators regularly bring cases against traders and managers who trade ahead of client orders.'],
['Central bank trading','In 2021 two US Federal Reserve bank presidents resigned after scrutiny of their personal trading, and the Fed tightened its rules.'],
['Personal trading policies','Most investment firms require pre-clearance, blackout periods and reporting of employees\' personal trades.']],
an:{type:'bars',title:'Who trades first',intro:'Priority of transactions: clients → employer → personal.',items:[['Clients',50000,'Client orders must be executed first: 50,000 shares.','#00a05a'],['Employer',0,'Then the firm\'s own account (none here).'],['Personal',1000,'Jo\'s personal 1,000 shares come last — buying them first was front-running.','#e6261f']]}});

X('eth9',{
ex:['A résumé and a forum post','A Level I candidate writes on his CV: "CFA Level I (passed)" and "Chartered Financial Analyst candidate — CFA expected 2028". After the exam he posts in a forum that "there were three questions on put–call parity and a tricky one on Standard III(B)".',
[['"CFA Level I (passed)"','Implies a partial designation.','Rewrite as "Passed Level I of the CFA Program" — VII(B)'],
['"CFA expected 2028"','Implies certainty of future attainment.','Remove; he may say he is a Level II candidate once registered — VII(B)'],
['The forum post','Discloses specific exam content.','Violation of VII(A)'],
['What he may say','','That the exam was hard and covered the published topics']],
'Fix the CV wording and delete the post: it reveals confidential exam content.','Protecting the exam and describing the credential accurately protects every candidate\'s and charterholder\'s designation.'],
rw:[['Exam misconduct','CFA Institute disqualifies candidates and can suspend members for cheating, sharing exam content or misusing the designation.'],
['Correct use','"Jane Smith, CFA" and "CFA charterholder" are correct; "a CFA" and "CFA Level II" are not.'],
['Social media','Candidates are reminded that discussing specific questions online, even after the exam, breaches the rules.']],
an:{type:'flow',title:'What a candidate may say',intro:'Facts about progress are fine; partial designations and exam content are not.',nodes:[['cand','Candidate',0,45],['cv','CV / profile',50,0],['web','Social media',50,100],['ok','Allowed',100,0],['no','Not allowed',100,100]],
steps:[['cand','cv','"Passed Level I"','"Passed Level I of the CFA Program" — a fact.'],['cv','ok','✓','Allowed.'],['cand','web','"3 questions on…"','Revealing which topics or questions appeared…'],['web','no','✗ VII(A)','…breaches exam confidentiality.']]}});

X('eth10',{
ex:['One case, several standards','A portfolio manager: allocates a hot IPO only to her highest-fee clients; tells prospects her strategy "has never lost money"; trades for herself before large client orders; and accepts a weekend trip from a broker she uses for client trades.',
[['IPO allocation','','Fair dealing — III(B)'],
['"Never lost money"','','Misrepresentation — I(C); possibly performance presentation — III(D)'],
['Trading first','','Priority of transactions — VI(B), and loyalty to clients — III(A)'],
['The broker trip','','Independence and objectivity — I(B); also soft-dollar concerns under III(A)'],
['Supervisor\'s role','','Her supervisor must have adequate procedures and act on red flags — IV(C)']],
'At least five standards are engaged: III(B), I(C), VI(B)/III(A), I(B) and IV(C).','Exam questions usually ask for the most directly relevant standard; know the core one for each pattern.'],
rw:[['Madoff','Bernard Madoff\'s fund reported impossibly smooth returns for years; his fraud collapsed in 2008 with losses of tens of billions of dollars.'],
['Theranos','The blood-testing start-up\'s misrepresentations to investors led to its founder\'s fraud conviction in 2022.'],
['FTX','The 2022 collapse of the FTX crypto exchange involved misuse of customer funds; its founder was convicted of fraud in 2023.']],
an:{type:'flow',title:'One manager, five standards',intro:'Each action in the case maps to a standard.',nodes:[['pm','Portfolio manager',50,45],['cl','Clients',100,0],['pr','Prospects',100,90],['mk','Market',0,90],['bk','Broker',0,0],['sv','Supervisor',50,100]],
steps:[['pm','cl','IPO to top-fee only','Allocating the IPO only to high-fee clients breaches fair dealing — III(B).'],['pm','pr','"never lost money"','Claiming a perfect record is misrepresentation — I(C).'],['pm','mk','trades first','Trading ahead of client orders breaches priority of transactions — VI(B).'],['bk','pm','weekend trip','Accepting the broker\'s trip threatens independence — I(B).'],['sv','pm','procedures','Her supervisor must have procedures to catch all of this — IV(C).']]}});
})();
