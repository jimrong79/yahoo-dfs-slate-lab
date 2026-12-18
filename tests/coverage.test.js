import test from 'node:test';
import assert from 'node:assert/strict';
import {coverageWarnings} from '../src/coverage.js';

test('whole missing games are reported in trained mode without changing eligibility',()=>{
  const slate={projectionMethod:'trained',trainedProblem:null,players:[
    {game:'AAA@BBB',modelAvailable:true},{game:'AAA@BBB',modelAvailable:false},
    {game:'CCC@DDD',modelAvailable:false},{game:'CCC@DDD',modelAvailable:false}]};
  const before=JSON.stringify(slate);
  assert.deepEqual(coverageWarnings(slate),['Trained mode has no matching forecasts for CCC@DDD. Builds use the remaining matched games.']);
  assert.equal(JSON.stringify(slate),before);
  assert.deepEqual(coverageWarnings({...slate,projectionMethod:'combined'}),[]);
  assert.deepEqual(coverageWarnings({...slate,trainedProblem:'Expired'}),[]);
});

test('salary exclusions remain visible for provider-backed modes',()=>{
  assert.deepEqual(coverageWarnings({projectionMethod:'combined',salaryExclusions:[{name:'Example Player'}]}),
    ['Yahoo excluded 1 player with conflicting team/game data: Example Player.']);
  assert.deepEqual(coverageWarnings(null),[]);
});

test('restricted Fuel coverage is visible in trained and provider modes',()=>{
  for (const projectionMethod of ['trained','combined']) {
    const slate={projectionMethod,players:[],sources:{fuel:{access:'restricted-preview'}}};
    assert.match(coverageWarnings(slate)[0],/signed-out preview/);
  }
});
