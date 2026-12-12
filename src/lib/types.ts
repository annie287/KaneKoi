

type Transaction = {
    date: string;
    amountCents: number;
    balanceCents: number;
    description: string;
}

export type ToCentsResult =
  | { ok: true;  cents: number }
  | { ok: false; error: string };

    
export type RowError = {
    line: number;
    message: string;
};

export type ParseCseResult = {
    transactions: Transaction;
    errors: RowError;
};


export type ParseLineResult = 
    |{ok: true; value: string[]}
    |{ok: false; error: string};
