
import { describe, it, expect } from 'vitest';
import { splitLines, parseLine } from './parseCsv';
import { toCents } from './toCents';



//Test for parsing
//1. Parses the balance column correctly (1.54 ->154)
//2. Parse the negative overdrown balance correctly (-200.9->-2009)
//3. Error when colum recieved char or string not number
//4. Test for addiiton and substraction

//successfully turn money into ISO format
describe('toCents', () => {
    it('successfully positive amount into ISO format', () => {
        expect(toCents('200.38')).toStrictEqual({ ok: true, cents: 20038 });
    })
    it('successfully turn negative amount into ISO format', () => {
        expect(toCents('-5.79')).toStrictEqual({ ok: true, cents: -579 });
    })
    it('Error -- no dollar part input', () => {
        expect(toCents('.46')).toStrictEqual({ ok: false, error: expect.any(String) });
    })
    it('Error -- none integer input', () => {
        expect(toCents('abc')).toStrictEqual({ ok: false, error: expect.any(String) });
    })
    it('Error -- too many decimal points', () => {
        expect(toCents('2.546')).toStrictEqual({ ok: false, error: expect.any(String) });
    })

})

describe('splitLines', () => {
    it('successfully split line with \n', ()=> {
        expect(splitLines('Date,Amount\n14/07/26,3.20\n14/08/26,3.50')).toStrictEqual(['Date,Amount', '14/07/26,3.20', '14/08/26,3.50']);
    })
    it('successfully split line with \r', ()=> {
        expect(splitLines('Date,Amount\r14/07/26,3.20\n14/08/26,3.50')).toStrictEqual(['Date,Amount', '14/07/26,3.20', '14/08/26,3.50']);
    })
    it('successfully split line with \r and \n', ()=> {
        expect(splitLines('Date,Amount\r\n14/07/26,3.20\n14/08/26,3.50')).toStrictEqual(['Date,Amount', '14/07/26,3.20', '14/08/26,3.50']);
    })
    it('successfully split line with multiple\r or \n', ()=> {
        expect(splitLines('Date,Amount\n\n14/07/26,3.20\r\n14/08/26,3.50')).toStrictEqual(['Date,Amount', '14/07/26,3.20', '14/08/26,3.50']);
    })
    it('successfully ignore trailing newline', ()=> {
        expect(splitLines('Date,Amount\n14/07/26,3.20\n14/08/26,3.50\n')).toStrictEqual(['Date,Amount', '14/07/26,3.20', '14/08/26,3.50']);
    })
    it('ignores whitespace-only lines', ()=> {
        expect(splitLines('Date,Amount\n   \n14/07/26,3.20\n14/08/26,3.50\n')).toStrictEqual(['Date,Amount', '14/07/26,3.20', '14/08/26,3.50'])
    })        
    it('returns [] for an empty string', ()=> {
        expect(splitLines('')).toStrictEqual([]);
    })
    it('returns one line when there is no newline', ()=> {
        expect(splitLines('Date,Amount')).toStrictEqual(['Date,Amount']);
    })
})

//Test for description
//1. test a string is one field (e.g. "MYER, SYDNEY CITY")

describe('parseLine', () => {
    it('Successfully parse the line contain comma inside description', () => {
        expect(parseLine('"MYER, SYDNEY CITY"'))
            .toStrictEqual({ ok: true, value: ['MYER, SYDNEY CITY'] });
    });
    it('Successfully parse the line contain multiple fields with comma and quote', () => {
        expect(parseLine('01/12/2026,-89.99,"MYER, SYDNEY CITY",3053.81'))
            .toStrictEqual({ ok: true, value: ['01/12/2026', '-89.99', 'MYER, SYDNEY CITY', '3053.81'] });
    });
    it('Successfully parse the line with every field quoted', () => {
        expect(parseLine('"a","b","c"'))
            .toStrictEqual({ ok: true, value: ['a', 'b', 'c'] });
    });
    it('Successfully parse of empty field', () => {
        expect(parseLine(',b,c'))
            .toStrictEqual({ ok: true, value: ['', 'b', 'c'] });
    });
    it('Successfully parse without trim', () => {
        expect(parseLine('a, b ,c'))
            .toStrictEqual({ ok: true, value: ['a', ' b ', 'c'] });
    });
    it('Successfully parse a trailing empty field', () => {
        expect(parseLine('a,b,'))
            .toStrictEqual({ ok: true, value: ['a', 'b', ''] });
    });
    it('Successfully parse an empty line', () => {
        expect(parseLine(''))
            .toStrictEqual({ ok: true, value: [''] });
    });
    it('Error: quote never closed', () => {
        expect(parseLine('a,"b,c'))
            .toStrictEqual({ ok: false, error: expect.any(String) });
    });
});


//Test for bad data
//1. A row with a non-number amount doesn't crash the whole parse

//file structure
// 1. Header row is skipped
// 2. Blank lines are ignored, including a trailing empty line at the end of the file

//Test for balance
//1. test for balance change success-- everything else remain same
//2. test for balance change unseccess
//3. test for negative balance success




