export class Die {
  static rollD10(): number {
    return Math.floor(Math.random() * 10) + 1;
  }
}
