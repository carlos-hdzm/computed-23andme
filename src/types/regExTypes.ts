import type { AutosomalChromosomesKey, ProportionsEntry } from ".";

type NameRegExMatchType = RegExpMatchArray & {
  4: 'segments' | 'proportions' // type
}

type NameRegExMatchGreedy = {
  5: 'greedy_path_to_leaf' // greedy path
}

type NameRegExMatchConfValue = {
  5: '50_percent_confidence'
  6: '50'
} | {
  5: '60_percent_confidence'
  6: '60'
} | {
  5: '70_percent_confidence'
  6: '70'
} | {
  5: '80_percent_confidence'
  6: '80'
} | {
  5: '90_percent_confidence'
  6: '90'
}

type NameRegExMatchV5 = {
  1: '2_smoother' // AP version
  2: '45' // smoother version 45
  3: 'v2' | undefined
} & NameRegExMatchType & NameRegExMatchConfValue

type NameRegExMatchV7 = {
  1: '2_smoother' // AP version
  2: '78' // smoother version 78
} & NameRegExMatchType & (NameRegExMatchConfValue | NameRegExMatchGreedy)

type NameRegExMatchV8 = {
  1: '3' // AP version
  2: '78' // smoother version 78
} & NameRegExMatchType & (NameRegExMatchConfValue | NameRegExMatchGreedy)

export type NameRegExMatch = NameRegExMatchV5 | NameRegExMatchV7 | NameRegExMatchV8

export type ChromosomeNumber = AutosomalChromosomesKey | 'X-npar';

export type LabelSegmentRegExMatch = RegExpMatchArray & {
  1: ChromosomeNumber // chromosome
  2: '1' | '2' // haplotype
  3: string // start position
  4: string // end position
}

export type LabelProportionsRegExMatch = RegExpMatchArray & {
  1: string // region
  2: 'hap1' | 'hap2' | 'total' // haplotype
  3: keyof ProportionsEntry // value
}