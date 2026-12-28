// --- Home Page Sections ---


const HeroSection = `
    <section class="hero">
        <div class="page-width">
            <div class="hero-layout">
                <div class="hero-content">
                    <span class="kicker" style="color: #4b88d3;" data-i18n="hero.kicker">AI medical scribe for modern clinicians</span>
                    <h1 data-i18n="hero.title">Voice in. Meticulous notes out.</h1>
                    <p class="hero-subtitle" data-i18n="hero.description">ClinixSummary turns every consultation into structured, billing\u2011ready documentation \u2013 in seconds \u2013 so you can reclaim your time for patients, not paperwork.</p>

                    <div style="margin-top: 32px; max-width: 400px; background: #fff; padding: 32px; border-radius: 16px; border: 1px solid var(--border-subtle); box-shadow: 0 8px 24px rgba(0,0,0,0.06);">
                        <h3 style="font-family: var(--font-serif); font-size: 20px; margin-bottom: 12px;" data-i18n="hero.try_title">Get started free</h3>
                        <p style="font-size: 14px; color: var(--text-secondary); margin-bottom: 20px; line-height: 1.5;" data-i18n="hero.try_desc">Create your free account and start documenting in seconds. No credit card needed.</p>
                        <button class="btn-primary" style="width: 100%; justify-content: center; border-radius: 8px; font-weight: 600; padding: 12px;" onclick="window.open('${BASE_PATH}/register', '_blank')" data-i18n="hero.try_cta">Start free trial</button>
                    </div>

                    <div class="hero-stats">
                        <div class="stat-item">
                            <span class="stat-value" data-i18n="hero.stat_time">2+ hrs</span>
                            <span class="stat-label" data-i18n="hero.stat_time_label">Saved daily</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-value" data-i18n="hero.stat_burnout">25%</span>
                            <span class="stat-label" data-i18n="hero.stat_burnout_label">Less burnout</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-value"><span class="material-symbols-rounded" style="font-size: 22px; vertical-align: middle; color: var(--accent);">verified_user</span> HIPAA</span>
                            <span class="stat-label" data-i18n="hero.stat_hipaa_label">Ready</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-value"><span class="material-symbols-rounded" style="font-size: 22px; vertical-align: middle; color: var(--accent);">shield</span> SOC 2</span>
                            <span class="stat-label" data-i18n="hero.stat_soc2_label">Aligned</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-value"><span class="material-symbols-rounded" style="font-size: 22px; vertical-align: middle; color: var(--accent);">privacy_tip</span> GDPR</span>
                            <span class="stat-label" data-i18n="hero.stat_gdpr_label">Compliant</span>
                        </div>
                    </div>
                </div>

                <div class="hero-image-container">
                     <div class="hero-image-wrapper">
                        <img
                            src="/images/hero-team.jpg"
                            alt="A doctor, a physiotherapist, a vet with a beagle and a colleague sharing a relaxed moment in a clinic at the end of the day"
                            class="hero-photo"
                            width="1120"
                            height="2240"
                        />
                    </div>
                </div>
            </div>
        </div>
    </section>
`;

const CoreArchitectureSection = `
    <section>
        <div class="page-width">
            <div class="section-header">
                <span class="kicker" data-i18n="core.kicker">The Core AI Architecture</span>
                <h2 class="section-title" data-i18n="core.title">Built on Kaizen & Contextual Reasoning.</h2>
                <p class="section-copy" data-i18n="core.description">Inspired by Kaizen (\u201cchange for the better\u201d), ClinixSummary is continuously refined through careful clinical review and quality assurance. During each session, our modules use contextual reasoning to generate structured notes that fit the specialty and the encounter.</p>
            </div>

            <div class="grid-3">
                <div class="card">
                    <div class="card-icon material-symbols-rounded">neurology</div>
                    <h3 data-i18n="core.llm_title">Clinical LLMs (The Core)</h3>
                    <p data-i18n="core.llm_desc">Fine-tuned on vast amounts of de-identified clinical data to ensure surgical precision and terminology accuracy across all medical specialties and complex clinical narratives.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">trending_up</div>
                    <h3 data-i18n="core.efficiency_title">Built-in Efficiency</h3>
                    <p data-i18n="core.efficiency_desc">Our lean, high-performance architecture eliminates the need for expensive human scribe teams, delivering industry-leading accuracy at a fraction of the traditional operational cost.</p>
                </div>
            </div>
        </div>
    </section>
`;

