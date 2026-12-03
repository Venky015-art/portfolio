import { noteMaterials } from './notes.js';
import { subjects } from './study.js';

export const formulaEntries = subjects.flatMap((subject) => {
  const material = noteMaterials[subject.id];
  return (material?.formulas || []).map((item, index) => ({
    id: `formula:${subject.id}:${index}`,
    subjectId: subject.id,
    subject: subject.name,
    topic: subject.topics[index % subject.topics.length],
    label: item.label,
    expression: item.formula,
    explanation: item.note,
    source: material.source,
  }));
});
