const Todo = require('../module/Todo');

exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await Todo.findByIdAndDelete(id);
    res.json({
      success: true,
      message:'TODO Deleted Successfully'
    })
    ;
    
  } catch (err) {

    res.status(500).json({
      success: false,
      data:"server error",
      message:err.message
    });
  }
};