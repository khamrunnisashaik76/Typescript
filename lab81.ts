type Point = {
  x: number;
  y: number;
};
function printPoint(point: Point): void {
  console.log(`x: ${point.x}, y: ${point.y}`);
}
printPoint({ x: 20, y: 20 });
