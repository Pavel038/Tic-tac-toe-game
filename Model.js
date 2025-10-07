export default class Model{
    constructor(){
        this.arrayBoard = new Array(9).fill('');
        this.player = 'X'
        this.winnerLine=''
        this.win= ''
    }
    winner(){
        const winnerPlayer = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ]

        this.winnerLine = winnerPlayer.find(([a, b, c])=>{return this.arrayBoard[a] && this.arrayBoard[a] === this.arrayBoard[b] && this.arrayBoard[a] === this.arrayBoard[c]});
        if(this.winnerLine){
            this.win = this.player

        }
    }

    playerMove(index){
        if(!this.arrayBoard[index]&&this.player === 'X'){
            this.arrayBoard[index]=this.player;
            this.winner()
            this.player = 'O';

        }
            }

    computerProgress(){
        if(!this.player === 'O')return
            const newArray = this.arrayBoard.map((elem,index)=>elem?"":index).filter(elem=>elem!=='');
            const computer = Math.floor(Math.random()*newArray.length)
            this.arrayBoard[newArray[computer]]=this.player;
            this.winner()
            this.player='X'
    }
    reset(){
        this.arrayBoard = new Array(9).fill('');
        this.player = 'X'
        this.winnerLine=''
        this.win= ''
    }
}