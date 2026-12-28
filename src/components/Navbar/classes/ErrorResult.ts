export type SearchErrorKind = "InvalidReference";

export class ErrorResult {
  constructor(public readonly kind: SearchErrorKind) {}
}
