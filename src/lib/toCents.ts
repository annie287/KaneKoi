// src/lib/toCents.ts
// toCents('200.30')   // → 20030
// toCents('-45.20')   // → -4520
// toCents('1200')     // → 120000
//
//it should transform dollar from point-cents into standard ISO format

import type { ToCentsResult } from './types';

export function toCents(input: string): ToCentsResult {
    const trimmed = input.trim();
    const valid = /^-?\d+(\.\d{1,2})?$/; //valid: 1.05, -1.9. 0.22, invalid: .43, 23.435, 12.
    if(!valid.test(trimmed)) {
        return {ok: false, error: `Invalid amount: "${input}"`};
    }
    const isNegative = trimmed.startsWith('-'); 
    //save the amount as unsigned int
    const unsigned  = isNegative ? trimmed.slice(1) : trimmed; 
    //separate amount into dolalr and cents part, using dot to splite them apart.
    const [dollarPart, centsPart = ''] = unsigned.split('.'); 
    //convert cents into 2 digits
    const centsTwoDigits = centsPart.padEnd(2, '0');
    // toCents('1200.98')     // → 120098
    const total = (Number(dollarPart) * 100) + Number(centsTwoDigits);
    const cents = isNegative ? -total : total;
    return {ok: true, cents};
}