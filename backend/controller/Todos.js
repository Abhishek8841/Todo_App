const Todo = require("../model/Todo");
const zod = require("zod");

const todosSchema = zod.object(
    {
        title: zod.string(),
        description: zod.string(),
    }
)

exports.addTodo = async (req, res) => {
    try {
        const { title, description } = req.body;
        const todoPayload = { title, description };
        const response = todosSchema.safeParse(todoPayload);
        if (!response.success) {
            return res.status(400).json(
                {
                    success: false,
                    message: "Inputs are not okay",
                }
            )
        }
        const addedTodo = await Todo.create(todoPayload);
        res.json(
            {
                success: true,
                message: "Todo added successfully",
                entry: addedTodo,
            }
        )
    } catch (error) {
        console.log(error);
        console.log(error.message);
        res.status(400).json(
            {
                success: false,
                message: "Error while adding the todo",
                error: error,
            }
        )
    }
}


exports.seeAllTodos = async (req, res) => {
    try {
        const allTodos = await Todo.find();
        res.status(200).json({
            success: true,
            message: "Todo fetched successfully",
            allTodos,
        })
    } catch (error) {
        console.log(error);
        console.log(error.message);
        res.status(400).json({
            success: false,
            message: "Error while fetching the Todo",
            error: error,
        })
    }
}


exports.markTodoAsDone = async (req, res) => {
    try {
        const id = req.body.id;
        const todoexists = await Todo.findById(id);
        if (!todoexists) { return res.status(400).json({ message: "Invalid id. Couldn't find the todo" }) };
        if (todoexists.done) { return res.status(500).json({ message: "Todo already marked as done" }) };
        const updatedTodo = await Todo.findByIdAndUpdate(id, { done: true }, { new: true });
        res.status(200).json(
            {
                message: "Todo marked as done",
                updatedTodo,
            }
        )

    } catch (error) {
        console.log(error);
        console.log(error.message);
        res.status(400).json({
            success: false,
            message: "Error while fetching the Todo",
            error: error,
        })
    }
}