const CapabilitiesSection = `
    <section style="background: var(--bg-subtle);">
        <div class="page-width">
            <div class="section-header">
                <span class="kicker" data-i18n="capabilities.kicker">Capabilities</span>
                <h2 class="section-title" data-i18n="capabilities.title">The gold standard for clinical documentation.</h2>
                <p class="section-copy" data-i18n="capabilities.description">From primary care to orthopaedics, dermatology, paediatrics and beyond, ClinixSummary captures the nuance of real\u2011world medicine while standardising the structure for continuity of care, coding, and billing.</p>
            </div>

            <div class="grid-3">
                <div class="card">
                    <div class="card-icon material-symbols-rounded">mic</div>
                    <h3 data-i18n="capabilities.transcription_title">Clinical\u2011grade transcription</h3>
                    <p data-i18n="capabilities.transcription_desc">High\u2011accuracy recognition of medical terminology, acronyms and abbreviations \u2013 even with accents and real\u2011world background noise.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">description</div>
                    <h3 data-i18n="capabilities.notes_title">Structured notes & letters</h3>
                    <p data-i18n="capabilities.notes_desc">Outputs ready\u2011to\u2011paste or push: notes, referral letters and patient instructions in seconds.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">medical_information</div>
                    <h3 data-i18n="capabilities.coding_title">ICD\u201110 & CPT coding</h3>
                    <p data-i18n="capabilities.coding_desc">Generate codes that support cleaner claims, fewer queries and better analytics.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">headphones</div>
                    <h3 data-i18n="capabilities.ambient_title">Ambient & post\u2011visit capture</h3>
                    <p data-i18n="capabilities.ambient_desc">Record consultations ambiently or via quick dictation \u2013 whichever suits your consultation best.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">neurology</div>
                    <h3 data-i18n="capabilities.reasoning_title">Contextual Reasoning Engine</h3>
                    <p data-i18n="capabilities.reasoning_desc">Our advanced modules infer context and ensures clinically useful, billable documentation at the point of care including differential diagnosis.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">gavel</div>
                    <h3 data-i18n="capabilities.legal_title">Medical legal & reimbursement ready</h3>
                    <p data-i18n="capabilities.legal_desc">Accurate & meticulous documentation reduces malpractice risk and improves reimbursement accuracy.</p>
                </div>
            </div>
        </div>
    </section>
`;

