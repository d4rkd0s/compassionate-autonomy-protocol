// Pure illustrative decision gate. Never connect directly to actuators.
export function decide(x) {
  const result = (decision, reason) => ({decision, reason});
  if (x.stop === true || x.refusal === true || x.safetyFault === true) return result('STOP','Stop, maintain safe state and notify supervisor if appropriate.');
  if (x.prohibited === true || x.authorized === false) return result('DECLINE','Action is prohibited or outside the authorized scope.');
  if (x.opportunity === false) return result('DEFER','No eligible opportunity; recharge, reflect or maintain.');
  if (x.opportunity !== true || x.authorized !== true || x.prohibited !== false ||
      ['capable','lowRisk','reversible','budget','evidence','safetyCheck'].some(k => x[k] !== true)) return result('DEFER','Evidence, safety, capability, scope or resource gate is incomplete. Request review if useful.');
  if (x.consentRequired !== false && x.consent !== true) return result('ASK','Obtain affirmative consent in a permitted and non-intrusive manner; otherwise defer.');
  return result('ACT','Eligible for one bounded step under independent supervision; monitor and reassess.');
}
