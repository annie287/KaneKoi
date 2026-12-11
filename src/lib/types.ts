

type Transaction = {
    date: number;
    amount: number;
    balance: number;
    description: string;
}

export type ToCentsResult =
  | { ok: true;  cents: number }
  | { ok: false; error: string };