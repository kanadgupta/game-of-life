// 0 = dead
// 1 = live

type Neighbor = 0 | 1 | null;

class Game {
  generation: number;
  grid: Neighbor[][];

  // [0,1], [4,5], [4,6] [9, 10]
  constructor(coordinates: [number, number][]) {
    this.generation = 0;
    this.grid = [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ];

    coordinates.forEach((coord) => {
      this.grid[coord[0]][coord[1]] = 1;
    });
  }

  // 0, 0
  // => [[null, null, null], [null, 0], [null, 0, 0]]

  // [
  //   [Neighbor, Neighbor, Neighbor],
  //   [Neighbor, Neighbor],
  //   [Neighbor, Neighbor, Neighbor],
  // ]
  getLiveNeighbors(row: number, col: number) {
    const leftMostColumn = Math.max(col - 1, 0);
    const rightMostColumn = Math.min(19, col + 2);

    const rowAbove: Neighbor[] = this.grid[row - 1]
      ? this.grid[row - 1].slice(leftMostColumn, rightMostColumn)
      : [null, null, null];

    const countAbove = rowAbove.reduce<number>((prev, current) => {
      return (prev ?? 0) + (current ?? 0);
    }, 0);

    const sameRow = [
      this.grid[row][col - 1] ?? null,
      this.grid[row][col + 1] ?? null,
    ];

    const countSameRow = sameRow.reduce<number>((prev, current) => {
      return (prev ?? 0) + (current ?? 0);
    }, 0);

    const rowBelow: Neighbor[] = this.grid[row + 1]
      ? this.grid[row + 1].slice(leftMostColumn, rightMostColumn)
      : [null, null, null];

    const countBelow = rowBelow.reduce<number>((prev, current) => {
      return (prev ?? 0) + (current ?? 0);
    }, 0);

    return countAbove + countSameRow + countBelow;
  }

  printGrid() {
    console.log(`====== GENERATION: ${this.generation} ======`);
    this.grid.forEach((row) => {
      console.log(row.join(" "));
    });
  }

  nextGen() {
    this.grid.forEach((row, rowIndex, gridAgain) => {
      row.forEach((cell, colIndex) => {
        const currentLiveNeighbors = this.getLiveNeighbors(rowIndex, colIndex);
        if (currentLiveNeighbors < 2 && cell === 1) {
          // Any live cell with fewer than two live neighbours dies, as if by underpopulation.
          gridAgain[rowIndex][colIndex] = 0;
        }
        if ([2, 3].includes(currentLiveNeighbors) && cell === 1) {
          // Any live cell with two or three live neighbours lives on to the next generation.
          // DO NOTHING
        }
        if (currentLiveNeighbors > 3 && cell === 1) {
          // Any live cell with more than three live neighbours dies, as if by overpopulation.
          gridAgain[rowIndex][colIndex] = 0;
        }
        if (currentLiveNeighbors === 3 && cell === 0) {
          // Any dead cell with exactly three live neighbours becomes a live cell, as if by reproduction.
          gridAgain[rowIndex][colIndex] = 1;
        }
      });
    });

    this.generation += 1;
  }
}

const game = new Game([
  [0, 1],
  [1, 0],
  [1, 1],
  [4, 4],
  [4, 5],
  [4, 6],
  [5, 5],
  [5, 6],
  [6, 6],
]);

let n = 0;

while (n < Infinity) {
  game.printGrid();
  game.nextGen();
  await new Promise((r) => setTimeout(r, 1000));
}
