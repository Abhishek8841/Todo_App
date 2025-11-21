const express = require("express");
const router = express.Router();

const {addTodo, seeAllTodos, markTodoAsDone} = require("../controller/Todos");
router.post("/addTodo",addTodo);
router.get("/seeAllTodos",seeAllTodos);
router.put("/markTodoAsDone",markTodoAsDone);

module.exports = router;