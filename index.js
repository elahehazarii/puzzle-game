const game = {
    selected: null,
    init() {
        this.createPuzzle();
        this.loadState();
        this.setupControls();
    },
    
    createPuzzle() {
        const container = document.getElementById('puzzle');
        container.innerHTML = '';
        
        for (let i = 1; i <= 9; i++) {
            const tile = document.createElement('div');
            tile.className = i === 9 ? 'piece blank' : 'piece';
            
            if (i !== 9) {
                const img = document.createElement('img');
                img.src = `images/chucky${i}.png`;
                img.alt = `Tile ${i}`;
                tile.appendChild(img);
            }
            
            tile.dataset.number = i;
            tile.dataset.current = i;
            container.appendChild(tile);
        }
    },
    
    saveState() {
        const tiles = document.querySelectorAll('.piece');
        const state = Array.from(tiles).map(tile => ({
            number: tile.dataset.number,
            current: tile.dataset.current
        }));
        localStorage.setItem('puzzleState', JSON.stringify(state));
    },
    
    loadState() {
        const saved = localStorage.getItem('puzzleState');
        if (saved) {
            const state = JSON.parse(saved);
            const tiles = document.querySelectorAll('.piece');
            
            state.forEach((tileState, i) => {
                tiles[i].dataset.current = tileState.current;
            });
        }
    },
    
    setupControls() {
        document.querySelectorAll('.piece').forEach(tile => {
            tile.addEventListener('click', () => this.handleClick(tile));
        });
        
        document.addEventListener('keydown', (e) => this.handleKey(e));
        document.getElementById('check').addEventListener('click', () => this.checkSolution());
        this.updateStatus();
    },
    
    handleClick(tile) {
        if (tile.classList.contains('blank')) return;
        
        if (this.selected === tile) {
            tile.classList.remove('selected');
            this.selected = null;
        } else {
            if (this.selected) this.selected.classList.remove('selected');
            tile.classList.add('selected');
            this.selected = tile;
        }
    },
    
    handleKey(e) {
        if (!this.selected) return;
        
        const blank = document.querySelector('.blank');
        const selectedPos = parseInt(this.selected.dataset.current);
        const blankPos = parseInt(blank.dataset.current);
        
        const selectedRow = Math.floor((selectedPos - 1) / 3);
        const selectedCol = (selectedPos - 1) % 3;
        const blankRow = Math.floor((blankPos - 1) / 3);
        const blankCol = (blankPos - 1) % 3;
        
        if ((Math.abs(selectedRow - blankRow) === 1 && selectedCol === blankCol) || 
            (Math.abs(selectedCol - blankCol) === 1 && selectedRow === blankRow)) {
            this.swapTiles(this.selected, blank);
        }
    },
    
    swapTiles(tile1, tile2) {
        const temp = tile1.dataset.current;
        tile1.dataset.current = tile2.dataset.current;
        tile2.dataset.current = temp;
        
        const container = document.getElementById('puzzle');
        const tiles = Array.from(container.children);
        const index1 = tiles.indexOf(tile1);
        const index2 = tiles.indexOf(tile2);
        
        tiles[index1] = tile2;
        tiles[index2] = tile1;
        
        container.innerHTML = '';
        tiles.forEach(tile => container.appendChild(tile));
        
        this.selected.classList.remove('selected');
        this.selected = null;
        
        this.saveState();
        this.updateStatus();
    },
    
    updateStatus() {
        const tiles = document.querySelectorAll('.piece:not(.blank)');
        let correct = 0;
        
        tiles.forEach(tile => {
            if (tile.dataset.number === tile.dataset.current) correct++;
        });
        
        const status = document.getElementById('info');
        status.textContent = correct === 8
            ? 'Congratulations! Puzzle solved!'
            : `${correct} pieces are in correct position`;
    },
    
    checkSolution() {
        const tiles = [...document.querySelectorAll('.piece:not(.blank)')];
        const numbers = tiles.map(tile => parseInt(tile.dataset.number));
        let inversions = 0;
        
        for (let i = 0; i < numbers.length; i++) {
            for (let j = i + 1; j < numbers.length; j++) {
                if (numbers[i] > numbers[j]) inversions++;
            }
        }
        
        document.getElementById('info').textContent = 
            `Puzzle is ${inversions % 2 === 0 ? 'solvable' : 'not solvable'}`;
    }
};

window.addEventListener('DOMContentLoaded', () => game.init());









 