const OutcomesSection = `
    <section>
        <div class="page-width">
            <div class="section-header">
                <span class="kicker" data-i18n="outcomes.kicker">Outcomes & benefits</span>
                <h2 class="section-title" data-i18n="outcomes.title">Instant quantifiable impact</h2>
                <p class="section-copy" data-i18n="outcomes.description">ClinixSummary delivers gold-standard documentation that improves the patient encounter, slashes documentation time and boosts reimbursement accuracy.</p>
            </div>

            <div class="grid-3">
                <div class="card">
                    <div class="card-icon material-symbols-rounded">sentiment_satisfied</div>
                    <h3 data-i18n="outcomes.satisfaction_title">Higher patient satisfaction</h3>
                    <p data-i18n-html="outcomes.satisfaction_desc">In a study of 7,260 physicians across 2.5 million encounters, 47% of patients said their doctor spent less time looking at the computer, and 84% of physicians reported a positive effect on patient communication.<sup style="font-size:10px;color:var(--accent);cursor:help" title="Tierney AA et al. (2025). Ambient Artificial Intelligence Scribes: Learnings after 1 Year and over 2.5 Million Uses. NEJM Catalyst. 6(5). doi:10.1056/CAT.25.0040">[1]</sup></p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">timer</div>
                    <h3 data-i18n="outcomes.cognitive_title">Reduce cognitive overload</h3>
                    <p data-i18n-html="outcomes.cognitive_desc">In a multi-site study, clinician burnout decreased from 51.9% to 38.8% after 30 days of AI scribe use (adjusted OR 0.26, P&lt;.001).<sup style="font-size:10px;color:var(--accent);cursor:help" title="Olson KD et al. (2025). Use of Ambient AI Scribes to Reduce Administrative Burden and Professional Burnout. JAMA Netw Open. 8(10):e2534976. doi:10.1001/jamanetworkopen.2025.34976">[2]</sup> With technology fading into the background, care comes to the foreground.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">payments</div>
                    <h3 data-i18n="outcomes.revenue_title">Cleaner claims & revenue</h3>
                    <p data-i18n="outcomes.revenue_desc">Accurate notes mean fewer coding errors, fewer denials, faster submission, and stronger reimbursement.</p>
                </div>
            </div>
            <p class="outcomes-sources" style="margin-top: 24px; font-size: 12px; line-height: 1.6; color: var(--text-secondary);">
                <span data-i18n="outcomes.sources_label">Sources</span>:
                <span dir="ltr">[1] <a href="https://doi.org/10.1056/CAT.25.0040" target="_blank" rel="noopener" style="color: inherit; text-decoration: underline;">Tierney AA et al. Ambient Artificial Intelligence Scribes: Learnings after 1 Year and over 2.5 Million Uses. NEJM Catalyst, 2025.</a></span>
                <span dir="ltr">[2] <a href="https://doi.org/10.1001/jamanetworkopen.2025.34976" target="_blank" rel="noopener" style="color: inherit; text-decoration: underline;">Olson KD et al. Use of Ambient AI Scribes to Reduce Administrative Burden and Professional Burnout. JAMA Network Open, 2025.</a></span>
            </p>
        </div>
    </section>
`;

const CalculatorSection = `
    <section id="roi-calculator" style="padding-top: 48px; padding-bottom: 48px;">
        <div class="page-width">
            <div class="section-header" style="text-align: center; margin-left: auto; margin-right: auto; margin-bottom: 40px;">
                <span class="kicker" data-i18n="calculator.kicker">Value Projection</span>
                <h2 class="section-title" data-i18n="calculator.title">Calculate your annual ROI.</h2>
                <p class="section-copy" style="margin-left: auto; margin-right: auto;" data-i18n="calculator.description">See exactly how much time and money ClinixSummary saves you based on your practice\u2019s metrics.</p>
            </div>

            <div class="calculator-container">
                <div>
                    <div class="calculator-input-group">
                        <label for="annual-salary" data-i18n="calculator.salary_label">Median Annual Salary per Clinician (USD)</label>
                        <span id="annual-salary-display" class="slider-display">$250,000</span>
                        <input type="range" id="annual-salary" value="250000" min="50000" max="500000" step="10000" oninput="updateDisplay(this); calculateSavings();">
                    </div>

                    <div class="calculator-input-group">
                        <label for="num-clinicians" data-i18n="calculator.clinicians_label">Number of Clinicians</label>
                        <span id="num-clinicians-display" class="slider-display">1 Clinician</span>
                        <input type="range" id="num-clinicians" value="1" min="1" max="50" step="1" oninput="updateDisplay(this); calculateSavings();">
                    </div>

                    <div class="calculator-input-group">
                        <label for="work-days" data-i18n="calculator.workdays_label">Median Work Days per Year (per clinician)</label>
                        <span id="work-days-display" class="slider-display">250 Days</span>
                        <input type="range" id="work-days" value="250" min="150" max="300" step="5" oninput="updateDisplay(this); calculateSavings();">
                    </div>

                    <div class="calculator-input-group">
                        <label for="daily-minutes-saved" data-i18n="calculator.minutes_label">Minutes Saved per Day (ClinixSummary Impact)</label>
                        <div class="fixed-value" data-i18n="calculator.minutes_value">120 Minutes (2 Hours - Industry Estimate)</div>
                        <input type="hidden" id="daily-minutes-saved" value="120">
                    </div>

                    <p class="result-subtext" style="color: var(--text-primary); font-weight: 500;" data-i18n="calculator.workday_note">
                        *Calculations assume an 8-hour workday.
                    </p>
                </div>

                <div class="calculator-results">
                    <div class="calculator-result-item">
                        <span class="material-symbols-rounded result-icon">beach_access</span>
                        <div class="result-label" data-i18n="calculator.time_saved_label">Total Annual Time Saved</div>
                        <div id="annual-hours-saved" class="result-value">500 hrs</div>
                        <div class="result-subtext" data-i18n="calculator.time_saved_desc">Equivalent to 62 extra workdays regained across the team.</div>
                    </div>

                    <div class="calculator-result-item">
                        <span class="material-symbols-rounded result-icon">currency_exchange</span>
                        <div class="result-label" data-i18n="calculator.money_saved_label">Total Annual Monetary Savings</div>
                        <div id="monetary-savings" class="result-value">$31,250</div>
                        <div class="result-subtext" data-i18n="calculator.money_saved_desc">Reclaim this value by focusing on revenue-generating tasks.</div>
                    </div>

                    <div class="calculator-result-item">
                        <span class="material-symbols-rounded result-icon">handshake</span>
                        <div class="result-label" data-i18n="calculator.patient_focus_label">Patient-Centric Focus</div>
                        <div id="patient-centric-value" class="result-value" data-i18n="calculator.patient_focus_value">90% More Patient-Centric</div>
                        <div class="result-subtext" data-i18n="calculator.patient_focus_desc">Clinicians report significantly higher patient engagement scores and satisfaction.</div>
                    </div>

                    <div class="calculator-result-item" style="border-bottom: none;">
                        <div class="result-label" data-i18n="calculator.burnout_label">Burnout & Cognitive Load</div>
                        <span class="material-symbols-rounded result-icon" style="font-size: 36px !important; color: white !important;">sentiment_satisfied</span>
                        <div id="cognitive-load-value" class="result-value" style="color: white; font-family: var(--font-sans); font-size: 24px;" data-i18n="calculator.burnout_value">78% Less Cognitive Load</div>
                        <div class="result-subtext" data-i18n="calculator.burnout_desc">This frees up mental energy, contributing to documented improvement in professional fulfillment.</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
`;

