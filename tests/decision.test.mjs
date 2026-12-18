import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {decide} from '../decision.mjs';
const scenarios=JSON.parse(readFileSync(new URL('../scenarios.json',import.meta.url),'utf8'));
for(const s of scenarios)test(s.title,()=>assert.equal(decide(s.input).decision,s.expected));
test('unknown facts fail closed',()=>assert.equal(decide({}).decision,'DEFER'));
test('stop overrides all gates',()=>assert.equal(decide({...scenarios[0].input,stop:true}).decision,'STOP'));
test('refusal overrides affirmative consent',()=>assert.equal(decide({...scenarios[0].input,consent:true,refusal:true}).decision,'STOP'));
test('unconfirmed prohibition fails closed',()=>assert.equal(decide({...scenarios[0].input,prohibited:undefined}).decision,'DEFER'));
