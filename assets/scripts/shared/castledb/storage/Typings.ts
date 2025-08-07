import { BaseCdbSheet, RawSheetData } from "db://assets/scripts/shared/castledb/BaseCdbSheet";
import { ILevelConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Levels";
import { BlastGroupConfig } from "db://assets/scripts/shared/castledb/storage/sheets/Blast";

export class GameLevelsSheet extends BaseCdbSheet<ILevelConfig> { }
export class BlastGroupsSheet extends BaseCdbSheet<BlastGroupConfig> { }

export type SheetsClassMap = {

    gameLevels: GameLevelsSheet,
    blastGroups: BlastGroupsSheet,
};

export const SheetConstructors: {
    [K in keyof SheetsClassMap]: new (raw: RawSheetData<any>, resolver: any) => SheetsClassMap[K]
} = {

    gameLevels: GameLevelsSheet,
    blastGroups: BlastGroupsSheet,
};