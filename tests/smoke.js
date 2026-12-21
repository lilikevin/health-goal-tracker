const fs = require('fs');
const html = fs.readFileSync('demo/index.html', 'utf8');
const js = fs.readFileSync('demo/app.js', 'utf8');
for (const tab of ['today','training','diet','records','medical','emotion']) {
  if (!html.includes(`id="panel-${tab}"`) || !html.includes(`data-tab="${tab}"`)) throw Error(`missing tab ${tab}`);
}
for (const feature of ['nutrition-form','supplement-form','nutrition-cancel','supplement-cancel','plan-form','active-workout','workout-history']) {
  if (!html.includes(`id="${feature}"`)) throw Error(`missing form/container ${feature}`);
}
for (const feature of ['function renderDiet','function startWorkout','data-weight','data-reps','data-rest','data-remove-set','每個動作至少保留一組','function editNutrition','function editSupplement','function resetNutritionForm','function resetSupplementForm','jump-highlight','scrollIntoView']) {
  if (!js.includes(feature)) throw Error(`missing behavior ${feature}`);
}
for (const target of ['nutrition-section','supplement-section','records-section','training-plan-section']) {
  if (!html.includes(`id="${target}"`) || !js.includes(`'${target}'`)) throw Error(`missing summary jump target ${target}`);
}
if (!js.includes('workouts: [], plan: [], nutrition: [], supplements: []')) throw Error('new records must start empty');
if (/prompt\s*\(/.test(js)) throw Error('nutrition/supplement prompt editing must be removed');
console.log('Smoke assertions passed.');
