import { AlertTriangle, Scale, Users, ShieldAlert } from 'lucide-react';

export function ReflectionSection() {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
        <h2 className="text-gray-900 mb-4">Critical Reflection on Fairness and Bias in Healthcare Prediction</h2>
        <p className="text-gray-700">
          As healthcare systems increasingly adopt machine learning for clinical decision support, understanding 
          and mitigating bias becomes paramount. This reflection examines the multifaceted challenges of fairness 
          in predictive healthcare modeling and their real-world implications.
        </p>
      </div>

      {/* Potential Biases Section */}
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-red-100 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="text-gray-900 mb-2">Potential Biases in the Dataset and Their Origins</h3>
          </div>
        </div>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-gray-900 mb-2">Historical Bias</h4>
            <p className="text-gray-700 mb-2">
              Healthcare data inherently reflects historical inequities in access to care. Underrepresented populations 
              may have fewer medical records, leading to models that perform poorly for these groups. For example, 
              if a dataset primarily contains data from patients who could afford regular healthcare, the model learns 
              patterns that don't generalize to underserved communities.
            </p>
            <div className="bg-red-50 border-l-4 border-red-400 p-4 mt-3">
              <p className="text-gray-800">
                <span className="text-gray-900">Origin:</span> Systemic healthcare disparities, socioeconomic barriers, 
                geographic accessibility differences, and historical discrimination in medical research.
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Measurement Bias</h4>
            <p className="text-gray-700 mb-2">
              Different populations may be measured differently. For instance, pulse oximeters are known to be less 
              accurate for individuals with darker skin tones, leading to measurement errors that propagate through 
              the dataset. Similarly, disease definitions and diagnostic criteria may vary across institutions.
            </p>
            <div className="bg-red-50 border-l-4 border-red-400 p-4 mt-3">
              <p className="text-gray-800">
                <span className="text-gray-900">Origin:</span> Medical device calibration on non-diverse populations, 
                inconsistent diagnostic protocols, and variations in data collection standards.
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Representation Bias</h4>
            <p className="text-gray-700 mb-2">
              Training datasets often over-represent certain demographics (e.g., data from urban academic medical 
              centers) while under-representing others (rural populations, certain ethnic groups, age extremes). 
              This skewed representation causes models to develop implicit assumptions about what is "normal."
            </p>
            <div className="bg-red-50 border-l-4 border-red-400 p-4 mt-3">
              <p className="text-gray-800">
                <span className="text-gray-900">Origin:</span> Convenience sampling, data availability from specific 
                institutions, and historical exclusion of minorities from clinical trials.
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Label Bias</h4>
            <p className="text-gray-700 mb-2">
              The "ground truth" labels used for training may themselves be biased. For example, if the label is 
              "received high-cost care" rather than "needed high-cost care," the model learns to predict resource 
              allocation patterns that reflect historical discrimination rather than actual medical need.
            </p>
            <div className="bg-red-50 border-l-4 border-red-400 p-4 mt-3">
              <p className="text-gray-800">
                <span className="text-gray-900">Origin:</span> Using proxy variables for outcomes, physician bias in 
                diagnosis and treatment decisions, and documentation disparities across populations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Fairness Concerns Section */}
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-purple-100 rounded-lg">
            <Scale className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="text-gray-900 mb-2">Fairness Concerns in Predictive Healthcare Modelling</h3>
          </div>
        </div>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-gray-900 mb-2">Competing Fairness Definitions</h4>
            <p className="text-gray-700 mb-3">
              Different fairness metrics often conflict. Should we prioritize equal positive predictive value 
              (precision) across groups, equal false positive rates, or equal false negative rates? In healthcare, 
              false negatives might mean missed diagnoses (potentially fatal), while false positives lead to 
              unnecessary interventions and costs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p className="text-gray-900 mb-2">Demographic Parity</p>
                <p className="text-gray-700">
                  Equal prediction rates across groups—but may ignore legitimate clinical differences between populations.
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p className="text-gray-900 mb-2">Equalized Odds</p>
                <p className="text-gray-700">
                  Equal true/false positive rates—but may require different decision thresholds per group.
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p className="text-gray-900 mb-2">Calibration</p>
                <p className="text-gray-700">
                  Predicted probabilities reflect true frequencies—but may have different accuracy levels across groups.
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p className="text-gray-900 mb-2">Individual Fairness</p>
                <p className="text-gray-700">
                  Similar individuals get similar predictions—requires defining meaningful similarity in medical contexts.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Allocation of Limited Resources</h4>
            <p className="text-gray-700">
              Predictive models often inform resource allocation (organ transplants, ICU beds, specialist referrals). 
              If the model disadvantages certain groups, it perpetuates healthcare inequities. The feedback loop is 
              particularly concerning: biased predictions → unequal resource allocation → disparate health outcomes → 
              biased future data.
            </p>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Clinical vs. Statistical Fairness</h4>
            <p className="text-gray-700">
              There's tension between population-level statistical fairness and individual clinical care. A model that 
              is "fair" at the group level might still make unfair predictions for individuals within that group. 
              Clinicians need to balance model predictions with individual patient circumstances.
            </p>
          </div>
        </div>
      </div>

      {/* Limitations Section */}
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-orange-100 rounded-lg">
            <Users className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h3 className="text-gray-900 mb-2">Limitations Arising from Dataset's Demographic Specificity</h3>
          </div>
        </div>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-gray-900 mb-2">Generalizability Challenges</h4>
            <p className="text-gray-700">
              A model trained on data from a specific demographic (e.g., predominantly White, middle-aged, urban patients) 
              may fail when deployed in different contexts. Disease presentation, risk factors, and treatment responses 
              can vary across populations due to both biological and social determinants of health.
            </p>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Intersectionality Blindness</h4>
            <p className="text-gray-700">
              Models often evaluate fairness across single demographic dimensions (race OR gender OR age) but miss 
              intersectional effects. A model might perform adequately for women overall and elderly patients overall, 
              but poorly for elderly women specifically. The compounding effects of multiple marginalized identities 
              are frequently overlooked.
            </p>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Temporal and Geographic Drift</h4>
            <p className="text-gray-700">
              Healthcare practices, disease prevalence, and population demographics change over time and vary by location. 
              A model trained on historical data from one region may become less accurate or fair when applied to different 
              time periods or geographic areas, particularly if demographic composition has shifted.
            </p>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Missing Subpopulation Data</h4>
            <p className="text-gray-700">
              Certain groups may be entirely absent from training data (e.g., undocumented immigrants, homeless individuals, 
              certain cultural communities with different healthcare-seeking behaviors). The model provides no reliability 
              guarantees for these invisible populations.
            </p>
          </div>
        </div>
      </div>

      {/* Ethical Considerations Section */}
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-blue-100 rounded-lg">
            <ShieldAlert className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-gray-900 mb-2">Ethical Considerations</h3>
          </div>
        </div>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-gray-900 mb-2">Transparency and Explainability</h4>
            <p className="text-gray-700 mb-3">
              Black-box models in healthcare raise serious ethical concerns. Patients have a right to understand how 
              decisions affecting their care are made. Clinicians need interpretable explanations to trust and validate 
              model recommendations. However, transparency must be balanced with complexity—oversimplified explanations 
              can be misleading.
            </p>
            <ul className="space-y-2 ml-6">
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><span className="text-gray-900">Model cards</span> should document training data, performance metrics 
                across subgroups, intended use cases, and known limitations</span>
              </li>
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><span className="text-gray-900">Feature importance</span> explanations must avoid spurious 
                correlations and ensure clinical relevance</span>
              </li>
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><span className="text-gray-900">Uncertainty quantification</span> is essential—predictions should 
                include confidence intervals, especially for underrepresented groups</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Accountability and Responsibility</h4>
            <p className="text-gray-700 mb-3">
              When AI-assisted decisions lead to adverse outcomes, accountability becomes murky. Is it the data scientist 
              who built the model, the institution that deployed it, the clinician who followed its recommendation, or 
              the patient who wasn't adequately informed? Clear governance structures are essential.
            </p>
            <ul className="space-y-2 ml-6">
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Clinicians must remain the ultimate decision-makers, with AI serving as a tool, not a replacement</span>
              </li>
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Institutions need audit trails documenting when and how AI predictions influenced care decisions</span>
              </li>
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Regular bias audits should be conducted across demographic groups with results made public</span>
              </li>
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Patients should have mechanisms to contest AI-influenced decisions and request human review</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 mb-2">Impact on Real-World Decision-Making</h4>
            <p className="text-gray-700 mb-3">
              The deployment of predictive models in healthcare has profound real-world consequences that extend beyond 
              technical performance metrics:
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-3 mb-4">
              <p className="text-gray-900 mb-2">Automation Bias</p>
              <p className="text-gray-700">
                Clinicians may over-rely on AI predictions, particularly when overworked or when the model has high 
                overall accuracy. This can lead to missing edge cases or dismissing valid clinical intuition that 
                contradicts the model.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
              <p className="text-gray-900 mb-2">Exacerbating Inequities</p>
              <p className="text-gray-700">
                If models systematically underestimate risk for certain populations, these groups receive less 
                preventive care or delayed interventions, widening health disparities. A notable example: risk 
                prediction algorithms that used healthcare costs as a proxy for health needs, disadvantaging Black 
                patients who historically received less care.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
              <p className="text-gray-900 mb-2">Patient Trust and Autonomy</p>
              <p className="text-gray-700">
                Patients must be informed when AI influences their care and have the right to opt out. Loss of trust 
                in healthcare systems—particularly among communities with historical reasons for medical mistrust—can 
                lead to avoidance of care altogether. Patient autonomy requires meaningful consent, which depends on 
                adequate explanation.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
              <p className="text-gray-900 mb-2">Regulatory and Legal Implications</p>
              <p className="text-gray-700">
                Current regulatory frameworks (FDA approval, HIPAA, etc.) were not designed for continuously learning 
                AI systems. Models that update with new data raise questions about when re-validation is required. 
                Legal liability for AI-related medical errors remains an evolving area, creating uncertainty for 
                healthcare providers.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200 mt-6">
            <h4 className="text-gray-900 mb-3">Moving Forward: A Human-Centered Approach</h4>
            <p className="text-gray-700 mb-3">
              Addressing these ethical challenges requires a paradigm shift toward Human-Centered AI in healthcare. 
              This means:
            </p>
            <ul className="space-y-2 ml-6">
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><span className="text-gray-900">Co-designing systems</span> with diverse stakeholders including 
                patients, clinicians, ethicists, and affected communities</span>
              </li>
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><span className="text-gray-900">Prioritizing fairness</span> from the outset rather than as an 
                afterthought, even when it reduces overall accuracy</span>
              </li>
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><span className="text-gray-900">Building in human oversight</span> with clear workflows for 
                clinician review and patient appeals</span>
              </li>
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><span className="text-gray-900">Continuous monitoring</span> of model performance across subgroups 
                in real-world deployment</span>
              </li>
              <li className="text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><span className="text-gray-900">Establishing feedback loops</span> where clinicians and patients 
                can report concerns and improve the system</span>
              </li>
            </ul>
            <p className="text-gray-700 mt-4">
              The goal is not to eliminate AI from healthcare, but to ensure it serves as a tool that augments human 
              judgment, reduces rather than amplifies bias, and ultimately improves equitable health outcomes for all 
              populations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
