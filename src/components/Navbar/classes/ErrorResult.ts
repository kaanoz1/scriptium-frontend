export type SearchErrorKind = "InvalidReference" | "InvalidQuery" | "Failure";

export class ErrorResult {
  constructor(public readonly kind: SearchErrorKind) {}
}