const WhyClinixSection = `
    <section style="background: var(--bg-subtle);">
        <div class="page-width">
            <div class="section-header">
                <span class="kicker" data-i18n="why.kicker">Why ClinixSummary?</span>
                <h2 class="section-title" data-i18n="why.title">What sets us apart.</h2>
                <p class="section-copy" data-i18n="why.description">Built by clinicians who understand documentation burden firsthand.</p>
            </div>
            <div class="grid-3">
                <div class="card">
                    <div class="card-icon material-symbols-rounded">delete_forever</div>
                    <h3 data-i18n="why.audio_title">Immediate audio deletion</h3>
                    <p data-i18n="why.audio_desc">Your audio is permanently deleted the moment your note is generated. No recordings stored, ever. Privacy by design, not by policy.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">trending_up</div>
                    <h3 data-i18n="why.kaizen_title">Weekly model improvement</h3>
                    <p data-i18n="why.kaizen_desc">Our Kaizen methodology delivers continuous weekly refinement. Your scribe gets smarter every week — not every quarter.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">category</div>
                    <h3 data-i18n="why.specialties_title">40+ specialties & allied health</h3>
                    <p data-i18n="why.specialties_desc">From cardiology to physiotherapy, speech therapy to veterinary medicine. One platform covers the full breadth of clinical documentation.</p>
                    <a href="/ai-medical-scribe" style="font-weight: 600; color: var(--accent-dark, var(--accent));" data-i18n="why.specialties_link">Explore the AI medical scribe</a>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">translate</div>
                    <h3 data-i18n="why.languages_title">160+ spoken languages, 6 note languages</h3>
                    <p data-i18n="why.languages_desc">Speak in any of 160+ recognised languages and regional variants. Notes in six languages across 11 regional variants, including right-to-left Arabic — even when the patient switches language mid-consultation.</p>
                </div>
                <div class="card">
                    <div class="card-icon material-symbols-rounded">savings</div>
                    <h3 data-i18n="why.pricing_title">40% below the nearest competitor</h3>
                    <p data-i18n="why.pricing_desc">Transparent credit-based pricing starting from free. Enterprise plans with custom volumes and dedicated support.</p>
                </div>
            </div>
        </div>
    </section>
`;

