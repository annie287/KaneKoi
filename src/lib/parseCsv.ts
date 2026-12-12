
//import type {ParseCseResult, RowError} from './types';
import type {ParseLineResult} from './types';

export function splitLines(input: string): string[]{
    const lines = input.split(/\r\n|\r|\n/);
    return lines.filter(line => line.trim() !== '');
}
export function parseLine(line: string): ParseLineResult {
    const fields: string[] = [];
    let current = '';
    let inQuote = false;

    for (const char of line) {
        //switch the state for inQuote
        if(char === '"') {
            inQuote = !inQuote;
        //!inQuote marks a new word
        } else if(char === ',' && !inQuote) {
            fields.push(current);
            current = '';
        //add character into current
        } else {
            current += char;
        }
    }
    if(inQuote) {
        return {ok: false, error: `Missing close quote "${line}"`};
    }
    //add the last word without a comma
    fields.push(current);
    return { ok: true, value: fields };
}