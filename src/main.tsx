
import './style.css';

class TicTacToe {
  private board: (string | null)[][] = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ];
  private currentPlayer: string = 'X';
  private gameOver: boolean = false;
  private root: HTMLElement;

  constructor(rootId: string) {
    this.root = document.getElementById(rootId)!;
    this.init();
  }

  private init(): void {
    this.render();
  }

  private render(): void {
    this.root.innerHTML = '';

    // Создаем контейнер игры
    const container = document.createElement('div');
    container.className = 'game-container';

    // Заголовок
    const title = document.createElement('h1');
    title.textContent = 'Крестики-нолики';
    title.className = 'game-title';
    container.appendChild(title);

    // Информация о текущем игроке
    const info = document.createElement('div');
    info.className = 'game-info';
    if (!this.gameOver) {
      info.textContent = `Ход игрока: ${this.currentPlayer}`;
      info.className += ` player-${this.currentPlayer.toLowerCase()}`;
    } else {
      const winner = this.checkWinner();
      if (winner) {
        info.textContent = `Победитель: ${winner}!`;
        info.className += ` winner-${winner.toLowerCase()}`;
      } else {
        info.textContent = 'Ничья!';
        info.className += ' draw';
      }
    }
    container.appendChild(info);

    // Игровое поле
    const board = document.createElement('div');
    board.className = 'game-board';

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const cell = document.createElement('div');
        cell.className = 'game-cell';
        cell.dataset.row = i.toString();
        cell.dataset.col = j.toString();
        
        if (this.board[i][j]) {
          cell.textContent = this.board[i][j]!;
          cell.classList.add('filled', `filled-${this.board[i][j]!.toLowerCase()}`);
        }

        if (!this.gameOver && !this.board[i][j]) {
          cell.addEventListener('click', () => this.handleCellClick(i, j));
        }

        board.appendChild(cell);
      }
    }

    container.appendChild(board);

    // Кнопка перезапуска
    const restartBtn = document.createElement('button');
    restartBtn.textContent = 'Новая игра';
    restartBtn.className = 'restart-btn';
    restartBtn.addEventListener('click', () => this.restart());
    container.appendChild(restartBtn);

    this.root.appendChild(container);
  }

  private handleCellClick(row: number, col: number): void {
    if (this.gameOver || this.board[row][col] !== null) {
      return;
    }

    this.board[row][col] = this.currentPlayer;
    
    if (this.checkWinner() || this.isBoardFull()) {
      this.gameOver = true;
    } else {
      this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }

    this.render();
  }

  private checkWinner(): string | null {
    // Проверка строк
    for (let i = 0; i < 3; i++) {
      if (
        this.board[i][0] &&
        this.board[i][0] === this.board[i][1] &&
        this.board[i][1] === this.board[i][2]
      ) {
        return this.board[i][0];
      }
    }

    // Проверка столбцов
    for (let j = 0; j < 3; j++) {
      if (
        this.board[0][j] &&
        this.board[0][j] === this.board[1][j] &&
        this.board[1][j] === this.board[2][j]
      ) {
        return this.board[0][j];
      }
    }

    // Проверка диагоналей
    if (
      this.board[0][0] &&
      this.board[0][0] === this.board[1][1] &&
      this.board[1][1] === this.board[2][2]
    ) {
      return this.board[0][0];
    }

    if (
      this.board[0][2] &&
      this.board[0][2] === this.board[1][1] &&
      this.board[1][1] === this.board[2][0]
    ) {
      return this.board[0][2];
    }

    return null;
  }

  private isBoardFull(): boolean {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (this.board[i][j] === null) {
          return false;
        }
      }
    }
    return true;
  }

  private restart(): void {
    this.board = [
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ];
    this.currentPlayer = 'X';
    this.gameOver = false;
    this.render();
  }
}

// Инициализация игры после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
  new TicTacToe('root');
});