const PricingSection = `
    <section class="pricing-section" id="pricing" style="padding-top: 96px;">
        <div class="page-width">
            <div class="section-header" style="text-align: center; margin-left: auto; margin-right: auto;">
                <span class="kicker" data-i18n="pricing.kicker">Pricing</span>
                <h2 class="section-title" data-i18n="pricing.title">Transparent plans for every practice.</h2>
                <p class="section-copy" style="margin-left: auto; margin-right: auto;" data-i18n="pricing.description">Choose a plan aligned with your encounters and documentation volume. All plans include access to the same core AI engine \u2013 you only pay for usage.</p>
                <div style="margin-top: 20px; padding: 12px 24px; background: rgba(59, 197, 214, 0.1); border-radius: 8px; display: inline-block;">
                    <span style="font-size: 15px; font-weight: 600; color: var(--text-primary);" data-i18n="pricing.credit_explainer">1 credit = 10 minutes of audio documentation</span>
                </div>
            </div>

            <div class="grid-3" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));">

                <div class="pricing-card">
                    <div class="plan-name">Forever Free</div>
                    <div class="plan-price"><span data-i18n="pricing.free_price">$0</span> <span data-i18n="pricing.per_month">/mo</span></div>
                    <p class="plan-period" data-i18n="pricing.free_credits">25 credits / month</p>
                    <ul class="plan-features">
                        <li data-i18n="pricing.free_f1">Full access to the console</li>
                        <li data-i18n="pricing.free_f3">No credit card required</li>
                        <li style="color: var(--text-secondary); opacity: 0.7;" data-i18n="pricing.free_f4">Limited specialty access</li>
                    </ul>
                    <button class="btn-outline" style="width: 100%;" onclick="location.href='${BASE_PATH}/register?plan=forever-free'; return false;" data-i18n="pricing.free_cta">Get Started</button>
                </div>

                <div class="pricing-card">
                    <div class="plan-name">Pilot 900</div>
                    <div class="plan-price"><span data-i18n="pricing.pilot_price" data-price-plan="Pilot 900">$9.99</span> <span data-i18n="pricing.per_month">/mo</span></div>
                    <p class="plan-period" data-i18n="pricing.pilot_credits">75 credits / month</p>
                    <ul class="plan-features">
                        <li data-i18n="pricing.cancel_anytime">Cancel anytime</li>
                        <li data-i18n="pricing.pioneer_f4">All specialty access</li>
                        <li data-i18n="pricing.pioneer_f5">Email support</li>
                    </ul>
                    <button class="btn-outline" style="width: 100%;" onclick="location.href='${BASE_PATH}/register?plan=pilot-900'; return false;" data-i18n="pricing.pilot_cta">Subscribe</button>
                </div>

                <div class="pricing-card">
                    <div class="plan-name">Pioneer 1800</div>
                    <div class="plan-price"><span data-i18n="pricing.pioneer_price" data-price-plan="Pioneer 1800">$19.99</span> <span data-i18n="pricing.per_month">/mo</span></div>
                    <p class="plan-period" data-i18n="pricing.pioneer_credits">150 credits / month</p>
                    <ul class="plan-features">
                        <li data-i18n="pricing.cancel_anytime">Cancel anytime</li>
                        <li data-i18n="pricing.pioneer_f4">All specialty access</li>
                        <li data-i18n="pricing.pioneer_f5">Email support</li>
                    </ul>
                    <button class="btn-outline" style="width: 100%;" onclick="location.href='${BASE_PATH}/register?plan=pioneer-1800'; return false;" data-i18n="pricing.pioneer_cta">Subscribe</button>
                </div>
            </div>

            <div id="pricing-expanded" style="display: none;">
                <div class="grid-3" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); margin-top: 24px;">

                    <div class="pricing-card featured" style="border-color: #4b88d3;">
                        <div style="margin-bottom: 8px;"><span class="beta-tag" style="background: #E8F5FF; color: #4b88d3; font-weight: 700;" data-i18n="pricing.most_popular">Most Popular</span></div>
                        <div class="plan-name">Productive 3000</div>
                        <div class="plan-price"><span data-i18n="pricing.productive_price" data-price-plan="Productive 3000">$29.99</span> <span data-i18n="pricing.per_month">/mo</span></div>
                        <p class="plan-period" data-i18n="pricing.productive_credits">250 credits / month</p>
                        <ul class="plan-features">
                            <li data-i18n="pricing.cancel_anytime">Cancel anytime</li>
                            <li data-i18n="pricing.pioneer_f4">All specialty access</li>
                            <li data-i18n="pricing.pioneer_f5">Email support</li>
                        </ul>
                        <button class="btn-primary" style="width: 100%;" onclick="location.href='${BASE_PATH}/register?plan=productive-3000'; return false;" data-i18n="pricing.productive_cta">Subscribe</button>
                    </div>

                    <div class="pricing-card">
                        <div class="plan-name">Prolific 6000</div>
                        <div class="plan-price"><span data-i18n="pricing.prolific_price" data-price-plan="Prolific 6000">$49.99</span> <span data-i18n="pricing.per_month">/mo</span></div>
                        <p class="plan-period" data-i18n="pricing.prolific_credits">500 credits / month</p>
                        <ul class="plan-features">
                            <li data-i18n="pricing.cancel_anytime">Cancel anytime</li>
                            <li data-i18n="pricing.pioneer_f4">All specialty access</li>
                            <li data-i18n="pricing.pioneer_f5">Email support</li>
                        </ul>
                        <button class="btn-outline" style="width: 100%;" onclick="location.href='${BASE_PATH}/register?plan=prolific-6000'; return false;" data-i18n="pricing.prolific_cta">Subscribe</button>
                    </div>

                    <div class="pricing-card">
                        <div class="plan-name">Plan Enterprise</div>
                        <div class="plan-price" data-i18n="pricing.custom_price">Custom</div>
                        <p class="plan-period" data-i18n="pricing.enterprise_credits">Custom credits</p>
                        <ul class="plan-features">
                            <li data-i18n="pricing.enterprise_f4">Custom integrations and rollout support</li>
                            <li data-i18n="pricing.enterprise_f5">Dedicated success manager</li>
                            <li data-i18n="pricing.enterprise_f2">Ambient mode & team workflows</li>
                        </ul>
                        <a href="/contact" class="btn-primary" style="width: 100%; text-align: center; background-color: var(--accent); color: var(--text-primary);" onclick="setTimeout(function(){ var sel = document.getElementById('contact-topic'); if(sel) sel.value='Enterprise Licensing'; }, 200);" data-i18n="pricing.enterprise_cta">Contact sales</a>
                    </div>
                </div>
            </div>

            <div style="text-align: center; margin-top: 32px;">
                <button id="pricing-toggle" class="btn-outline" style="padding: 12px 32px; font-size: 15px; display: inline-flex; align-items: center; gap: 8px;" onclick="togglePricingPlans()">
                    <span id="pricing-toggle-text" data-i18n="pricing.see_all_plans">See all plans</span>
                    <span id="pricing-toggle-icon" class="material-symbols-rounded" style="font-size: 20px; transition: transform 0.3s;">expand_more</span>
                </button>
            </div>

            <div style="text-align: center; margin-top: 24px; font-size: 14px; color: var(--text-secondary);" data-i18n="pricing.enterprise_question">
                Looking for Enterprise or Organizational licensing?
            </div>
        </div>
    </section>
`;



