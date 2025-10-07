export default class Controller {
    constructor(view, model) {
        this.view = view;
        this.model = model;
        console.log(this.view)
        this.gameover = false
        this.view.restart.addEventListener('click',()=>this.reset())
        this.render()
    }

    wer(index){
        if(this.gameover)return
        this.model.playerMove(index);
        this.render(this.model.win)
        !this.model.winnerLine && setTimeout(()=>{if(!this.gameover){this.model.computerProgress(); this.render(this.model.win)}},500)

    }

    render(win){
        this.view.renderBoard(this.model.arrayBoard, (index) => this.wer(index), this.model.winnerLine)
            setTimeout(()=> {
                if (win) {
                    this.gameover = true
                    alert(`Победил ${win}`)
                    this.model.reset()
                }
                else if(!this.model.winnerLine && !this.model.arrayBoard.includes("")) {
                    this.gameover = true
                    alert("Ничья")
                    this.model.reset()
                }
            },200)
    }
    reset(){
        this.model.reset()
        this.render()
    }
}