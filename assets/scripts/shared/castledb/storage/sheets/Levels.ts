import { BlastGroupConfig } from "./Blast";

export interface ILevelConfig {

	id: string;
	name: string;
	randomSeed: number;
	rules: ILevelRulesConfig;
	blast: ILevelBlastConfig;
}

export interface ILevelRulesConfig {

	maxMoves: number;
	targetScore: number;
}

export interface ILevelBlastConfig {

	gridSize: {

		x: number;
		y: number;
	};
	colorGroupSetup: IBlastGroupSetupConfig[]
}

export interface IBlastGroupSetupConfig {

	group: BlastGroupConfig;
	probability: number;
}