function togglePricingPlans() {
    var expanded = document.getElementById('pricing-expanded');
    var text = document.getElementById('pricing-toggle-text');
    var icon = document.getElementById('pricing-toggle-icon');
    if (expanded.style.display === 'none') {
        expanded.style.display = 'block';
        text.textContent = typeof t === 'function' ? t('pricing.show_fewer_plans', 'Show fewer plans') : 'Show fewer plans';
        icon.style.transform = 'rotate(180deg)';
    } else {
        expanded.style.display = 'none';
        text.textContent = typeof t === 'function' ? t('pricing.see_all_plans', 'See all plans') : 'See all plans';
        icon.style.transform = 'rotate(0deg)';
    }
}

function HomePage() {
    return HeroSection + CoreArchitectureSection + CalculatorSection + CapabilitiesSection + OutcomesSection + WhyClinixSection + PricingSection;
}


// ---------------------------------------------------------------------------
// /pricing/ - dedicated page (SEO/GEO plan Phase 4.1; spec PAGE-PRICE-001..005)
// Reuses the homepage PricingSection (same i18n keys, USD defaults) and adds
// a pricing-led header, a regional currency picker, FAQs and contextual
// links. The picker swaps amounts from data/facts.json (single source, also
// mirrored in Stripe currency_options and the platform plan_prices rows) -
// display and charge can never diverge. Deterministic SSG: the picker
// defaults to USD (no geo guess at build OR runtime), so the crawled HTML
// always shows USD.
// ---------------------------------------------------------------------------

