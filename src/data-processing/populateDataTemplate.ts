import { createDataTemplate } from './createTemplates';
import { populateSegmentData, populateProportionData } from './populateDataTemplate-util';
import type {
  ComputedDataEntry,
  ConfidenceEntry,
  NameRegExMatch,
  ChromosomeHaplotypeNoSplit,
  ComputedData,
  UnsortedRegionsEntry,
} from '../types/index.ts';

const versionSmootherMap = {
  '45': 'v5.2' as const,
  '45_v2': 'v5.9' as const,
  '78': 'v7.0' as const,
  '78_ap3': 'v8.0' as const,
}

const nameRegEx = /ap(2_smoother|3)_(45|78)_populations(_v2)?:(segments|proportions)_(([5-9]0)_percent_confidence|greedy_path_to_leaf)/;

export const populateDataTemplate = (computedData: ComputedDataEntry[]) => {
  const dataTemplate: ComputedData<ChromosomeHaplotypeNoSplit, UnsortedRegionsEntry> = createDataTemplate();

  for (const { label, name, data } of computedData) {
    const nameMatch = name.match(nameRegEx);
    if (!nameMatch) continue; 

    const [, ap_version, version, v2, type, confidence, confidenceValue] = nameMatch as NameRegExMatch;
    const v = (ap_version === '3' ? `${version}_ap3` : (v2 ? `${version}${v2}` : version)) as keyof (typeof versionSmootherMap);
    const dataTemplateVersion = dataTemplate[versionSmootherMap[v]];
    // @ts-expect-error Confidence Level varies by version
    const confidenceEntry = dataTemplateVersion[confidence === 'greedy_path_to_leaf' ? 'mostLikely' : confidenceValue] as ConfidenceEntry<ChromosomeHaplotypeNoSplit, UnsortedRegionsEntry>;

    switch (type) {
      case 'segments':
        populateSegmentData(label, confidenceEntry, data);
        break;
      case 'proportions':
        populateProportionData(label, confidenceEntry, data);
        break;
      /* v8 ignore next -- @preserve */
      default:
    }
  }
  
  return dataTemplate;
}
