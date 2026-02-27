enum Direction {
  Up,
  Down,
  Left,
  Right
}
enum Status {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED"
}
function printStatusOrDirection(
  value: Direction | Status
): void {
  console.log("Value:", value);
}
const dir: Direction = Direction.Left;
const stat: Status = Status.SUCCESS;

printStatusOrDirection(dir);
printStatusOrDirection(stat);

console.log("Direction Left:", Direction.Left);
console.log("Status SUCCESS:", Status.SUCCESS);

