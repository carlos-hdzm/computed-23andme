import type {
  ChromosomeHaplotypeSplit,
  ComputedData,
  ComputedDataV5Entry,
  ComputedDataV7Entry
} from ".";

type ContextDataCommon = {
  data: ComputedData
  highlight: string
}

type ContextDataV5 = {
  version: keyof ComputedData & ('v5.2' | 'v5.9')
  confidence: keyof ComputedDataV5Entry<ChromosomeHaplotypeSplit>
}

type ContextDataV7 = {
  version: keyof ComputedData & ('v7.0' | 'v8.0')
  confidence: keyof ComputedDataV7Entry<ChromosomeHaplotypeSplit>
}

export type ContextData = ContextDataCommon & (ContextDataV5 | ContextDataV7)

export type SetDataAction = {
  type: 'SET_DATA'
  data: ComputedData
}

export type SetVersionAction = {
  type: 'SET_VERSION'
  version: keyof ComputedData
}

export type SetConfidenceAction = {
  type: 'SET_CONFIDENCE'
  confidence: keyof (
    ComputedDataV5Entry<ChromosomeHaplotypeSplit> & 
    ComputedDataV7Entry<ChromosomeHaplotypeSplit>
  )
}

export type SetHighlightAction = {
  type: 'SET_HIGHLIGHT'
  highlight: string
}

export type SetSampleDataAction = {
  type: 'SET_SAMPLE_DATA'
  data: ContextData
}

export type ClearDataAction = {
  type: 'CLEAR_DATA'
}

export type DataAction =
  SetDataAction | 
  SetVersionAction | 
  SetConfidenceAction | 
  SetHighlightAction | 
  SetSampleDataAction | 
  ClearDataAction