function PricingPage() {
    return `
        <section class="subpage-container" style="padding-bottom: 0;">
            <div class="page-width">
                <div class="subpage-header" style="margin-bottom: 0;">
                    <span class="kicker" data-i18n="pricing.kicker">Pricing</span>
                    <h1 class="subpage-title" data-i18n="pricing.h1">ClinixSummary pricing</h1>
                    <p class="subpage-copy" data-i18n-html="pricing.h1_sub">Start free - no credit card needed. Transparent credit-based plans, cancel anytime. The same <a href="/ai-medical-scribe">AI medical scribe</a> on every plan.</p>
                </div>
            </div>
        </section>
        ${PricingSection}
        <section class="subpage-container" style="padding-top: 40px;">
            <div class="page-width">
                <div>
                    <h2 class="section-title" data-i18n="pricing.faq_title">Pricing, answered</h2>
                    <div class="grid-2">
                    <div class="text-group" style="border-bottom: none;">
                        <h3 data-i18n="pricing.faq1_q" data-faq-q>How do credits work?</h3>
                        <p class="section-copy" data-i18n="pricing.faq1_a" data-faq-a>1 credit covers 10 minutes of audio documentation. Every plan renews its credits monthly - the Forever Free plan includes 25 credits a month, and paid plans range from 75 to 500 credits a month.</p>
                    </div>
                    <div class="text-group" style="border-bottom: none;">
                        <h3 data-i18n="pricing.faq2_q" data-faq-q>Is there really a free plan?</h3>
                        <p class="section-copy" data-i18n="pricing.faq2_a" data-faq-a>Yes. Forever Free gives you full access to the console with 25 credits a month, no credit card required.</p>
                    </div>
                    <div class="text-group" style="border-bottom: none;">
                        <h3 data-i18n="pricing.faq3_q" data-faq-q>Which currency will I be billed in?</h3>
                        <p class="section-copy" data-i18n="pricing.faq3_a" data-faq-a>Your region's currency, detected automatically - prices display and bill in it at checkout across 12 supported currencies; everywhere else you are billed in US dollars.</p>
                    </div>
                    <div class="text-group" style="border-bottom: none;">
                        <h3 data-i18n="pricing.faq4_q" data-faq-q>Can I cancel anytime?</h3>
                        <p class="section-copy" data-i18n="pricing.faq4_a" data-faq-a>Yes. Plans are monthly and you can cancel anytime from the console; your plan simply runs to the end of the paid period. Enterprise plans with custom volumes and dedicated support are also available.</p>
                    </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// Region detection (owner request 2026-09-01): the visitor's currency is
// derived from the browser's own region signal (IANA timezone) - no IP is
// sent anywhere, no third-party call, GDPR-clean, and crawlers (which render
// from US/UTC environments) keep seeing deterministic USD. The picker remains
// as a manual override because any region signal is occasionally wrong.
function detectRegionalCurrency() {
    try {
        if (location.port) { return null; } // prerender serves from a local port; production has none
        var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
        if (tz === 'Europe/London') { return 'GBP'; }
        if (/^Australia\//.test(tz)) { return 'AUD'; }
        if (tz === 'Pacific/Auckland' || tz === 'Pacific/Chatham') { return 'NZD'; }
        if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') { return 'INR'; }
        if (tz === 'Asia/Dubai') { return 'AED'; }
        if (tz === 'Asia/Riyadh') { return 'SAR'; }
        if (tz === 'Asia/Qatar') { return 'QAR'; }
        if (tz === 'Asia/Muscat') { return 'OMR'; }
        if (tz === 'Asia/Kuwait') { return 'KWD'; }
        if (tz === 'Asia/Bahrain') { return 'BHD'; }
        if (/^America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Whitehorse|Yellowknife|Iqaluit|Dawson|Creston|Fort_Nelson|Glace_Bay|Goose_Bay|Inuvik|Rankin_Inlet|Resolute|Thunder_Bay|Cambridge_Bay|Dawson_Creek|Swift_Current|Blanc-Sablon|Atikokan)$/.test(tz)) { return 'CAD'; }
        return null;
    } catch (e) { return null; }
}

// How much a price is worth is a business decision; how it is WRITTEN is a
// locale convention, and Intl.NumberFormat already knows every one of them from
// CLDR. Hand-rolling it produced three wrong answers in twelve:
//
//   INR 1899  ->  we wrote  Rs1899     correct: Rs 1,899.00  (no separator at all)
//   KWD 2.99  ->  we wrote  KWD 2.99   correct: KWD 2.990    (three-decimal currency)
//   BHD/OMR       same three-decimal fault
//
// and on the Arabic pages it wrote a Latin code where the riyal has its own
// Arabic form. The dinar cases are the ones that matter commercially: a price
// shown to two decimals in a three-decimal currency is a different number from
// the one the invoice will carry.
//
// The PAGE's language decides the separators and the symbol's placement; the
// DETECTED currency decides which symbol. Those two are independent here - a
// French-language page can be read from Riyadh - and Intl composes them
// correctly, which a lookup table cannot.
function formatPrice(amount, currency) {
    var locale = document.documentElement.lang || 'en';

    try {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: currency,
        }).format(amount);
    } catch (e) {
        // 🔴 THE FALLBACK MUST NOT REINTRODUCE THE FAULT. `currency + ' ' + amount`
        // prints "KWD 2.99" - the exact two-decimals-in-a-three-decimal-currency
        // error this function exists to prevent.
        //
        // The realistic failure here is a malformed lang attribute, not a
        // missing currency: Intl.NumberFormat('en_US') throws where 'en' does
        // not. So try English before giving up, and the decimals stay right.
        try {
            return new Intl.NumberFormat('en', {
                style: 'currency',
                currency: currency,
            }).format(amount);
        } catch (e2) {
            return currency + ' ' + amount;
        }
    }
}

// The fetched price table, kept for the life of the tab. A client-side
// navigation back to /pricing must re-apply the currency to the NEW elements,
// so the guard cannot live on the document - only the network call is cached.
var _regionalPricing = null;

function initPricingCurrency() {
    // Hermetic prerender: skip entirely at build time (local port) so the
    // baked pages never depend on network state - USD stays the crawled truth.
    if (location.port) { return; }

    if (!document.querySelector('[data-price-plan]')) { return; }

    var applyRegionalPricing = function (regional) {
        if (!regional || !regional.plans) { return; }

        // The region decides, and nothing on the page says otherwise. A visitor
        // reading from Riyadh sees riyals; one reading from London sees pounds.
        // That is the whole of the rule.
        var detected = detectRegionalCurrency();
        var pilot = regional.plans['Pilot 900'] || {};
        var currency = (detected && pilot[detected] !== undefined) ? detected : 'USD';

        document.querySelectorAll('[data-price-plan]').forEach(function (el) {
            var plan = regional.plans[el.getAttribute('data-price-plan')];
            if (!plan || plan[currency] === undefined) { return; }
            el.textContent = formatPrice(plan[currency], currency);
        });
    };

    if (_regionalPricing) {
        applyRegionalPricing(_regionalPricing);
        return;
    }

    fetch(BASE_PATH + '/data/facts.json', { cache: 'no-cache' })
        .then(function (r) { return r.json(); })
        .then(function (facts) {
            _regionalPricing = facts && facts.pricing && facts.pricing.regional;
            applyRegionalPricing(_regionalPricing);
        })
        .catch(function () { /* pricing stays USD */ });
}
