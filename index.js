import Model from "./Model.js";
import View from "./View.js";
import Controller from "./Controller.js";


const view = new View()
const model = new Model();
const controller = new Controller(view, model);


