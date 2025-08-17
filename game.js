class TerritoryGame {
    constructor() {
        this.BOARD_WIDTH = 40;
        this.BOARD_HEIGHT = 20;
        this.currentPlayer = 'blue'; // 'blue' or 'red'
        this.board = [];
        this.gameBoard = document.getElementById('game-board');
        this.blueScore = 0;
        this.redScore = 0;

        this.initializeBoard();
        this.createGameBoard();
        this.bindEvents();
        this.updateUI();
    }

    initializeBoard() {
        // Initialize empty board
        this.board = [];
        for (let row = 0; row < this.BOARD_HEIGHT; row++) {
            this.board[row] = [];
            for (let col = 0; col < this.BOARD_WIDTH; col++) {
                this.board[row][col] = {
                    player: null,        // 'blue', 'red', or null
                    captured: null,      // 'blue', 'red', or null (for captured territory)
                    blocked: false       // true if territory is captured and cannot be used
                };
            }
        }
    }

    createGameBoard() {
        this.gameBoard.innerHTML = '';

        for (let row = 0; row < this.BOARD_HEIGHT; row++) {
            for (let col = 0; col < this.BOARD_WIDTH; col++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = row;
                cell.dataset.col = col;

                cell.addEventListener('click', () => this.handleCellClick(row, col));
                this.gameBoard.appendChild(cell);
            }
        }
    }

    handleCellClick(row, col) {
        // Check if cell is available
        if (this.board[row][col].player !== null || this.board[row][col].blocked) {
            return;
        }

        // Place player's dot
        this.board[row][col].player = this.currentPlayer;
        this.updateCellDisplay(row, col);

        // Check for territory capture with priority system
        this.checkForCaptureWithPriority(row, col);

        // Switch players
        this.currentPlayer = this.currentPlayer === 'blue' ? 'red' : 'blue';
        this.updateUI();
    }

    updateCellDisplay(row, col) {
        const cellIndex = row * this.BOARD_WIDTH + col;
        const cellElement = this.gameBoard.children[cellIndex];
        const cellData = this.board[row][col];

        cellElement.className = 'cell';

        if (cellData.player) {
            cellElement.classList.add(cellData.player);
        }

        if (cellData.captured) {
            cellElement.classList.add(`captured-${cellData.captured}`);
        }

        if (cellData.blocked) {
            cellElement.classList.add('blocked');
        }
    }

    checkForCaptureWithPriority(startRow, startCol) {
        const currentPlayer = this.currentPlayer;
        const opponent = currentPlayer === 'blue' ? 'red' : 'blue';
        
        // Priority 1: Check if current player creates new enclosures
        const currentPlayerAreas = this.findEnclosedAreas(currentPlayer);
        let capturedByCurrentPlayer = false;
        
        for (const area of currentPlayerAreas) {
            if (area.hasEnemyDots) {
                this.captureTerritory(area.cells, currentPlayer);
                capturedByCurrentPlayer = true;
                console.log(`${currentPlayer.toUpperCase()} captures territory (priority: new enclosure)`);
                break; // Only capture one area per turn
            }
        }
        
        // Priority 2: If no capture by current player, check if the new dot is inside opponent's existing enclosure
        if (!capturedByCurrentPlayer) {
            const opponentAreas = this.findEnclosedAreas(opponent);
            
            for (const area of opponentAreas) {
                // Check if the newly placed dot is inside this opponent's area
                const isNewDotInArea = area.cells.some(cell => cell.row === startRow && cell.col === startCol);
                
                if (isNewDotInArea) {
                    // The new dot should be immediately captured
                    this.captureTerritory([{row: startRow, col: startCol}], opponent);
                    console.log(`${opponent.toUpperCase()} captures new dot (priority: placed in existing enclosure)`);
                    break;
                }
            }
        }
    }
    
    // Keep the old function for backward compatibility
    checkForCapture(startRow, startCol) {
        this.checkForCaptureWithPriority(startRow, startCol);
    }

    getPlayerDots(player) {
        const dots = [];
        for (let row = 0; row < this.BOARD_HEIGHT; row++) {
            for (let col = 0; col < this.BOARD_WIDTH; col++) {
                if (this.board[row][col].player === player) {
                    dots.push({ row, col });
                }
            }
        }
        return dots;
    }

    findEnclosedAreas(player) {
        // Create a binary mask of cells occupied by the current player
        const playerMask = [];
        for (let row = 0; row < this.BOARD_HEIGHT; row++) {
            playerMask[row] = [];
            for (let col = 0; col < this.BOARD_WIDTH; col++) {
                playerMask[row][col] = this.board[row][col].player === player;
            }
        }

        // Flood fill from the outer border to find all externally reachable cells
        const externallyReachable = [];
        for (let row = 0; row < this.BOARD_HEIGHT; row++) {
            externallyReachable[row] = new Array(this.BOARD_WIDTH).fill(false);
        }

        // Start flood fill from all border cells that are not occupied by current player
        const queue = [];

        // Add border cells to queue
        for (let row = 0; row < this.BOARD_HEIGHT; row++) {
            for (let col = 0; col < this.BOARD_WIDTH; col++) {
                if ((row === 0 || row === this.BOARD_HEIGHT - 1 ||
                    col === 0 || col === this.BOARD_WIDTH - 1) &&
                    !playerMask[row][col] && !this.board[row][col].blocked) {
                    queue.push({ row, col });
                    externallyReachable[row][col] = true;
                }
            }
        }

        // Flood fill using 8-way adjacency
        const directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1], [0, 1],
            [1, -1], [1, 0], [1, 1]
        ];

        while (queue.length > 0) {
            const { row, col } = queue.shift();

            for (const [dr, dc] of directions) {
                const newRow = row + dr;
                const newCol = col + dc;

                if (newRow >= 0 && newRow < this.BOARD_HEIGHT &&
                    newCol >= 0 && newCol < this.BOARD_WIDTH &&
                    !externallyReachable[newRow][newCol] &&
                    !playerMask[newRow][newCol] &&
                    !this.board[newRow][newCol].blocked &&
                    this.canMoveTo(row, col, newRow, newCol, playerMask)) {

                    externallyReachable[newRow][newCol] = true;
                    queue.push({ row: newRow, col: newCol });
                }
            }
        }

        // Find all enclosed areas (cells not externally reachable and not occupied by current player)
        const enclosedAreas = [];
        const visited = [];
        for (let row = 0; row < this.BOARD_HEIGHT; row++) {
            visited[row] = new Array(this.BOARD_WIDTH).fill(false);
        }

        for (let row = 0; row < this.BOARD_HEIGHT; row++) {
            for (let col = 0; col < this.BOARD_WIDTH; col++) {
                if (!externallyReachable[row][col] &&
                    !playerMask[row][col] &&
                    !visited[row][col] &&
                    !this.board[row][col].blocked) {

                    const area = this.floodFillArea(row, col, visited, playerMask);
                    if (area.cells.length > 0) {
                        enclosedAreas.push(area);
                    }
                }
            }
        }
        return enclosedAreas;
    }
    
    canMoveTo(fromRow, fromCol, toRow, toCol, playerMask) {
        const dr = toRow - fromRow;
        const dc = toCol - fromCol;
        
        // For orthogonal moves (horizontal/vertical), no additional check needed
        if (dr === 0 || dc === 0) {
            return true;
        }
        
        // For diagonal moves, check if the diagonal is blocked by player dots
        // A diagonal move is blocked if both adjacent orthogonal cells have player dots
        const cell1Row = fromRow + dr;
        const cell1Col = fromCol;
        const cell2Row = fromRow;
        const cell2Col = fromCol + dc;
        
        // Check bounds
        if (cell1Row < 0 || cell1Row >= this.BOARD_HEIGHT || 
            cell1Col < 0 || cell1Col >= this.BOARD_WIDTH ||
            cell2Row < 0 || cell2Row >= this.BOARD_HEIGHT || 
            cell2Col < 0 || cell2Col >= this.BOARD_WIDTH) {
            return true; // Allow movement if out of bounds
        }
        
        // If both orthogonal neighbors are player dots, diagonal is blocked
        if (playerMask[cell1Row][cell1Col] && playerMask[cell2Row][cell2Col]) {
            return false;
        }
        
        return true;
    }

    floodFillArea(startRow, startCol, visited, playerMask) {
        const area = {
            cells: [],
            hasEnemyDots: false
        };

        const queue = [{ row: startRow, col: startCol }];
        visited[startRow][startCol] = true;

        const directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1], [0, 1],
            [1, -1], [1, 0], [1, 1]
        ];

        while (queue.length > 0) {
            const { row, col } = queue.shift();
            area.cells.push({ row, col });

            // Check if this cell contains an enemy dot
            const cell = this.board[row][col];
            if (cell.player && cell.player !== this.currentPlayer) {
                area.hasEnemyDots = true;
            }

            // Explore adjacent cells
            for (const [dr, dc] of directions) {
                const newRow = row + dr;
                const newCol = col + dc;

                if (newRow >= 0 && newRow < this.BOARD_HEIGHT &&
                    newCol >= 0 && newCol < this.BOARD_WIDTH &&
                    !visited[newRow][newCol] &&
                    !playerMask[newRow][newCol] &&
                    !this.board[newRow][newCol].blocked &&
                    this.canMoveTo(row, col, newRow, newCol, playerMask)) {

                    visited[newRow][newCol] = true;
                    queue.push({ row: newRow, col: newCol });
                }
            }
        }

        return area;
    }



    captureTerritory(territory, player) {
        let capturedEnemyDots = 0;

        for (const { row, col } of territory) {
            const cell = this.board[row][col];

            // Count and convert enemy dots
            if (cell.player && cell.player !== player) {
                capturedEnemyDots++;
                cell.player = player; // Convert enemy dot to current player's color
            }

            // Mark territory as captured and sealed
            cell.captured = player;
            cell.blocked = true;

            this.updateCellDisplay(row, col);
        }

        // Update scores based on captured territory area
        if (player === 'blue') {
            this.blueScore += territory.length;
        } else {
            this.redScore += territory.length;
        }

        console.log(`${player.toUpperCase()} captured ${territory.length} cells (converted ${capturedEnemyDots} enemy dots)`);
    }

    updateUI() {
        document.getElementById('blue-score').textContent = this.blueScore;
        document.getElementById('red-score').textContent = this.redScore;

        const turnElement = document.getElementById('current-turn');
        turnElement.textContent = `${this.currentPlayer.toUpperCase()} TURN`;
        turnElement.style.color = this.currentPlayer === 'blue' ? '#00bfff' : '#ff4444';
    }

    newGame() {
        this.currentPlayer = 'blue';
        this.blueScore = 0;
        this.redScore = 0;
        this.initializeBoard();

        // Update all cell displays
        for (let row = 0; row < this.BOARD_HEIGHT; row++) {
            for (let col = 0; col < this.BOARD_WIDTH; col++) {
                this.updateCellDisplay(row, col);
            }
        }

        this.updateUI();
    }

    bindEvents() {
        document.getElementById('new-game').addEventListener('click', () => {
            this.newGame();
        });

        document.getElementById('pass').addEventListener('click', () => {
            this.passMove();
        });

        document.getElementById('help').addEventListener('click', () => {
            const helpPanel = document.getElementById('help-panel');
            helpPanel.style.display = helpPanel.style.display === 'none' ? 'block' : 'none';
        });
    }

    passMove() {
        console.log(`${this.currentPlayer.toUpperCase()} passed their turn`);
        this.currentPlayer = this.currentPlayer === 'blue' ? 'red' : 'blue';
        this.updateUI();
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new TerritoryGame();
});