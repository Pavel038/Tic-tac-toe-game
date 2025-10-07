export default class View{
    constructor() {
        this.board = document.querySelector('#board')
        this.restart = document.querySelector('#restart')
    }

    renderBoard(arrayBoard, clickElement, arayWin=[]){
        this.board.innerHTML = '';
        arrayBoard.forEach((element, index)=>{
            const elem = document.createElement("div")
            elem.classList.add('cell')
            elem.textContent = element
            if(arayWin.includes(index) ){
                elem.classList.add('winner')
            }
            elem.addEventListener('click', ()=>clickElement(index))
            this.board.append(elem)
        })
    }
}