# LoopSiege '80 🎮

**Retro-style territory capture game inspired by classic "Dots" with modern twists**

![Game Screenshot](https://img.shields.io/badge/Style-80s%20Retro-neon)
![Players](https://img.shields.io/badge/Players-2-blue)
![Status](https://img.shields.io/badge/Status-Complete-green)

## 🎯 Game Overview

LoopSiege '80 is a modern implementation of the classic paper-and-pencil game "Dots" (Точки), featuring:
- **Retro 80s aesthetic** with neon colors and classic fonts
- **8-way connectivity** (horizontal, vertical, and diagonal connections)
- **Advanced capture mechanics** with priority rules
- **Real-time territory scoring**

## 🎮 How to Play

### Basic Rules
1. **Two players** take turns placing dots on a grid (Blue vs Red)
2. **Create closed loops** by connecting your dots in any direction (including diagonally)
3. **Capture territory** by surrounding enemy dots with your loop
4. **Win** by controlling the most territory when the game ends

### Advanced Mechanics

#### 🏆 Priority System
- **Priority 1**: If you complete a new enclosure, you capture first
- **Priority 2**: If you place a dot inside an existing enemy enclosure, your dot gets captured immediately

#### 🔒 Territory Rules
- Captured areas become **sealed** (no more moves allowed)
- Enemy dots inside your loops are **converted** to your color
- Captured territory counts toward your final score

#### 🔗 Connection Types
- **Orthogonal**: Horizontal and vertical connections
- **Diagonal**: All 8-way adjacency supported
- **Smart blocking**: Diagonal moves can be blocked by strategic dot placement

## 🚀 Getting Started

### Quick Start
1. Open `index.html` in your web browser
2. Click on empty cells to place your dots
3. Try to surround enemy dots with closed loops
4. Watch your territory score grow!

### Files Structure
```
LoopSiege-80/
├── index.html          # Main game interface
├── game.js            # Core game logic
├── style.css          # Retro 80s styling
├── test.html          # Debug/testing version
└── README.md          # This file
```

## 🧪 Testing & Development

### Test Version
Use `test.html` for debugging and learning:
- **Smaller grid** (10x8) for easier testing
- **Coordinate display** on each cell
- **Test buttons** for common scenarios:
  - `Test Square`: Creates a basic enclosure scenario
  - `Test Diagonal`: Tests diagonal connections
  - `Test Priority`: Demonstrates priority capture rules

### Debug Features
- Open browser console (F12) to see detailed capture logs
- Visual feedback for all game states
- Step-by-step capture analysis

## 🎨 Game Features

### Visual Design
- **Neon green** UI with retro terminal aesthetics
- **Glowing effects** and smooth animations
- **Responsive design** that works on different screen sizes
- **Classic 80s fonts** (Orbitron) for authentic feel

### Technical Features
- **Flood fill algorithm** for accurate territory detection
- **8-way adjacency** pathfinding
- **Priority-based capture** system
- **Real-time score tracking**
- **Blocked diagonal detection** for strategic gameplay

## 🎯 Strategy Tips

### For Beginners
1. **Start small**: Create simple 3x3 or 4x4 enclosures
2. **Watch diagonals**: Remember that diagonal connections work!
3. **Defend territory**: Don't let opponents place dots in your areas
4. **Think ahead**: Plan your enclosures before starting them

### Advanced Tactics
1. **Priority plays**: Force opponents into situations where they must place inside your territory
2. **Diagonal walls**: Use diagonal connections to create unexpected barriers
3. **Multi-capture**: Set up situations where one dot completes multiple enclosures
4. **Territory denial**: Block opponent's potential enclosures early

## 🔧 Technical Details

### Algorithm Overview
The game uses a sophisticated flood fill algorithm:

1. **Player mask creation**: Binary representation of each player's dots
2. **Border flood fill**: Starting from edges, find all externally reachable cells
3. **Enclosure detection**: Cells not reachable from borders are enclosed
4. **Priority evaluation**: Current player's new enclosures take precedence
5. **Territory capture**: Convert enemy dots and seal the area

### Browser Compatibility
- **Modern browsers** (Chrome, Firefox, Safari, Edge)
- **JavaScript ES6+** features used
- **CSS Grid** for game board layout
- **No external dependencies**

## 🎮 Game Variants

The codebase supports easy modification for different rule sets:

### Classic Mode
- Traditional "Dots" rules
- No diagonal connections
- Simple territory counting

### Tournament Mode
- Larger grids (up to 80x30)
- Time limits per move
- Advanced scoring systems

### Custom Rules
Easy to modify:
- Grid sizes
- Connection types
- Scoring methods
- Visual themes

## 🏆 Winning Strategies

### Early Game
- **Secure corners**: Corner positions are easier to defend
- **Create foundations**: Build partial enclosures you can complete later
- **Block opponents**: Prevent large enemy territories

### Mid Game
- **Complete enclosures**: Start capturing territory
- **Maintain pressure**: Keep threatening multiple areas
- **Adapt to priority**: Use the priority system to your advantage

### End Game
- **Count territory**: Focus on areas with highest capture potential
- **Force mistakes**: Make opponents place dots in bad positions
- **Seal the deal**: Complete your largest possible enclosures

## 🐛 Known Issues & Future Enhancements

### Current Limitations
- Single device multiplayer only
- No AI opponent
- No save/load functionality

### Planned Features
- **AI opponent** with difficulty levels
- **Online multiplayer** support
- **Tournament mode** with brackets
- **Custom themes** and board sizes
- **Move history** and replay system

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to contribute improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🎉 Credits

- **Game Design**: Based on classic "Dots" (Точки) paper game
- **Visual Style**: Inspired by 80s arcade aesthetics
- **Algorithm**: Modern flood fill implementation
- **Development**: Built with vanilla JavaScript, HTML5, and CSS3

---

**Enjoy playing LoopSiege '80!** 🚀

*For questions or feedback, check the console logs or create an issue.*