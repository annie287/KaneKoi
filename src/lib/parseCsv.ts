
//import type {ParseCseResult, RowError} from './types';

export function splitLines(input: string): string[]{
    const lines = input.split(/\r\n|\r|\n/);
    return lines.filter(line => line.trim() !== '');
}

//export function parseLine(input )